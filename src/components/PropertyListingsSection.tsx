import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Home } from 'lucide-react';
import { CategorySlug, Property, PropertyFilters, SortOption } from '../types/property';
import { AdvancedFilterPanel } from './AdvancedFilterPanel';
import { PropertyCard } from './PropertyCard';

interface PropertyListingsSectionProps {
  properties: Property[];
  totalCount: number;
  filters: PropertyFilters;
  sortBy: SortOption;
  wishlistIds: string[];
  onApplyFilters: (filters: PropertyFilters) => void;
  onSelectCategory: (slug: CategorySlug) => void;
  onClearAll: () => void;
  onSortChange: (sort: SortOption) => void;
  onToggleWishlist: (id: string) => void;
  onViewDetails: (id: string) => void;
  isDedicatedPage?: boolean;
  onOpenAllPage?: () => void;
}

const QUICK_TABS: { slug: CategorySlug; label: string }[] = [
  { slug: 'all', label: 'All Homes' },
  { slug: 'independent-houses', label: 'Independent Houses' },
  { slug: 'apartments', label: 'Apartments' },
  { slug: 'villas', label: 'Villas' },
  { slug: '2-bhk', label: '2 BHK' },
  { slug: '3-bhk', label: '3 BHK' },
  { slug: 'furnished', label: 'Furnished' },
  { slug: 'pg-shared', label: 'PG / Shared' },
];

export function PropertyListingsSection({
  properties,
  totalCount,
  filters,
  sortBy,
  wishlistIds,
  onApplyFilters,
  onSelectCategory,
  onClearAll,
  onSortChange,
  onToggleWishlist,
  onViewDetails,
  isDedicatedPage = false,
  onOpenAllPage,
}: PropertyListingsSectionProps) {
  const [showAll, setShowAll] = useState(false);

  const visibleProperties =
    isDedicatedPage || showAll ? properties : properties.slice(0, 6);
  const hasMore = !isDedicatedPage && properties.length > 6;

  return (
    <section
      id="explore-houses"
      className={isDedicatedPage ? 'py-10 sm:py-14' : 'py-16 sm:py-20 lg:py-24'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row matching reference editorial split */}
        {!isDedicatedPage && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8"
          >
            <div className="max-w-xl">
              <h2 className="font-display text-3xl sm:text-[2.35rem] font-semibold tracking-tight text-[#282522] leading-[1.15]">
                Explore Homes Available for Rent
              </h2>
            </div>
            <p className="text-[15px] text-[#6A635B] max-w-md leading-relaxed">
              Handpicked independent houses, family apartments, and courtyard
              villas with verified owner details and clear terms.
            </p>
          </motion.div>
        )}

        {/* Reference-style Quick Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-5">
          {QUICK_TABS.map((tab) => {
            const active = filters.category === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => onSelectCategory(tab.slug)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#493A32] text-white'
                    : 'bg-[#F1EEE6] text-[#282522]/80 hover:bg-[#D8C7AE]/45 hover:text-[#282522]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Advanced Filter Panel */}
        <AdvancedFilterPanel
          appliedFilters={filters}
          sortBy={sortBy}
          matchingCount={properties.length}
          totalCount={totalCount}
          onApplyFilters={onApplyFilters}
          onClearAll={onClearAll}
          onSortChange={onSortChange}
        />

        {/* Responsive 3-Column Property Grid */}
        {visibleProperties.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {visibleProperties.map((property, idx) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  index={idx}
                  isWishlisted={wishlistIds.includes(property.id)}
                  onToggleWishlist={onToggleWishlist}
                  onViewDetails={onViewDetails}
                />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenAllPage) {
                      onOpenAllPage();
                    } else {
                      setShowAll((prev) => !prev);
                    }
                  }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#493A32] hover:bg-[#362A24] text-white text-sm font-medium transition-colors shadow-sm cursor-pointer"
                >
                  <span>
                    {onOpenAllPage
                      ? `View All Properties (${properties.length})`
                      : showAll
                        ? 'Show Featured Properties'
                        : `View All Properties (${properties.length})`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-[24px] p-12 text-center border border-[#282522]/8">
            <div className="w-12 h-12 rounded-2xl bg-[#F1EEE6] text-[#493A32] flex items-center justify-center mx-auto mb-4">
              <Home className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-semibold text-[#282522]">
              No rental homes match your current filters
            </h3>
            <p className="mt-2 text-sm text-[#6A635B] max-w-md mx-auto">
              Try choosing another city, locality, or configuration, or reset
              filters to browse all available Tamil Nadu homes.
            </p>
            <button
              type="button"
              onClick={onClearAll}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#493A32] text-white text-sm font-medium hover:bg-[#362A24] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
