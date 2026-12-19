import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  Palette,
  Video,
  Sparkles,
  Share2,
  Scissors,
  Target,
  Upload,
  Plus,
  Trash2,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Save,
  Image as ImageIcon,
  FolderOpen,
} from 'lucide-react';
import { SIX_SERVICE_CREATIVES, mergePortfolioShowcase } from '../../data/portfolioShowcaseData';
import { settingsAPI, uploadAPI } from '../../services/api';

const SERVICE_ICONS = {
  'creative-06': Camera,
  'creative-02': Sparkles,
  'creative-01': Video,
  'creative-03': Share2,
  'creative-04': Scissors,
  'creative-05': Target,
};

const TAB_ICONS = {
  camera: Camera,
  palette: Palette,
};

function normalizeSampleList(samples) {
  return samples.map((item, index) => ({
    ...item,
    id: item.id || `sample-${Date.now()}-${index}`,
    num: String(index + 1).padStart(2, '0'),
  }));
}

export default function AdminServiceShowcasePanel() {
  const [overrides, setOverrides] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingState, setUploadingState] = useState('');
  const [statusMessage, setStatusMessage] = useState(null);
  const [selectedServiceId, setSelectedServiceId] = useState(SIX_SERVICE_CREATIVES[0]._id);
  const [selectedTabId, setSelectedTabId] = useState('ai-product-photography');
  const [hasUnsavedEdits, setHasUnsavedEdits] = useState(false);

  const bulkReplaceInputRef = useRef(null);
  const bulkAppendInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const showStatus = (type, text) => {
    setStatusMessage({ type, text });
    setTimeout(() => {
      setStatusMessage((prev) => (prev?.text === text ? null : prev));
    }, 4000);
  };

  useEffect(() => {
    let active = true;
    settingsAPI
      .get()
      .then((res) => {
        if (active && res.data?.success) {
          setOverrides(res.data.settings?.portfolioShowcase || {});
        }
      })
      .catch((err) => {
        console.error('Failed to load portfolio showcase settings:', err);
        if (active) showStatus('error', 'Failed to load saved portfolio showcase settings.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const mergedServices = useMemo(
    () => mergePortfolioShowcase(SIX_SERVICE_CREATIVES, overrides),
    [overrides]
  );

  const activeService = useMemo(
    () => mergedServices.find((s) => s._id === selectedServiceId) || mergedServices[0],
    [mergedServices, selectedServiceId]
  );

  const baseService = useMemo(
    () => SIX_SERVICE_CREATIVES.find((s) => s._id === selectedServiceId) || SIX_SERVICE_CREATIVES[0],
    [selectedServiceId]
  );

  const hasTabs = Array.isArray(activeService?.tabs) && activeService.tabs.length > 0;
  const activeTab = useMemo(() => {
    if (!hasTabs) return null;
    return activeService.tabs.find((t) => t.id === selectedTabId) || activeService.tabs[0];
  }, [activeService, hasTabs, selectedTabId]);

  const baseTab = useMemo(() => {
    if (!hasTabs || !baseService?.tabs) return null;
    return baseService.tabs.find((t) => t.id === activeTab?.id) || baseService.tabs[0];
  }, [baseService, hasTabs, activeTab]);

  const currentSamples = hasTabs ? activeTab?.samples || [] : activeService?.samples || [];
  const defaultSamples = hasTabs ? baseTab?.samples || [] : baseService?.samples || [];

  const persistOverrides = async (nextOverrides, successText) => {
    setSaving(true);
    try {
      const res = await settingsAPI.update({ portfolioShowcase: nextOverrides });
      if (res.data?.success) {
        setOverrides(res.data.settings?.portfolioShowcase || nextOverrides);
        setHasUnsavedEdits(false);
        showStatus('success', successText || 'Service portfolio updated on live site.');
      }
    } catch (err) {
      console.error('Failed to save portfolio showcase:', err);
      showStatus('error', err.response?.data?.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const buildUpdatedOverrides = (nextSamples, nextCoverImage = undefined) => {
    const prevServiceOverride = overrides[activeService._id] || {};
    const normalized = normalizeSampleList(nextSamples);

    if (hasTabs && activeTab) {
      const nextTabsOverride = {
        ...(prevServiceOverride.tabs || {}),
        [activeTab.id]: {
          samples: normalized,
        },
      };
      const isPrimaryTab = activeService.tabs[0]?.id === activeTab.id;
      return {
        ...overrides,
        [activeService._id]: {
          ...prevServiceOverride,
          tabs: nextTabsOverride,
          ...(isPrimaryTab ? { samples: normalized } : {}),
          ...(nextCoverImage !== undefined ? { coverImage: nextCoverImage } : {}),
        },
      };
    }

    return {
      ...overrides,
      [activeService._id]: {
        ...prevServiceOverride,
        samples: normalized,
        ...(nextCoverImage !== undefined ? { coverImage: nextCoverImage } : {}),
      },
    };
  };

  const uploadFilesSequentially = async (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return [];

    const uploadedUrls = [];
    for (let i = 0; i < files.length; i += 1) {
      setUploadingState(`Uploading image ${i + 1} of ${files.length}...`);
      const res = await uploadAPI.uploadFile(files[i]);
      if (res.data?.success && res.data.url) {
        uploadedUrls.push(res.data.url);
      }
    }
    return uploadedUrls;
  };

  const handleBulkUpload = async (e, mode) => {
    const files = e.target.files;
    e.target.value = '';
    if (!files || files.length === 0) return;

    try {
      const urls = await uploadFilesSequentially(files);
      if (urls.length === 0) return;

      let nextSamples;
      if (mode === 'replace') {
        nextSamples = [...currentSamples];
        urls.forEach((url, idx) => {
          if (idx < nextSamples.length) {
            nextSamples[idx] = { ...nextSamples[idx], image: url };
          } else {
            nextSamples.push({
              id: `custom-${Date.now()}-${idx}`,
              num: String(idx + 1).padStart(2, '0'),
              tag: activeTab?.label || activeService.shortCategory || 'Portfolio',
              title: `${activeTab?.label || activeService.title} ${idx + 1}`,
              note: '',
              image: url,
            });
          }
        });
      } else {
        const startIdx = currentSamples.length;
        const added = urls.map((url, idx) => ({
          id: `custom-${Date.now()}-${startIdx + idx}`,
          num: String(startIdx + idx + 1).padStart(2, '0'),
          tag: activeTab?.label || activeService.shortCategory || 'Portfolio',
          title: `${activeTab?.label || activeService.title} ${startIdx + idx + 1}`,
          note: '',
          image: url,
        }));
        nextSamples = [...currentSamples, ...added];
      }

      const nextOverrides = buildUpdatedOverrides(nextSamples);
      setOverrides(nextOverrides);
      await persistOverrides(
        nextOverrides,
        `Uploaded ${urls.length} image${urls.length > 1 ? 's' : ''} and published to live portfolio.`
      );
    } catch (err) {
      console.error('Bulk upload failed:', err);
      showStatus('error', err.response?.data?.message || err.message || 'Image upload failed.');
    } finally {
      setUploadingState('');
    }
  };

  const handleSingleSlotUpload = async (slotIndex, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      setUploadingState(`Uploading slot #${String(slotIndex + 1).padStart(2, '0')}...`);
      const res = await uploadAPI.uploadFile(file);
      if (res.data?.success && res.data.url) {
        const nextSamples = currentSamples.map((item, idx) =>
          idx === slotIndex ? { ...item, image: res.data.url } : item
        );
        const nextOverrides = buildUpdatedOverrides(nextSamples);
        setOverrides(nextOverrides);
        await persistOverrides(nextOverrides, `Updated sample #${String(slotIndex + 1).padStart(2, '0')}.`);
      }
    } catch (err) {
      console.error('Slot upload failed:', err);
      showStatus('error', err.response?.data?.message || 'Upload failed.');
    } finally {
      setUploadingState('');
    }
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      setUploadingState('Uploading folder cover image...');
      const res = await uploadAPI.uploadFile(file);
      if (res.data?.success && res.data.url) {
        const nextOverrides = buildUpdatedOverrides(currentSamples, res.data.url);
        setOverrides(nextOverrides);
        await persistOverrides(nextOverrides, 'Folder cover image updated.');
      }
    } catch (err) {
      console.error('Cover upload failed:', err);
      showStatus('error', err.response?.data?.message || 'Cover upload failed.');
    } finally {
      setUploadingState('');
    }
  };

  const handleRemoveSlot = async (slotIndex) => {
    if (currentSamples.length <= 1) {
      showStatus('error', 'At least 1 sample image must remain in the service folder.');
      return;
    }
    const nextSamples = currentSamples.filter((_, idx) => idx !== slotIndex);
    const nextOverrides = buildUpdatedOverrides(nextSamples);
    setOverrides(nextOverrides);
    await persistOverrides(nextOverrides, `Removed sample #${String(slotIndex + 1).padStart(2, '0')}.`);
  };

  const handleResetSlot = async (slotIndex) => {
    const fallback = defaultSamples[slotIndex];
    if (!fallback) return;
    const nextSamples = currentSamples.map((item, idx) =>
      idx === slotIndex ? { ...fallback } : item
    );
    const nextOverrides = buildUpdatedOverrides(nextSamples);
    setOverrides(nextOverrides);
    await persistOverrides(nextOverrides, `Reset slot #${String(slotIndex + 1).padStart(2, '0')} to default.`);
  };

  const handleResetService = async () => {
    if (!window.confirm(`Reset all images in "${activeService.title}" back to the default showcase?`)) {
      return;
    }
    const nextOverrides = { ...overrides };
    delete nextOverrides[activeService._id];
    setOverrides(nextOverrides);
    await persistOverrides(nextOverrides, `Reset "${activeService.title}" to default images.`);
  };

  const handleSampleFieldChange = (slotIndex, field, value) => {
    const nextSamples = currentSamples.map((item, idx) =>
      idx === slotIndex ? { ...item, [field]: value } : item
    );
    const nextOverrides = buildUpdatedOverrides(nextSamples);
    setOverrides(nextOverrides);
    setHasUnsavedEdits(true);
  };

  const getCustomCountForService = (svc) => {
    if (Array.isArray(svc.tabs) && svc.tabs.length > 0) {
      return svc.tabs.reduce(
        (acc, tab) => acc + tab.samples.filter((s) => s.image?.startsWith('/uploads/')).length,
        0
      );
    }
    return (svc.samples || []).filter((s) => s.image?.startsWith('/uploads/')).length;
  };

  if (loading) {
    return (
      <div className="bg-[#111116] rounded-3xl p-12 border border-white/[0.08] text-center text-xs text-gray-400 animate-pulse">
        Loading Service Portfolio Manager...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Status Banner */}
      {statusMessage && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-medium flex items-center gap-2 ${
            statusMessage.type === 'error'
              ? 'bg-red-500/10 border-red-500/30 text-red-300'
              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
          }`}
        >
          {statusMessage.type === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Service Selector Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {mergedServices.map((svc, idx) => {
          const Icon = SERVICE_ICONS[svc._id] || FolderOpen;
          const isSelected = svc._id === activeService._id;
          const customCount = getCustomCountForService(svc);

          return (
            <button
              key={svc._id}
              type="button"
              onClick={() => {
                setSelectedServiceId(svc._id);
                if (Array.isArray(svc.tabs) && svc.tabs.length > 0) {
                  setSelectedTabId(svc.tabs[0].id);
                }
              }}
              className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                isSelected
                  ? 'bg-[#C69440]/15 border-[#C69440] shadow-[0_0_24px_rgba(198,148,64,0.18)]'
                  : 'bg-[#111116] border-white/[0.08] hover:border-white/20 hover:bg-[#16161d]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                  isSelected
                    ? 'bg-[#C69440] text-black border-[#F5D791]'
                    : 'bg-[#0b0b0f] text-[#C69440] border-[#C69440]/30'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#C69440]">
                    Folder 0{idx + 1}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      customCount > 0
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : 'bg-white/[0.06] text-gray-400'
                    }`}
                  >
                    {customCount > 0 ? `${customCount} Uploaded` : 'Default'}
                  </span>
                </div>
                <div className="text-sm font-display font-bold text-white truncate mt-0.5">
                  {svc.title}
                </div>
                <div className="text-[11px] text-gray-400 truncate mt-0.5">
                  {Array.isArray(svc.tabs) && svc.tabs.length > 0
                    ? `${svc.tabs.length} tabs • ${svc.tabs.reduce((a, t) => a + t.samples.length, 0)} samples`
                    : `${svc.samples?.length || 0} samples`}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Service Editor */}
      <div className="bg-[#111116] rounded-3xl p-5 sm:p-7 border border-white/[0.08] space-y-6">
        {/* Header + Bulk Actions */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#C69440]">
              Editing Live Service Folder
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white mt-0.5">
              {activeService.title}
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Upload real client/studio images to replace the dummy visuals. Changes appear immediately on the live Portfolio page.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              ref={bulkReplaceInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleBulkUpload(e, 'replace')}
            />
            <input
              ref={bulkAppendInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => handleBulkUpload(e, 'append')}
            />

            <button
              type="button"
              disabled={Boolean(uploadingState) || saving}
              onClick={() => bulkReplaceInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold text-black bg-[#C69440] hover:bg-[#d6a44e] disabled:opacity-50 transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Multiple (Replace Slots)</span>
            </button>

            <button
              type="button"
              disabled={Boolean(uploadingState) || saving}
              onClick={() => bulkAppendInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.1] disabled:opacity-50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Extra Images</span>
            </button>

            {hasUnsavedEdits && (
              <button
                type="button"
                disabled={saving}
                onClick={() => persistOverrides(overrides, 'Saved text edits to live portfolio.')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save Text Edits'}</span>
              </button>
            )}

            <button
              type="button"
              disabled={Boolean(uploadingState) || saving}
              onClick={handleResetService}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-300 hover:text-white bg-[#0b0b0f] hover:bg-white/[0.06] border border-white/[0.08] transition-colors"
              title="Restore all default dummy images for this service"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All</span>
            </button>
          </div>
        </div>

        {/* Upload Progress Bar */}
        {uploadingState && (
          <div className="p-3.5 rounded-xl bg-[#C69440]/10 border border-[#C69440]/30 text-[#F5D791] text-xs font-semibold flex items-center gap-2.5 animate-pulse">
            <Upload className="w-4 h-4 shrink-0" />
            <span>{uploadingState}</span>
          </div>
        )}

        {/* Sub-Tabs for Dual Service (AI Product Photography & Brand Identity) */}
        {hasTabs && (
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#0b0b0f] border border-white/[0.08] w-fit">
            {activeService.tabs.map((tab) => {
              const TabIcon = TAB_ICONS[tab.iconKey] || Camera;
              const isTabActive = activeTab?.id === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedTabId(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    isTabActive
                      ? 'bg-[#C69440] text-black shadow-sm'
                      : 'text-gray-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  <span className="text-[10px] opacity-75">({tab.samples.length})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Folder Cover / Backdrop Preview */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0b0b0f] border border-white/[0.08]">
          <div className="flex items-center gap-4">
            <img
              src={activeService.coverImage}
              alt={activeService.title}
              className="w-16 h-16 rounded-xl object-cover border border-white/[0.1] bg-black shrink-0"
            />
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-[#C69440]" />
                <span>Folder Cover &amp; Modal Backdrop Image</span>
              </div>
              <p className="text-[11px] text-gray-400 mt-0.5">
                Used as the blurred modal backdrop and fallback cover when opening this folder.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleCoverUpload}
            />
            <button
              type="button"
              disabled={Boolean(uploadingState) || saving}
              onClick={() => coverInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.1] transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Change Cover</span>
            </button>
          </div>
        </div>

        {/* Sample Slots Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentSamples.map((sample, idx) => {
            const isUploaded = sample.image?.startsWith('/uploads/');
            const hasDefaultFallback = Boolean(defaultSamples[idx]);

            return (
              <div
                key={sample.id || idx}
                className="bg-[#0b0b0f] rounded-2xl border border-white/[0.08] overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative aspect-[4/3] bg-black overflow-hidden">
                  <img
                    src={sample.image}
                    alt={sample.title || `Sample ${idx + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-sm text-[10px] font-mono font-bold text-white border border-white/15">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold backdrop-blur-sm ${
                        isUploaded
                          ? 'bg-emerald-500/80 text-white'
                          : 'bg-black/70 text-gray-300 border border-white/10'
                      }`}
                    >
                      {isUploaded ? 'Uploaded' : 'Default'}
                    </span>
                  </div>
                </div>

                <div className="p-3.5 space-y-2.5">
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={sample.title || ''}
                      onChange={(e) => handleSampleFieldChange(idx, 'title', e.target.value)}
                      placeholder="Sample title"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#111116] border border-white/[0.08] text-xs font-semibold text-white focus:outline-none focus:border-[#C69440]/60"
                    />
                    <input
                      type="text"
                      value={sample.tag || ''}
                      onChange={(e) => handleSampleFieldChange(idx, 'tag', e.target.value)}
                      placeholder="Tag (e.g. AI Product Photo)"
                      className="w-full px-2.5 py-1 rounded-lg bg-[#111116] border border-white/[0.06] text-[11px] text-gray-300 focus:outline-none focus:border-[#C69440]/60"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/[0.06]">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold text-black bg-[#C69440] hover:bg-[#d6a44e] cursor-pointer transition-colors">
                      <Upload className="w-3 h-3" />
                      <span>Replace Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={Boolean(uploadingState) || saving}
                        onChange={(e) => handleSingleSlotUpload(idx, e)}
                      />
                    </label>

                    <div className="flex items-center gap-1">
                      {hasDefaultFallback && isUploaded && (
                        <button
                          type="button"
                          onClick={() => handleResetSlot(idx)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.08] transition-colors"
                          title="Restore default image for this slot"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {currentSamples.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveSlot(idx)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                          title="Remove this sample slot"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
