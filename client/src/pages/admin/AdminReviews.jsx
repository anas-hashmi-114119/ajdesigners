import React, { useState, useEffect } from 'react';
import {
  MessageSquareQuote,
  CheckCircle2,
  Clock,
  Trash2,
  Star,
  Check,
  X,
} from 'lucide-react';
import { reviewAPI } from '../../services/api';

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'pending' | 'approved'
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await reviewAPI.getAllAdmin();
      if (res.data.success) {
        setReviews(res.data.data || []);
      }
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleToggleApproval = async (id) => {
    setBusyId(id);
    try {
      const res = await reviewAPI.toggleApproval(id);
      if (res.data.success) {
        setReviews((prev) =>
          prev.map((r) => (r._id === id ? res.data.data : r))
        );
      }
    } catch (err) {
      alert('Failed to update review: ' + (err.response?.data?.message || err.message));
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this client review permanently?')) return;
    setBusyId(id);
    try {
      const res = await reviewAPI.delete(id);
      if (res.data.success) {
        setReviews((prev) => prev.filter((r) => r._id !== id));
      }
    } catch (err) {
      alert('Failed to delete review: ' + (err.response?.data?.message || err.message));
    } finally {
      setBusyId(null);
    }
  };

  const filtered = reviews.filter((r) => {
    if (filter === 'pending') return !r.isApproved;
    if (filter === 'approved') return r.isApproved;
    return true;
  });

  const pendingCount = reviews.filter((r) => !r.isApproved).length;
  const approvedCount = reviews.filter((r) => r.isApproved).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-extrabold text-navy-900">
            Client Reviews Moderation
          </h1>
          <p className="text-xs text-charcoal-500 mt-1">
            Approve or remove client reviews submitted from the homepage reviews showcase.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white border border-charcoal-200 rounded-xl p-1">
          {[
            { id: 'all', label: `All (${reviews.length})` },
            { id: 'pending', label: `Pending (${pendingCount})` },
            { id: 'approved', label: `Published (${approvedCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                filter === tab.id
                  ? 'bg-[#070709] text-[#F5D791]'
                  : 'text-charcoal-600 hover:bg-charcoal-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      {loading ? (
        <div className="bg-white rounded-2xl border border-charcoal-200 p-12 text-center text-xs text-charcoal-500">
          Loading client reviews...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-charcoal-200 p-12 text-center">
          <MessageSquareQuote className="w-8 h-8 text-charcoal-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-navy-900">No reviews in this view</p>
          <p className="text-xs text-charcoal-500 mt-1">
            Submissions from the homepage client review form will appear here for approval.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((rev) => (
            <div
              key={rev._id}
              className="bg-white rounded-2xl border border-charcoal-200 p-6 shadow-xs flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-navy-900">
                        {rev.clientName}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          rev.isApproved
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {rev.isApproved ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Published</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3" />
                            <span>Pending</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal-500">
                      {rev.role} · {rev.company}
                    </p>
                  </div>

                  <div className="flex items-center gap-0.5 text-amber-500 shrink-0">
                    {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <h3 className="mt-3 text-sm font-bold text-navy-900">
                  {rev.headline}
                </h3>
                <p className="mt-1.5 text-xs text-charcoal-600 leading-relaxed">
                  {rev.content}
                </p>
              </div>

              <div className="pt-3 border-t border-charcoal-100 flex items-center justify-between gap-3">
                <span className="text-[11px] font-mono text-charcoal-400">
                  {rev.category || 'general'} ·{' '}
                  {new Date(rev.createdAt).toLocaleDateString()}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={busyId === rev._id}
                    onClick={() => handleToggleApproval(rev._id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      rev.isApproved
                        ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    {rev.isApproved ? (
                      <>
                        <X className="w-3.5 h-3.5" />
                        <span>Unpublish</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve &amp; Publish</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={busyId === rev._id}
                    onClick={() => handleDelete(rev._id)}
                    aria-label="Delete review"
                    className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
