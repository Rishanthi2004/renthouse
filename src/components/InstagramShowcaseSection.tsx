import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  Link2,
  MapPin,
  Play,
  X,
} from 'lucide-react';
import { InstagramReelSlot } from '../types/property';
import { getInstagramEmbedUrl } from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

interface InstagramShowcaseSectionProps {
  reels: InstagramReelSlot[];
  onUpdateReelUrl: (reelId: string, url: string) => void;
  onViewProperty: (propertyId: string) => void;
}

export function InstagramShowcaseSection({
  reels,
  onUpdateReelUrl,
  onViewProperty,
}: InstagramShowcaseSectionProps) {
  const [activeReel, setActiveReel] = useState<InstagramReelSlot | null>(null);
  const [editingReel, setEditingReel] = useState<InstagramReelSlot | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [mobileIndex, setMobileIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const openEditor = (reel: InstagramReelSlot, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingReel(reel);
    setUrlInput(reel.reelUrl);
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReel) return;
    onUpdateReelUrl(editingReel.id, urlInput.trim());
    setEditingReel(null);
  };

  const scrollToReel = (index: number) => {
    const clamped = Math.max(0, Math.min(reels.length - 1, index));
    setMobileIndex(clamped);
    const el = sliderRef.current;
    if (!el) return;
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - 16,
        behavior: 'smooth',
      });
    }
  };

  const handleSliderScroll = () => {
    const el = sliderRef.current;
    if (!el || el.children.length === 0) return;
    const firstCard = el.children[0] as HTMLElement;
    const step = firstCard.offsetWidth + 14;
    if (step > 0) {
      const idx = Math.round(el.scrollLeft / step);
      setMobileIndex(Math.max(0, Math.min(reels.length - 1, idx)));
    }
  };

  const activeEmbedUrl = activeReel
    ? getInstagramEmbedUrl(activeReel.reelUrl)
    : null;

  return (
    <section id="instagram-reels" className="py-10 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-9"
        >
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-[2.15rem] font-semibold tracking-tight text-[#282522]">
              Take a Closer Look at Your Future Home
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[#6A635B] leading-relaxed">
              Explore our homes through real property walkthroughs.
            </p>
          </div>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#F1EEE6] hover:bg-[#493A32] text-[#282522] hover:text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>View More on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
        </motion.div>

        {/* Mobile: Comfortable One-After-One Horizontal Snap Carousel | Desktop: 4-Column Grid */}
        <div
          ref={sliderRef}
          onScroll={handleSliderScroll}
          className="flex lg:grid lg:grid-cols-4 gap-3.5 lg:gap-5 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory pb-2 -mx-4 px-4 lg:mx-0 lg:px-0"
        >
          {reels.map((reel, idx) => {
            const hasEmbed = Boolean(getInstagramEmbedUrl(reel.reelUrl));

            return (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.38,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setActiveReel(reel)}
                className="group relative snap-center shrink-0 w-[78vw] max-w-[290px] sm:w-[270px] lg:w-auto lg:max-w-none bg-white rounded-[22px] p-2.5 sm:p-3 border border-[#282522]/6 shadow-[0_10px_28px_-16px_rgba(73,58,50,0.16)] hover:shadow-[0_18px_36px_-16px_rgba(73,58,50,0.24)] transition-all duration-300 cursor-pointer flex flex-col"
              >
                {/* Compact Comfortable Mobile Frame -> 4:5 on Desktop */}
                <div className="relative aspect-[4/4.3] lg:aspect-[4/5] rounded-[16px] overflow-hidden bg-[#282522]">
                  <ResilientImage
                    src={reel.thumbnail}
                    alt={`${reel.propertyName} Instagram video walkthrough`}
                    fallbackTitle={reel.propertyName}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#282522]/80 via-[#282522]/20 to-[#282522]/15" />

                  {/* Top Row: Reel Slot Status + Edit URL */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-white bg-[#282522]/75 px-2 py-1 rounded-lg">
                      <Instagram className="w-3 h-3" />
                      <span>{hasEmbed ? 'Reel Linked' : 'Reel Slot'}</span>
                    </span>

                    <button
                      type="button"
                      onClick={(e) => openEditor(reel, e)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium bg-[#FAF9F5]/95 hover:bg-white text-[#282522] px-2 py-1 rounded-lg transition-colors cursor-pointer"
                      title="Add or edit Instagram Reel embed URL"
                    >
                      <Link2 className="w-3 h-3" />
                      <span>{hasEmbed ? 'Edit URL' : 'Add URL'}</span>
                    </button>
                  </div>

                  {/* Center Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FAF9F5]/95 group-hover:bg-[#493A32] text-[#493A32] group-hover:text-white flex items-center justify-center shadow-lg transition-all duration-200 group-hover:scale-110">
                      <Play className="w-4 h-4 sm:w-5 sm:h-5 ml-0.5 fill-current" />
                    </div>
                  </div>

                  {/* Bottom Info Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-[11px] text-white/80 tabular-nums">
                      Walkthrough · {reel.duration}
                    </p>
                    <h3 className="font-display text-sm sm:text-[15px] font-semibold leading-snug mt-0.5 line-clamp-1">
                      {reel.propertyName}
                    </h3>
                    <div className="mt-1 flex items-center gap-1 text-xs text-white/90">
                      <MapPin className="w-3 h-3 shrink-0 text-[#D8C7AE]" />
                      <span className="truncate">{reel.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Simple Mobile One-After-One Controls */}
        <div className="mt-4 flex lg:hidden items-center justify-between">
          <div className="flex items-center gap-1.5">
            {reels.map((r, i) => (
              <button
                key={r.id}
                type="button"
                onClick={() => scrollToReel(i)}
                aria-label={`View reel ${i + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  i === mobileIndex
                    ? 'w-6 bg-[#493A32]'
                    : 'w-1.5 bg-[#D8C7AE]'
                }`}
              />
            ))}
            <span className="ml-2 text-xs text-[#6A635B] tabular-nums">
              {mobileIndex + 1} / {reels.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToReel(mobileIndex - 1)}
              disabled={mobileIndex === 0}
              className="w-9 h-9 rounded-full bg-[#F1EEE6] text-[#282522] disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous reel"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToReel(mobileIndex + 1)}
              disabled={mobileIndex === reels.length - 1}
              className="w-9 h-9 rounded-full bg-[#493A32] text-white disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next reel"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Reel Preview / Live Embed Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-50 bg-[#282522]/75 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF9F5] rounded-[24px] max-w-md w-full overflow-hidden shadow-2xl border border-[#282522]/10"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#282522]/8">
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-semibold text-[#282522] truncate">
                    {activeReel.propertyName}
                  </h3>
                  <p className="text-xs text-[#6A635B] truncate">
                    {activeReel.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  className="w-8 h-8 rounded-full hover:bg-[#F1EEE6] flex items-center justify-center text-[#282522] cursor-pointer"
                  aria-label="Close Reel Preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {activeEmbedUrl ? (
                <div className="aspect-[9/14] max-h-[65vh] w-full bg-black">
                  <iframe
                    src={activeEmbedUrl}
                    title={`${activeReel.propertyName} Instagram Reel`}
                    className="w-full h-full border-0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="p-5">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#282522] mb-4">
                    <ResilientImage
                      src={activeReel.thumbnail}
                      alt={activeReel.propertyName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm font-medium text-[#282522]">
                    Instagram Reel Placeholder Ready
                  </p>
                  <p className="text-xs text-[#6A635B] mt-1.5 leading-relaxed">
                    {activeReel.highlights}. Connect your real Instagram Reel
                    URL to embed the live video walkthrough right here.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const slot = activeReel;
                        setActiveReel(null);
                        setEditingReel(slot);
                        setUrlInput(slot.reelUrl);
                      }}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#493A32] text-white text-xs font-medium hover:bg-[#362A24] transition-colors cursor-pointer"
                    >
                      Embed Instagram Reel URL
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const pid = activeReel.propertyId;
                        setActiveReel(null);
                        onViewProperty(pid);
                      }}
                      className="py-2.5 px-4 rounded-xl bg-[#F1EEE6] text-[#282522] text-xs font-medium hover:bg-[#D8C7AE]/60 transition-colors cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>View Property</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editable Instagram Reel URL Modal */}
      <AnimatePresence>
        {editingReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEditingReel(null)}
            className="fixed inset-0 z-50 bg-[#282522]/70 flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSaveUrl}
              className="bg-white rounded-[24px] max-w-md w-full p-6 shadow-2xl border border-[#282522]/10"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-base font-semibold text-[#282522]">
                  Link Instagram Reel Video
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingReel(null)}
                  className="w-8 h-8 rounded-full hover:bg-[#F1EEE6] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#6A635B] leading-relaxed mb-4">
                Paste an Instagram Reel or Post URL for{' '}
                <span className="font-medium text-[#282522]">
                  {editingReel.propertyName}
                </span>
                . Leave blank to keep as a placeholder.
              </p>

              <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                Instagram Reel Embed URL
              </label>
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://www.instagram.com/reel/YOUR_REEL_ID/"
                className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/12 text-sm text-[#282522] focus:border-[#493A32]"
              />

              <div className="mt-5 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingReel(null)}
                  className="px-4 py-2 rounded-full text-xs font-medium text-[#6A635B] hover:bg-[#F1EEE6] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#493A32] hover:bg-[#362A24] text-white text-xs font-medium cursor-pointer"
                >
                  Save Reel Link
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
