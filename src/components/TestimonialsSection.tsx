import { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/properties';

function getInitials(name: string): string {
  const parts = name
    .replace(/&/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'N';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollByCards = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = 290;
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section id="testimonials" className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-end justify-between gap-4 mb-7 sm:mb-9"
        >
          <div className="max-w-lg">
            <h2 className="font-display text-2xl sm:text-[2rem] font-semibold tracking-tight text-[#282522]">
              What Our Tenants Say
            </h2>
            <p className="mt-2 text-sm text-[#6A635B] leading-relaxed">
              Verified feedback from families and professionals across Tamil
              Nadu.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCards('left')}
              className="w-9 h-9 rounded-full bg-[#F1EEE6] hover:bg-[#493A32] text-[#282522] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards('right')}
              className="w-9 h-9 rounded-full bg-[#493A32] hover:bg-[#362A24] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Compact, Distinct Editorial Review Strip */}
        <div
          ref={scrollRef}
          className="flex gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {TESTIMONIALS.map((item, idx) => {
            const isAccent = idx % 2 === 1;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.04, 0.16),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`snap-start shrink-0 w-[262px] sm:w-[292px] rounded-2xl p-4 sm:p-5 border transition-colors flex flex-col justify-between ${
                  isAccent
                    ? 'bg-[#F1EEE6] border-[#D8C7AE]/60'
                    : 'bg-white border-[#282522]/8'
                }`}
              >
                {/* Compact Top Author Row with Monogram Avatar */}
                <div>
                  <div className="flex items-center justify-between gap-2.5 mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-display font-semibold shrink-0 ${
                          isAccent
                            ? 'bg-[#493A32] text-[#FAF9F5]'
                            : 'bg-[#F1EEE6] text-[#493A32]'
                        }`}
                        aria-hidden="true"
                      >
                        {getInitials(item.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-[13px] font-semibold text-[#282522] truncate leading-tight">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#6A635B] truncate mt-0.5">
                          {item.city} · {item.role}
                        </p>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-0.5 shrink-0"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      <Star className="w-3.5 h-3.5 fill-[#493A32] text-[#493A32]" />
                      <span className="text-xs font-semibold text-[#282522] tabular-nums">
                        {item.rating}.0
                      </span>
                    </div>
                  </div>

                  {/* Concise Quote */}
                  <p className="text-[13px] text-[#282522]/85 leading-relaxed line-clamp-4">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Minimal Footer */}
                <div className="mt-3.5 pt-2.5 border-t border-[#282522]/8 flex items-center justify-between gap-2 text-[11px] text-[#6A635B]">
                  <span className="font-medium text-[#493A32] truncate">
                    {item.rentedHome}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
