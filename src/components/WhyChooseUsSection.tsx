import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CalendarCheck,
  ChevronDown,
  FileCheck2,
  Handshake,
  ShieldCheck,
} from 'lucide-react';
import { IMAGES } from '../data/properties';
import { ResilientImage } from './ResilientImage';

const PILLARS = [
  {
    id: 'verified',
    title: 'Verified Rental Properties',
    summary:
      'Every independent house, apartment, and villa is physically inspected by our Tamil Nadu field team for ownership authenticity, water supply, electrical safety, and accurate room photographs.',
    metric: '100% On-Site Physical Verification',
    icon: ShieldCheck,
  },
  {
    id: 'transparent',
    title: 'Clear & Honest Terms',
    summary:
      'Every listing comes directly from verified homeowners with clear occupancy rules, utility details, and move-in readiness shared upfront before your visit.',
    metric: 'Direct Verified Owner Details',
    icon: FileCheck2,
  },
  {
    id: 'visits',
    title: 'Easy Property Visits',
    summary:
      'Shortlist homes using real photographs and video walkthroughs, then book guided in-person visits at a time slot that suits your family across Namakkal, Salem, Erode, Coimbatore, and Chennai.',
    metric: 'Same-Day & Weekend Guided Visits',
    icon: CalendarCheck,
  },
  {
    id: 'assistance',
    title: 'Trusted Property Assistance',
    summary:
      'From rental agreement drafting aligned with the Tamil Nadu Tenancy Act to smooth move-in handover checklists, our local coordinators stay with you through key handover.',
    metric: 'Dedicated Move-In Support Team',
    icon: Handshake,
  },
];

export function WhyChooseUsSection() {
  const [openId, setOpenId] = useState<string>('verified');

  return (
    <section
      id="about-us"
      className="py-16 sm:py-20 lg:py-24 bg-[#F1EEE6]/60 border-y border-[#282522]/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="font-display text-3xl sm:text-[2.35rem] font-semibold tracking-tight text-[#282522]">
            Making Your House Search Simple
          </h2>
          <p className="mt-3 text-[15px] text-[#6A635B] leading-relaxed">
            Built around honesty and local care, Nivasam removes the guesswork
            from renting a home in Tamil Nadu and across India.
          </p>
        </motion.div>

        {/* Reference-inspired Split Layout: 4 Interactive Cards Left + Layered Architectural Photography Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: 4 Pillars */}
          <div className="lg:col-span-6 space-y-3.5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isOpen = openId === pillar.id;

              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`rounded-2xl transition-all duration-200 border ${
                    isOpen
                      ? 'bg-white border-[#D8C7AE] shadow-[0_12px_30px_-16px_rgba(73,58,50,0.16)]'
                      : 'bg-[#FAF9F5]/80 border-[#282522]/8 hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(pillar.id)}
                    className="w-full px-5 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#493A32] text-white'
                            : 'bg-[#F1EEE6] text-[#493A32]'
                        }`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#282522]">
                          {pillar.title}
                        </h3>
                        <p className="text-xs text-[#6A635B] mt-0.5">
                          {pillar.metric}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-4 h-4 text-[#6A635B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#493A32]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 pl-[4.65rem] text-sm text-[#6A635B] leading-relaxed">
                          {pillar.summary}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Layered Dual Indian House & Interior Photography */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative pb-12 sm:pb-16"
          >
            <div className="rounded-[28px] overflow-hidden bg-[#E9E2D4] aspect-[4/3] w-[90%] shadow-[0_18px_44px_-22px_rgba(73,58,50,0.28)]">
              <ResilientImage
                src={IMAGES.erode3bhk}
                alt="Verified 3 BHK contemporary South Indian duplex house in Erode"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute right-0 bottom-0 w-[56%] sm:w-[50%] rounded-[22px] overflow-hidden border-[6px] border-[#FAF9F5] shadow-[0_20px_44px_-18px_rgba(73,58,50,0.3)] aspect-[4/3] bg-white">
              <ResilientImage
                src={IMAGES.livingInterior}
                alt="Sunlit modern Tamil Nadu residential living room interior"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
