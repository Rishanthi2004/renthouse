import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BedDouble,
  Box,
  Building2,
  Castle,
  DoorOpen,
  Home,
  LayoutGrid,
  Sofa,
  Store,
  Users,
} from 'lucide-react';
import { matchesCategory, PROPERTY_CATEGORIES } from '../data/properties';
import { CategoryItem, CategorySlug, Property } from '../types/property';

interface CategorySectionProps {
  properties: Property[];
  selectedCategory: CategorySlug;
  onSelectCategory: (slug: CategorySlug) => void;
}

const ICON_MAP: Record<CategoryItem['iconName'], typeof Home> = {
  Home,
  Building2,
  Castle,
  DoorOpen,
  BedDouble,
  LayoutGrid,
  Sofa,
  Box,
  Users,
  Store,
};

export function CategorySection({
  properties,
  selectedCategory,
  onSelectCategory,
}: CategorySectionProps) {
  return (
    <section id="categories" className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="font-display text-3xl sm:text-[2.25rem] font-semibold tracking-tight text-[#282522]">
            Browse by Property Category
          </h2>
          <p className="mt-3 text-[15px] text-[#6A635B] leading-relaxed">
            Explore a curated range of Indian rental homes tailored to your
            family size, furnishing preference, and lifestyle.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {PROPERTY_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            const count = properties.filter((p) =>
              matchesCategory(p, category.slug),
            ).length;
            const isActive = selectedCategory === category.slug;

            return (
              <motion.button
                key={category.slug}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.04, 0.32),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() =>
                  onSelectCategory(isActive ? 'all' : category.slug)
                }
                className={`group relative text-left rounded-2xl p-5 sm:p-6 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[148px] hover:-translate-y-1 ${
                  isActive
                    ? 'bg-[#493A32] text-white shadow-[0_14px_30px_-14px_rgba(73,58,50,0.45)]'
                    : 'bg-[#F1EEE6]/85 hover:bg-white text-[#282522] border border-transparent hover:border-[#D8C7AE]/70 hover:shadow-[0_12px_28px_-14px_rgba(73,58,50,0.16)]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'bg-white text-[#493A32] shadow-xs'
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isActive
                        ? 'text-[#D8C7AE]'
                        : 'text-[#6A635B]/60 group-hover:text-[#493A32]'
                    }`}
                  />
                </div>

                <div className="mt-5">
                  <h3 className="font-display text-[15px] font-semibold leading-snug">
                    {category.label}
                  </h3>
                  <p
                    className={`text-xs mt-1 tabular-nums ${
                      isActive ? 'text-white/75' : 'text-[#6A635B]'
                    }`}
                  >
                    {count} {count === 1 ? 'Property' : 'Properties'}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
