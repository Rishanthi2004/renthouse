import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface PageHeaderBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  onBackHome: () => void;
}

export function PageHeaderBanner({
  eyebrow,
  title,
  description,
  onBackHome,
}: PageHeaderBannerProps) {
  return (
    <section className="pt-8 pb-8 sm:pt-12 sm:pb-10 bg-[#F1EEE6]/65 border-b border-[#282522]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#493A32] hover:text-[#282522] transition-colors mb-5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium text-[#6A635B] mb-2">{eyebrow}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#282522]">
            {title}
          </h1>
          <p className="mt-3 text-[15px] text-[#6A635B] leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
