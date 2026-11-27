import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownUp, Check, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { CITY_LOCALITIES, INITIAL_FILTERS } from '../data/properties';
import { PropertyFilters, SortOption } from '../types/property';

interface AdvancedFilterPanelProps {
  appliedFilters: PropertyFilters;
  sortBy: SortOption;
  matchingCount: number;
  totalCount: number;
  onApplyFilters: (filters: PropertyFilters) => void;
  onClearAll: () => void;
  onSortChange: (sort: SortOption) => void;
}

const PROPERTY_TYPES = [
  'Independent House',
  'Apartment',
  'Villa',
  'PG / Shared Room',
  'Commercial Space',
];

const BHK_OPTIONS = ['1', '2', '3', '4+'];
const FURNISHING_OPTIONS = ['Fully Furnished', 'Semi-Furnished', 'Unfurnished'];
const WATER_OPTIONS = ['24/7 Borewell & Corp', '24/7 Municipal', '24/7 Borewell'];
const PREFERENCE_OPTIONS = ['Family Only', 'Bachelors Allowed', 'Family & Bachelors'];

export function AdvancedFilterPanel({
  appliedFilters,
  sortBy,
  matchingCount,
  totalCount,
  onApplyFilters,
  onClearAll,
  onSortChange,
}: AdvancedFilterPanelProps) {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState<PropertyFilters>(appliedFilters);

  useEffect(() => {
    setDraft(appliedFilters);
  }, [appliedFilters]);

  const localities = useMemo(() => {
    if (!draft.city) return Object.values(CITY_LOCALITIES).flat();
    return CITY_LOCALITIES[draft.city] || [];
  }, [draft.city]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (appliedFilters.category !== 'all') count++;
    if (appliedFilters.city) count++;
    if (appliedFilters.locality) count++;
    if (appliedFilters.propertyType) count++;
    if (appliedFilters.bhk) count++;
    if (appliedFilters.furnishing) count++;
    if (appliedFilters.bathrooms) count++;
    if (appliedFilters.parkingOnly) count++;
    if (appliedFilters.balconyOnly) count++;
    if (appliedFilters.liftOnly) count++;
    if (appliedFilters.waterSupply) count++;
    if (appliedFilters.petFriendlyOnly) count++;
    if (appliedFilters.availableImmediatelyOnly) count++;
    if (appliedFilters.tenantPreference) count++;
    if (appliedFilters.amenityFilter) count++;
    if (appliedFilters.searchQuery.trim()) count++;
    return count;
  }, [appliedFilters]);

  const handleApply = () => {
    onApplyFilters(draft);
    setExpanded(false);
  };

  const handleClear = () => {
    setDraft(INITIAL_FILTERS);
    onClearAll();
  };

  const toggleBool = (
    key:
      | 'parkingOnly'
      | 'balconyOnly'
      | 'liftOnly'
      | 'petFriendlyOnly'
      | 'availableImmediatelyOnly',
  ) => {
    setDraft((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="mb-8">
      {/* Compact Control Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#F1EEE6]/80 rounded-2xl p-4 border border-[#282522]/6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              expanded || activeFilterCount > 0
                ? 'bg-[#493A32] text-white'
                : 'bg-white text-[#282522] hover:bg-[#FAF9F5] border border-[#282522]/10'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Advanced Filters</span>
            {activeFilterCount > 0 && (
              <span className="ml-0.5 text-xs opacity-90 tabular-nums">
                ({activeFilterCount})
              </span>
            )}
          </button>

          <p className="text-sm text-[#6A635B] tabular-nums">
            Showing{' '}
            <span className="font-semibold text-[#282522]">{matchingCount}</span>{' '}
            of {totalCount} homes
          </p>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#493A32] hover:text-[#282522] underline underline-offset-4 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2.5 self-start md:self-auto">
          <ArrowDownUp className="w-4 h-4 text-[#6A635B] shrink-0" />
          <label htmlFor="property-sort" className="sr-only">
            Sort Properties
          </label>
          <select
            id="property-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="h-10 px-3.5 rounded-xl bg-white border border-[#282522]/10 text-sm text-[#282522] focus:border-[#493A32] cursor-pointer"
          >
            <option value="latest">Sort by Latest</option>
            <option value="area-desc">Sort by Largest Area</option>
            <option value="bhk-desc">Sort by Most Bedrooms</option>
          </select>
        </div>
      </div>

      {/* Active Amenity / Search Indicator */}
      {(appliedFilters.amenityFilter || appliedFilters.searchQuery.trim()) && (
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#6A635B]">
          {appliedFilters.searchQuery.trim() && (
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-[#282522]/10 text-[#282522]">
              Search: &ldquo;{appliedFilters.searchQuery}&rdquo;
              <button
                type="button"
                onClick={() =>
                  onApplyFilters({ ...appliedFilters, searchQuery: '' })
                }
                aria-label="Clear search query"
                className="text-[#6A635B] hover:text-[#282522] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          )}
          {appliedFilters.amenityFilter && (
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-[#282522]/10 text-[#282522]">
              Facility: {appliedFilters.amenityFilter}
              <button
                type="button"
                onClick={() =>
                  onApplyFilters({ ...appliedFilters, amenityFilter: '' })
                }
                aria-label="Clear facility filter"
                className="text-[#6A635B] hover:text-[#282522] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          )}
        </div>
      )}

      {/* Expandable Full Advanced Filter Panel */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 bg-white rounded-[24px] p-5 sm:p-6 border border-[#282522]/8 shadow-[0_14px_34px_-18px_rgba(73,58,50,0.16)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* City */}
                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    City
                  </label>
                  <select
                    value={draft.city}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        city: e.target.value,
                        locality: '',
                      }))
                    }
                    className="w-full h-11 px-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                  >
                    <option value="">All Cities</option>
                    {Object.keys(CITY_LOCALITIES).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Locality */}
                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Locality
                  </label>
                  <select
                    value={draft.locality}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, locality: e.target.value }))
                    }
                    className="w-full h-11 px-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                  >
                    <option value="">All Localities</option>
                    {localities.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Property Type */}
                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Property Type
                  </label>
                  <select
                    value={draft.propertyType}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        propertyType: e.target.value,
                      }))
                    }
                    className="w-full h-11 px-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                  >
                    <option value="">Any Type</option>
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* BHK */}
                <div>
                  <span className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    BHK
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {BHK_OPTIONS.map((b) => {
                      const active = draft.bhk === b;
                      return (
                        <button
                          key={b}
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              bhk: prev.bhk === b ? '' : b,
                            }))
                          }
                          className={`h-11 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#493A32] text-white'
                              : 'bg-[#FAF9F5] text-[#282522] border border-[#282522]/10 hover:bg-[#F1EEE6]'
                          }`}
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Furnishing */}
                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Furnishing
                  </label>
                  <select
                    value={draft.furnishing}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, furnishing: e.target.value }))
                    }
                    className="w-full h-11 px-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                  >
                    <option value="">Any Furnishing</option>
                    {FURNISHING_OPTIONS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Bathrooms */}
                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Minimum Bathrooms
                  </label>
                  <select
                    value={draft.bathrooms}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, bathrooms: e.target.value }))
                    }
                    className="w-full h-11 px-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                  >
                    <option value="">Any Bathrooms</option>
                    <option value="1">1+ Bathroom</option>
                    <option value="2">2+ Bathrooms</option>
                    <option value="3">3+ Bathrooms</option>
                  </select>
                </div>

                {/* Water Supply */}
                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Water Supply
                  </label>
                  <select
                    value={draft.waterSupply}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        waterSupply: e.target.value,
                      }))
                    }
                    className="w-full h-11 px-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                  >
                    <option value="">Any Water Supply</option>
                    {WATER_OPTIONS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Family / Bachelor Preference */}
                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Tenant Preference
                  </label>
                  <select
                    value={draft.tenantPreference}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        tenantPreference: e.target.value,
                      }))
                    }
                    className="w-full h-11 px-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                  >
                    <option value="">Any Preference</option>
                    {PREFERENCE_OPTIONS.map((pref) => (
                      <option key={pref} value={pref}>
                        {pref}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quick Feature Checkboxes */}
                <div className="sm:col-span-2 flex flex-col justify-end">
                  <span className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Essential Features
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { key: 'parkingOnly' as const, label: 'Parking' },
                      { key: 'balconyOnly' as const, label: 'Balcony' },
                      { key: 'liftOnly' as const, label: 'Lift' },
                      { key: 'petFriendlyOnly' as const, label: 'Pet Friendly' },
                      {
                        key: 'availableImmediatelyOnly' as const,
                        label: 'Available Immediately',
                      },
                    ].map((item) => {
                      const active = draft[item.key];
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => toggleBool(item.key)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#493A32] text-white'
                              : 'bg-[#FAF9F5] text-[#282522] border border-[#282522]/10 hover:bg-[#F1EEE6]'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" />}
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="mt-6 pt-5 border-t border-[#282522]/8 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClear}
                  className="px-5 py-2.5 rounded-full text-sm font-medium text-[#6A635B] hover:text-[#282522] hover:bg-[#F1EEE6] transition-colors cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={handleApply}
                  className="px-6 py-2.5 rounded-full bg-[#493A32] hover:bg-[#362A24] text-white text-sm font-medium transition-colors shadow-sm cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
