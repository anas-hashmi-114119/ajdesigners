import React, { useState, useEffect } from 'react';
import {
  Star,
  ShieldCheck,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  X,
  CheckCircle2,
  Sparkle,
} from 'lucide-react';
import { reviewAPI } from '../../services/api';

const CATEGORY_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'ugc-video', label: 'AI UGC & Video' },
  { id: 'brand-visuals', label: 'Brand & Product Visuals' },
  { id: 'social-media', label: 'Social Media' },
];

const CATEGORY_ALIASES = {
  ugc: 'ugc-video',
  branding: 'brand-visuals',
};

function normalizeCategory(category) {
  return CATEGORY_ALIASES[category] || category || 'ugc-video';
}

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ClientReviewsShowcase() {
  const [reviews, setReviews] = useState([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    clientName: '',
    roleAndCompany: '',
    rating: 5,
    category: 'ugc-video',
    headline: '',
    content: '',
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Fetch only approved, verified reviews from backend on mount
  useEffect(() => {
    let isMounted = true;
    reviewAPI
      .getAll()
      .then((res) => {
        if (!isMounted) return;
        const rows = Array.isArray(res.data?.data) ? res.data.data : [];
        const verifiedReviews = rows
          .filter((r) => r.isApproved === true)
          .map((r) => ({
            id: r._id || r.id,
            category: normalizeCategory(r.category),
            clientName: r.clientName,
            role: r.role,
            company: r.company,
            avatar: r.avatar || '',
            rating: r.rating || 5,
            headline: r.headline,
            content: r.content,
          }));
        setReviews(verifiedReviews);
      })
      .catch(() => {
        if (isMounted) setReviews([]);
      })
      .finally(() => {
        if (isMounted) setHasLoaded(true);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Only show category filters backed by real verified entries
  const availableCategories = CATEGORY_OPTIONS.filter(
    (cat) => cat.id === 'all' || reviews.some((r) => r.category === cat.id)
  );

  const filteredReviews =
    activeCategory === 'all'
      ? reviews
      : reviews.filter((r) => r.category === activeCategory);

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  // Screen size check for 2 items per view on desktop, 1 on mobile/tablet
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const itemsPerView = isDesktop ? 2 : 1;
  const maxIndex = Math.max(0, filteredReviews.length - itemsPerView);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  // Auto-advance carousel smoothly every 6 seconds if not hovered or modal open
  useEffect(() => {
    if (isHovered || isModalOpen || filteredReviews.length <= itemsPerView) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
    }, 6000);

    return () => clearInterval(timer);
  }, [isHovered, isModalOpen, maxIndex, filteredReviews.length, itemsPerView]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit real client feedback for manual moderation (never auto-published)
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (
      !formData.clientName.trim() ||
      !formData.roleAndCompany.trim() ||
      !formData.headline.trim() ||
      !formData.content.trim()
    ) {
      setSubmitError('Please fill in all required fields.');
      return;
    }

    const rawRoleCompany = formData.roleAndCompany.trim();
    const hasAt = /\bat\b/i.test(rawRoleCompany);
    const [parsedRole, parsedCompany] = hasAt
      ? rawRoleCompany.split(/\bat\b/i)
      : ['Client', rawRoleCompany];

    setIsSubmitting(true);

    try {
      await reviewAPI.create({
        clientName: formData.clientName.trim(),
        role: (parsedRole || 'Client').trim(),
        company: (parsedCompany || rawRoleCompany).trim(),
        rating: formData.rating,
        category: formData.category,
        headline: formData.headline.trim(),
        content: formData.content.trim(),
      });

      setSubmitSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setSubmitSuccess(false);
        setFormData({
          clientName: '',
          roleAndCompany: '',
          rating: 5,
          category: 'ugc-video',
          headline: '',
          content: '',
        });
      }, 2000);
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        'Unable to submit your review right now. Please try again later.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Keep the testimonials showcase hidden until verified client reviews are published,
  // while preserving the "Leave a Review" submission flow for manual moderation.
  const hasVerifiedReviews = hasLoaded && reviews.length > 0;

  return (
    <section className="py-16 sm:py-20 bg-[#070709] relative overflow-hidden border-t border-white/[0.06]">
      {/* Ambient Luxury Glow (zero-cost radial gradient) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(ellipse 50% 45% at 50% 50%, rgba(198, 147, 65, 0.1) 0%, transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {hasVerifiedReviews ? (
          <>
            {/* ========================================================= */}
            {/* COMPACT SECTION HEADER & ACTIONS                          */}
            {/* ========================================================= */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                  <span>Client Proof &amp; Feedback</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-tight text-white leading-tight">
                  What Our <span className="gradient-text">Clients Say.</span>
                </h2>
              </div>

              {/* Right: Write Review Button + Carousel Navigation Arrows */}
              <div className="flex items-center gap-3 self-start md:self-end shrink-0">
                <button
                  onClick={() => setIsModalOpen(true)}
                  data-cursor-text="ADD REVIEW"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-extrabold text-black bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] hover:shadow-glow-gold hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 border border-white/30 shadow-md"
                >
                  <PlusCircle className="w-4 h-4 text-black" />
                  <span>Leave a Review</span>
                </button>

                {filteredReviews.length > itemsPerView && (
                  <div className="flex items-center gap-1.5 pl-2 border-l border-white/[0.08]">
                    <button
                      onClick={handlePrev}
                      aria-label="Previous Review"
                      className="w-9 h-9 rounded-full bg-[#111116] border border-white/[0.1] hover:border-gold-500/50 hover:bg-gold-500/10 text-gray-300 hover:text-white flex items-center justify-center transition-all duration-200"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      aria-label="Next Review"
                      className="w-9 h-9 rounded-full bg-[#111116] border border-white/[0.1] hover:border-gold-500/50 hover:bg-gold-500/10 text-gray-300 hover:text-white flex items-center justify-center transition-all duration-200"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ========================================================= */}
            {/* CATEGORY PILLS (ONLY BACKED BY REAL ENTRIES)              */}
            {/* ========================================================= */}
            {availableCategories.length > 1 && (
              <div className="py-5 flex flex-wrap items-center gap-2">
                {availableCategories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40 shadow-sm'
                          : 'bg-[#111116] text-gray-400 border border-white/[0.06] hover:text-white hover:border-white/20'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}

                <div className="ml-auto text-[11px] font-mono text-gray-500 hidden sm:block">
                  Showing {Math.min(currentIndex + 1, filteredReviews.length)}–
                  {Math.min(currentIndex + itemsPerView, filteredReviews.length)} of{' '}
                  {filteredReviews.length}
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* COMPACT 2-CARD SLIDER TRACK                               */}
            {/* ========================================================= */}
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative overflow-hidden mt-4"
            >
              <div
                className="flex transition-transform duration-500 ease-out gap-5"
                style={{
                  transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                }}
              >
                {filteredReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="w-full lg:w-[calc(50%-10px)] shrink-0 rounded-2xl p-5 sm:p-6 bg-[#111116] border border-white/[0.08] hover:border-gold-500/40 hover:shadow-glow-subtle transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
                  >
                    <div className="absolute top-0 right-0 w-28 h-28 bg-gold-500/5 rounded-full blur-xl group-hover:bg-gold-500/15 transition-all pointer-events-none" />

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3.5 flex-wrap">
                        <div className="flex items-center gap-1">
                          {[...Array(rev.rating || 5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono text-gold-300 bg-gold-500/10 border border-gold-500/25">
                          <ShieldCheck className="w-3 h-3 text-gold-400" />
                          <span>Verified Client</span>
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-display font-bold text-white leading-snug mb-2 group-hover:text-gold-300 transition-colors">
                        {rev.headline}
                      </h3>

                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal line-clamp-4 mb-4">
                        {rev.content}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-white/[0.06] flex items-center gap-2.5 min-w-0 mt-auto">
                      {rev.avatar ? (
                        <img
                          src={rev.avatar}
                          alt={rev.clientName}
                          className="w-9 h-9 rounded-full object-cover ring-1 ring-gold-500/40 shrink-0 bg-neutral-900"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-[#181820] border border-gold-500/35 text-gold-400 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                          {getInitials(rev.clientName)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate group-hover:text-gold-300 transition-colors">
                          {rev.clientName}
                        </div>
                        <div className="text-[11px] text-gray-400 truncate">
                          {rev.role} • {rev.company}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Pagination Dots */}
            {filteredReviews.length > itemsPerView && (
              <div className="mt-6 flex items-center justify-center gap-1.5">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentIndex === idx ? 'w-6 bg-gold-400' : 'w-1.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          /* Compact unpublished state: no unverified testimonials or fake metrics displayed */
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl bg-[#111116] border border-white/[0.08]">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                <span>Client Proof &amp; Feedback</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-extrabold tracking-tight text-white">
                Worked With <span className="gradient-text">AJ Designers?</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 max-w-xl">
                Verified client testimonials are published after manual review. Share your feedback below.
              </p>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              data-cursor-text="ADD REVIEW"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold text-black bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] hover:shadow-glow-gold hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 border border-white/30 shadow-md self-start sm:self-center shrink-0"
            >
              <PlusCircle className="w-4 h-4 text-black" />
              <span>Leave a Review</span>
            </button>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* "LEAVE A REVIEW" CLIENT SUBMISSION MODAL                   */}
      {/* ========================================================= */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-xl rounded-3xl bg-[#111116] border border-gold-500/30 p-6 sm:p-8 shadow-2xl my-8 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

            <button
              onClick={() => setIsModalOpen(false)}
              aria-label="Close review modal"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-gray-400 hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {submitSuccess ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-gold-500/20 border border-gold-500/40 text-gold-400 flex items-center justify-center mx-auto shadow-glow-gold">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display font-extrabold text-white">
                  Thank You for Your Feedback!
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 max-w-sm mx-auto">
                  Your review has been submitted for manual verification and will be published once approved.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 mb-1 text-gold-400 text-xs font-mono uppercase tracking-wider font-semibold">
                  <Sparkle className="w-3.5 h-3.5" />
                  <span>Share Your Experience</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white">
                  Leave a Client Review
                </h3>
                <p className="text-xs text-gray-400 mt-1 mb-6">
                  All submissions are reviewed manually before appearing on the site.
                </p>

                {submitError && (
                  <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                    {submitError}
                  </div>
                )}

                <form onSubmit={handleSubmitReview} className="space-y-4">
                  {/* Star Rating Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                      Your Rating <span className="text-gold-400">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setFormData((prev) => ({ ...prev, rating: star }))}
                          className="p-1 focus:outline-none transition-transform hover:scale-125"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              (hoverRating || formData.rating) >= star
                                ? 'fill-gold-400 text-gold-400 drop-shadow-md'
                                : 'text-gray-600'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-xs font-mono font-bold text-gold-400 ml-2">
                        {formData.rating}.0 / 5.0
                      </span>
                    </div>
                  </div>

                  {/* Name & Role/Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">
                        Full Name <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="clientName"
                        required
                        placeholder="Your full name"
                        value={formData.clientName}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#181820] border border-white/[0.08] focus:border-gold-500/60 focus:outline-none text-xs text-white placeholder-gray-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">
                        Role &amp; Company <span className="text-gold-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="roleAndCompany"
                        required
                        placeholder="e.g. Founder at Brand Name"
                        value={formData.roleAndCompany}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#181820] border border-white/[0.08] focus:border-gold-500/60 focus:outline-none text-xs text-white placeholder-gray-500"
                      />
                    </div>
                  </div>

                  {/* Active Service Category */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Service Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#181820] border border-white/[0.08] focus:border-gold-500/60 focus:outline-none text-xs text-white"
                    >
                      <option value="ugc-video">AI UGC-Style Video Ads &amp; Short-Form Video</option>
                      <option value="brand-visuals">AI Content, Product Photography &amp; Brand Identity</option>
                      <option value="social-media">Social Media Management &amp; Strategy</option>
                    </select>
                  </div>

                  {/* Headline */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Review Headline <span className="text-gold-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="headline"
                      required
                      placeholder="Brief summary of your experience"
                      value={formData.headline}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#181820] border border-white/[0.08] focus:border-gold-500/60 focus:outline-none text-xs text-white placeholder-gray-500"
                    />
                  </div>

                  {/* Review Body */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Your Feedback <span className="text-gold-400">*</span>
                    </label>
                    <textarea
                      name="content"
                      required
                      rows={3}
                      placeholder="Share your thoughts on our deliverables, communication, and collaboration..."
                      value={formData.content}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#181820] border border-white/[0.08] focus:border-gold-500/60 focus:outline-none text-xs text-white placeholder-gray-500 leading-relaxed resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2.5 rounded-full text-xs font-semibold text-gray-400 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold text-black bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] hover:shadow-glow-gold hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-black" />
                          <span>Submit for Review</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
