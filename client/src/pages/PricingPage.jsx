import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Check,
  ShieldCheck,
  ArrowRight,
  Sliders,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Plus,
  Minus,
  Calendar,
} from 'lucide-react';
import {
  CALCULATOR_CATEGORIES,
  INDIVIDUAL_PRICING,
  MONTHLY_GROWTH_PACKAGES,
  PACKAGE_NOTES,
  PRICING_FAQS,
} from '../data/servicesAndPricing';
import BookingCalendarWidget from '../components/common/BookingCalendarWidget';

export default function PricingPage() {
  const navigate = useNavigate();

  // Custom Calculator State: map of categoryId -> { enabled, tierId, qty }
  const [selections, setSelections] = useState({
    'ai-ugc-video-ads': { enabled: true, tierId: 'launch', qty: 1 },
    'ai-content-creation': { enabled: false, tierId: 'essential', qty: 1 },
    'social-media-management': { enabled: false, tierId: 'essential', qty: 1 },
    'short-form-video-editing': { enabled: false, tierId: 'creator', qty: 1 },
    'social-media-marketing-strategy': { enabled: false, tierId: 'blueprint', qty: 1 },
    'ai-product-photography': { enabled: false, tierId: 'starter', qty: 1 },
    'logo-brand-identity': { enabled: false, tierId: 'logo', qty: 1 },
  });
  const [requestCustomQuote, setRequestCustomQuote] = useState(false);
  const [customNotes, setCustomNotes] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleCategory = (catId) => {
    setSelections((prev) => ({
      ...prev,
      [catId]: { ...prev[catId], enabled: !prev[catId].enabled },
    }));
  };

  const setCategoryTier = (catId, tierId) => {
    setSelections((prev) => ({
      ...prev,
      [catId]: { ...prev[catId], enabled: true, tierId },
    }));
  };

  const adjustQty = (catId, delta) => {
    setSelections((prev) => {
      const nextQty = Math.max(1, Math.min(10, (prev[catId]?.qty || 1) + delta));
      return {
        ...prev,
        [catId]: { ...prev[catId], qty: nextQty },
      };
    });
  };

  // Detect potential deliverable overlap when Social Media Management is combined
  // with AI Content Creation or Short-Form Video Editing
  const hasDeliverableOverlap =
    selections['social-media-management']?.enabled &&
    (selections['ai-content-creation']?.enabled ||
      selections['short-form-video-editing']?.enabled);

  const resolveOverlap = () => {
    setSelections((prev) => ({
      ...prev,
      'ai-content-creation': { ...prev['ai-content-creation'], enabled: false },
      'short-form-video-editing': { ...prev['short-form-video-editing'], enabled: false },
    }));
  };

  // Compute separate One-Time Project Total vs Recurring Monthly Total
  const summary = useMemo(() => {
    const lineItems = [];
    let oneTimeTotal = 0;
    let monthlyTotal = 0;

    CALCULATOR_CATEGORIES.forEach((cat) => {
      const sel = selections[cat.id];
      if (!sel?.enabled) return;
      const tier = cat.tiers.find((t) => t.id === sel.tierId) || cat.tiers[0];
      const qty = sel.qty || 1;
      const subtotal = tier.price * qty;

      if (tier.billing === 'monthly') {
        monthlyTotal += subtotal;
      } else {
        oneTimeTotal += subtotal;
      }

      lineItems.push({
        id: cat.id,
        code: cat.code,
        categoryName: cat.name,
        tierName: tier.name,
        billing: tier.billing,
        qty,
        unitPrice: tier.price,
        subtotal,
      });
    });

    return { lineItems, oneTimeTotal, monthlyTotal };
  }, [selections]);

  const sendQuoteToInquiry = (customServiceName, customBudgetLabel, customNotesText) => {
    const params = new URLSearchParams();
    params.set('service', customServiceName);
    params.set('budget', customBudgetLabel);
    if (customNotesText) {
      params.set('notes', customNotesText);
    }
    navigate(`/contact?${params.toString()}`);
  };

  const handleGetCustomQuote = () => {
    const itemsText = summary.lineItems
      .map(
        (item) =>
          `- [${item.code}] ${item.categoryName}: ${item.tierName} x${item.qty} ($${item.subtotal.toLocaleString()}${
            item.billing === 'monthly' ? '/mo' : ' one-time'
          })`
      )
      .join('\n');

    const totalsText = [
      summary.oneTimeTotal > 0 ? `One-Time Total: $${summary.oneTimeTotal.toLocaleString()} USD` : null,
      summary.monthlyTotal > 0 ? `Monthly Total: $${summary.monthlyTotal.toLocaleString()}/mo USD` : null,
    ]
      .filter(Boolean)
      .join(' | ');

    const fullNotes = [
      'Custom Plan Estimate:',
      itemsText || '- Custom multi-service inquiry',
      totalsText ? `\nEstimated Totals: ${totalsText}` : '',
      requestCustomQuote ? '\n[Custom Quotation Requested for Advanced Scope]' : '',
      customNotes.trim() ? `\nProject Notes: ${customNotes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const primaryService =
      summary.lineItems[0]?.categoryName || 'Custom Creative Plan';
    const budgetLabel = totalsText || 'Custom Quote';

    sendQuoteToInquiry(primaryService, budgetLabel, fullNotes);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-24 bg-[#070709] min-h-screen text-gray-100">
      {/* PAGE HERO */}
      <section className="py-14 lg:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#C69341]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-gold-400 text-xs font-semibold mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent USD Pricing · AI-Powered Creative &amp; Marketing</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight text-white">
            Build Your Plan. <span className="gradient-text">See Your Price.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Select your services, adjust your creative needs, and explore an estimated package built around your brand.
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 1. CUSTOM PRICING CALCULATOR                                      */}
      {/* ================================================================= */}
      <section id="custom-calculator" className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Service Selectors (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {CALCULATOR_CATEGORIES.map((cat) => {
              const sel = selections[cat.id];
              const isSelected = Boolean(sel?.enabled);
              const activeTier =
                cat.tiers.find((t) => t.id === sel?.tierId) || cat.tiers[0];

              return (
                <div
                  key={cat.id}
                  className={`rounded-2xl border transition-all duration-200 p-5 ${
                    isSelected
                      ? 'bg-[#131218] border-gold-500/55 shadow-glow-gold'
                      : 'bg-[#111116] border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      className="flex items-start gap-3 text-left flex-1"
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#FFF1D2] to-[#C69341] border-gold-400 text-black'
                            : 'border-white/25 bg-black/40'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-gold-400 block">
                          {cat.categoryGroup}
                        </span>
                        <span className="text-base font-display font-bold text-white">
                          {cat.name}
                        </span>
                      </div>
                    </button>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-mono font-extrabold text-[#FFF1D2]">
                        ${(activeTier.price * (sel?.qty || 1)).toLocaleString()}
                      </span>
                      <span className="block text-[10px] font-mono text-gray-400">
                        {activeTier.billing === 'monthly' ? 'per month' : 'one-time'}
                      </span>
                    </div>
                  </div>

                  {/* Tier & Quantity Controls */}
                  {isSelected && (
                    <div className="mt-4 pt-4 border-t border-white/[0.08] space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {cat.tiers.map((tier) => {
                          const active = tier.id === activeTier.id;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setCategoryTier(cat.id, tier.id)}
                              className={`text-left px-3 py-2 rounded-xl border text-xs transition-all ${
                                active
                                  ? 'bg-gold-500/15 border-gold-400 text-white'
                                  : 'bg-[#0b0b0f] border-white/[0.08] text-gray-300 hover:border-white/20'
                              }`}
                            >
                              <div className="font-bold text-[#FFF1D2] font-mono">
                                ${tier.price.toLocaleString()}
                                {tier.billing === 'monthly' ? '/mo' : ''}
                              </div>
                              <div className="text-[11px] text-gray-300 mt-0.5 leading-snug">
                                {tier.name}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Quantity stepper for one-time / video / batch items */}
                      <div className="flex items-center justify-between text-xs text-gray-300 pt-1">
                        <span>
                          Quantity ({activeTier.unitLabel}
                          {sel.qty > 1 ? 's' : ''})
                        </span>
                        <div className="inline-flex items-center gap-2 bg-[#0b0b0f] border border-white/10 rounded-full px-2 py-1">
                          <button
                            type="button"
                            onClick={() => adjustQty(cat.id, -1)}
                            aria-label={`Decrease ${cat.name} quantity`}
                            className="w-6 h-6 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-300"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono font-bold text-white w-5 text-center">
                            {sel.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustQty(cat.id, 1)}
                            aria-label={`Increase ${cat.name} quantity`}
                            className="w-6 h-6 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-300"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Custom Quotation Request Toggle */}
            <div className="rounded-2xl bg-[#111116] border border-white/[0.08] p-5">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requestCustomQuote}
                  onChange={(e) => setRequestCustomQuote(e.target.checked)}
                  className="mt-1 rounded border-white/30 bg-black text-gold-400 focus:ring-gold-400"
                />
                <div className="flex-1">
                  <div className="text-sm font-bold text-white">
                    Request Custom Quotation for Advanced Scope
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Need multi-language AI video ads, extended lengths, custom VFX, or enterprise volume? Add your brief below.
                  </p>
                </div>
              </label>

              {requestCustomQuote && (
                <textarea
                  rows={3}
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Describe your target deliverables, languages, timelines, or custom requirements..."
                  className="mt-3 w-full rounded-xl bg-[#070709] border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-400"
                />
              )}
            </div>
          </div>

          {/* Right: Live Summary Panel (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 rounded-3xl bg-[#111116] border border-gold-500/35 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2 text-gold-400 text-xs font-mono uppercase tracking-wider font-bold">
                <Sliders className="w-4 h-4" />
                <span>Estimated Package Summary</span>
              </div>
              <span className="text-[11px] font-mono text-gray-400">USD</span>
            </div>

            {/* Duplicate Deliverable Guard */}
            {hasDeliverableOverlap && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/35 text-xs text-amber-200 space-y-2">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Deliverable Overlap Notice:</strong> Social Media Management already includes static posts and video edits. Remove standalone AI Content / Video Editing if you don&apos;t want extra unique assets on top.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={resolveOverlap}
                  className="text-[11px] font-bold text-amber-300 hover:underline"
                >
                  Remove overlapping standalone items
                </button>
              </div>
            )}

            {/* Selected Line Items */}
            {summary.lineItems.length === 0 ? (
              <div className="py-6 text-center text-xs text-gray-400 border border-dashed border-white/10 rounded-xl">
                Select one or more services on the left to build your estimate.
              </div>
            ) : (
              <ul className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {summary.lineItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-3 text-xs pb-2.5 border-b border-white/[0.06]"
                  >
                    <div>
                      <div className="font-semibold text-white">
                        {item.categoryName}
                      </div>
                      <div className="text-[11px] text-gray-400">
                        {item.tierName} {item.qty > 1 ? `× ${item.qty}` : ''}
                      </div>
                    </div>
                    <div className="text-right font-mono font-bold text-[#F5D791] shrink-0">
                      ${item.subtotal.toLocaleString()}
                      <span className="block text-[10px] font-normal text-gray-400">
                        {item.billing === 'monthly' ? '/month' : 'one-time'}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {/* Separate One-Time vs Monthly Totals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-[#070709] border border-white/[0.08]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">
                  One-Time Project Total
                </span>
                <div className="mt-1 text-2xl font-display font-extrabold text-white">
                  ${summary.oneTimeTotal.toLocaleString()}
                </div>
                <span className="text-[10px] text-gray-400">USD one-time</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#070709] border border-gold-500/30">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gold-400 block">
                  Recurring Monthly Total
                </span>
                <div className="mt-1 text-2xl font-display font-extrabold text-[#FFF1D2]">
                  ${summary.monthlyTotal.toLocaleString()}
                  <span className="text-xs font-normal text-gray-400">/mo</span>
                </div>
                <span className="text-[10px] text-gray-400">USD monthly</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGetCustomQuote}
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] text-black text-xs sm:text-sm font-extrabold shadow-glow-gold hover:scale-[1.01] transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Get My Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-2 text-[11px] text-gray-400 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <span>
                Final scope and pricing are confirmed after reviewing your project brief.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. INDIVIDUAL SERVICE PRICING                                     */}
      {/* ================================================================= */}
      <section className="py-20 bg-[#09090d] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400">
              Individual Service Pricing
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
              Clear Pricing. Exceptional Creative.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
              Explore individual services, choose the creative support you need, and get a clear understanding of what&apos;s included.
            </p>
          </div>

          <div className="space-y-8">
            {INDIVIDUAL_PRICING.map((srv) => (
              <div
                key={srv.id}
                id={srv.id}
                className="rounded-3xl bg-[#111116] border border-white/[0.08] p-6 sm:p-8 shadow-xl"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                  <div>
                    <span className="text-[11px] font-mono text-gold-400 uppercase tracking-wider">
                      Service {srv.number} · {srv.billingLabel}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white mt-1">
                      {srv.title}
                    </h3>
                  </div>

                  {srv.scrollToId ? (
                    <button
                      type="button"
                      onClick={() => scrollToSection(srv.scrollToId)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] text-black text-xs font-extrabold shrink-0"
                    >
                      <span>{srv.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        sendQuoteToInquiry(
                          srv.title,
                          `${srv.packages[0].priceLabel} (${srv.packages[0].name})`,
                          `Interested in ${srv.title} — starting with ${srv.packages[0].name} (${srv.packages[0].priceLabel}).`
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] text-black text-xs font-extrabold shrink-0"
                    >
                      <span>{srv.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Responsive Package Comparison Cards (easy to compare on mobile & desktop) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
                  {srv.packages.map((pkg) => (
                    <div
                      key={pkg.name}
                      className={`rounded-2xl p-5 border flex flex-col justify-between ${
                        pkg.highlighted
                          ? 'bg-[#17151c] border-gold-500/45'
                          : 'bg-[#0b0b0f] border-white/[0.08]'
                      }`}
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-display font-bold text-white">
                            {pkg.name}
                          </span>
                          <span className="text-lg font-mono font-extrabold text-[#FFF1D2]">
                            {pkg.priceLabel}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-gray-300">
                          {pkg.deliverables}
                        </p>

                        {pkg.tierItems && (
                          <ul className="mt-4 pt-3 border-t border-white/[0.08] space-y-1.5">
                            {pkg.tierItems.map((ti) => (
                              <li
                                key={ti}
                                className="flex items-start gap-2 text-[11px] text-gray-300"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                                <span>{ti}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Strategy 30-day bullets if present */}
                {srv.bullets && (
                  <div className="mb-4 p-4 rounded-2xl bg-[#0b0b0f] border border-white/[0.06]">
                    <div className="text-xs font-bold text-gold-400 mb-2">
                      {srv.bulletsTitle}
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {srv.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-center gap-2 text-xs text-gray-300"
                        >
                          <Check className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-300 pt-2">
                  <div>
                    <span className="font-bold text-white">Includes: </span>
                    {srv.includes}
                  </div>
                  <div>
                    <span className="font-bold text-gold-300">Scope &amp; Notes: </span>
                    {srv.scope}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. MONTHLY GROWTH PACKAGES                                        */}
      {/* ================================================================= */}
      <section
        id="monthly-growth-packages"
        className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400">
            Monthly Growth Packages
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
            Your Brand. Your Goals. Your Growth Plan.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
            Flexible monthly creative and social media packages designed to keep your brand consistent, professional, and ready for what&apos;s next.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {MONTHLY_GROWTH_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between border relative ${
                pkg.highlighted
                  ? 'bg-[#16141b] border-gold-500/60 shadow-glow-gold'
                  : 'bg-[#111116] border-white/[0.08]'
              }`}
            >
              <div>
                {pkg.badge && (
                  <span className="inline-block mb-3 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-400/40 text-[10px] font-mono font-bold text-gold-300">
                    {pkg.badge}
                  </span>
                )}
                <h3 className="text-lg font-display font-extrabold text-white tracking-wide">
                  {pkg.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-display font-extrabold text-[#FFF1D2]">
                    {pkg.price}
                  </span>
                  <span className="text-sm text-gray-400">{pkg.period}</span>
                </div>
                <p className="mt-3 text-xs text-gray-300 leading-relaxed">
                  {pkg.description}
                </p>

                <ul className="mt-6 pt-6 border-t border-white/[0.08] space-y-2.5">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs text-gray-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  sendQuoteToInquiry(
                    `Social Media Management — ${pkg.name}`,
                    `${pkg.price}${pkg.period}`,
                    `Selected Monthly Growth Package: ${pkg.name} (${pkg.price}${pkg.period}).`
                  )
                }
                className={`mt-8 w-full py-3.5 px-6 rounded-full text-xs font-extrabold transition-all inline-flex items-center justify-center gap-2 ${
                  pkg.highlighted
                    ? 'bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] text-black shadow-glow-gold'
                    : 'bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white'
                }`}
              >
                <span>{pkg.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Package Notes */}
        <div className="mt-8 p-5 rounded-2xl bg-[#111116] border border-white/[0.08] text-xs text-gray-400 space-y-2">
          <div className="font-bold text-gray-200">Package Notes:</div>
          {PACKAGE_NOTES.map((note) => (
            <p key={note} className="leading-relaxed">
              {note}
            </p>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. PRICING FAQ                                                    */}
      {/* ================================================================= */}
      <section className="py-20 bg-[#09090d] border-y border-white/[0.08]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-gold-400 mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>Pricing FAQ</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
              Common Questions
            </h2>
          </div>

          <div className="space-y-3">
            {PRICING_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-[#111116] border border-white/[0.08] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-white">{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-gold-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/[0.06] pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. FINAL CONVERSION CTA                                           */}
      {/* ================================================================= */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#111116] border border-gold-500/35 p-8 sm:p-14 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-[#C69341]/10 via-transparent to-[#F5D791]/5 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white">
              Your Next Big Creative Starts Here.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-gray-300 max-w-2xl mx-auto italic">
              &ldquo;Have a product to showcase, a brand to build, or content to create? Let&apos;s turn your ideas into something worth noticing.&rdquo;
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('booking-calendar')}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] text-black text-xs sm:text-sm font-extrabold shadow-glow-gold inline-flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Free Creative Call</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('custom-calculator')}
                className="px-7 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <span>Build Your Custom Plan</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <BookingCalendarWidget />
    </div>
  );
}
