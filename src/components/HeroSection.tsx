import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BedDouble, MapPin, Search, SlidersHorizontal } from 'lucide-react';
import { CITY_LOCALITIES, IMAGES } from '../data/properties';
import { ResilientImage } from './ResilientImage';

export interface HeroSearchCriteria {
  city: string;
  locality: string;
  propertyType: string;
  bhk: string;
}

interface HeroSectionProps {
  totalAvailableCount: number;
  onSearch: (criteria: HeroSearchCriteria) => void;
  onExploreHouses: () => void;
}

const PROPERTY_TYPES = [
  'Independent House',
  'Apartment',
  'Villa',
  'PG / Shared Room',
  'Commercial Space',
];

const BHK_OPTIONS = [
  { label: 'Any BHK', value: '' },
  { label: '1 BHK', value: '1' },
  { label: '2 BHK', value: '2' },
  { label: '3 BHK', value: '3' },
  { label: '4+ BHK', value: '4+' },
];

export function HeroSection({
  totalAvailableCount,
  onSearch,
  onExploreHouses,
}: HeroSectionProps) {
  const [city, setCity] = useState('');
  const [locality, setLocality] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [bhk, setBhk] = useState('');

  const localities = useMemo(() => {
    if (!city) {
      return Object.values(CITY_LOCALITIES).flat();
    }
    return CITY_LOCALITIES[city] || [];
  }, [city]);

  const handleCityChange = (nextCity: string) => {
    setCity(nextCity);
    setLocality('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ city, locality, propertyType, bhk });
  };

  return (
    <section
      id="hero"
      className="relative pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Balanced Split Hero: Editorial Copy + Contained Modern Indian House Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-4"
          >
            <p className="text-sm font-medium text-[#6A635B] mb-4 flex items-center gap-2">
              <span>Verified Rental Homes</span>
              <span aria-hidden="true">·</span>
              <span>Tamil Nadu &amp; South India</span>
            </p>

            <h1 className="font-display text-[2.25rem] sm:text-[2.85rem] lg:text-[3.35rem] font-semibold tracking-[-0.025em] leading-[1.1] text-[#282522] max-w-xl">
              Find a Place You&apos;ll Love to Call Home
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-relaxed text-[#6A635B] max-w-lg">
              Explore thoughtfully selected rental homes that match your lifestyle
              and everyday comfort.
            </p>

            {/* Quiet key figures */}
            <div className="mt-8 pt-6 border-t border-[#282522]/10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <p className="font-display text-2xl font-semibold text-[#282522] tabular-nums">
                  {totalAvailableCount}+
                </p>
                <p className="text-xs text-[#6A635B] mt-0.5">
                  Verified Rental Homes
                </p>
              </div>
              <div className="w-px h-8 bg-[#282522]/10 hidden sm:block" />
              <div>
                <p className="font-display text-2xl font-semibold text-[#282522] tabular-nums">
                  7 Cities
                </p>
                <p className="text-xs text-[#6A635B] mt-0.5">
                  Namakkal to Chennai
                </p>
              </div>
              <div className="w-px h-8 bg-[#282522]/10 hidden sm:block" />
              <div>
                <button
                  type="button"
                  onClick={onExploreHouses}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#493A32] hover:text-[#282522] transition-colors cursor-pointer group"
                >
                  <span>Explore Available Homes</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <p className="text-xs text-[#6A635B] mt-0.5">
                  Ready for guided visits
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contained Indian Residential House Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full rounded-[28px] overflow-hidden bg-[#F1EEE6] shadow-[0_20px_50px_-24px_rgba(73,58,50,0.22)] aspect-[16/11] lg:aspect-auto lg:min-h-[390px]">
              <ResilientImage
                src={IMAGES.heroHouse}
                alt="Modern South Indian independent duplex house with teakwood louvers and portico parking"
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#282522]/65 via-[#282522]/25 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="text-xs text-white/85">Featured Residence</p>
                  <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                    Contemporary Duplex &amp; Independent Homes
                  </p>
                </div>
                <p className="text-xs sm:text-sm font-medium text-white/95 whitespace-nowrap">
                  Verified Homes
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Prominent Property Search Bar */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
          className="mt-8 lg:mt-10 bg-white rounded-[24px] p-4 sm:p-5 shadow-[0_14px_40px_-18px_rgba(73,58,50,0.16)] border border-[#282522]/6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 lg:gap-4 items-end">
            {/* Select City */}
            <div className="lg:col-span-2">
              <label
                htmlFor="hero-city"
                className="block text-xs font-medium text-[#6A635B] mb-1.5"
              >
                Select City
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#6A635B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="hero-city"
                  value={city}
                  onChange={(e) => handleCityChange(e.target.value)}
                  className="w-full h-12 pl-10 pr-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522] focus:border-[#493A32] focus:bg-white transition-colors cursor-pointer"
                >
                  <option value="">All Cities</option>
                  {Object.keys(CITY_LOCALITIES).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Select Location */}
            <div className="lg:col-span-3">
              <label
                htmlFor="hero-locality"
                className="block text-xs font-medium text-[#6A635B] mb-1.5"
              >
                Select Location
              </label>
              <select
                id="hero-locality"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full h-12 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522] focus:border-[#493A32] focus:bg-white transition-colors cursor-pointer"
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
            <div className="lg:col-span-3">
              <label
                htmlFor="hero-type"
                className="block text-xs font-medium text-[#6A635B] mb-1.5"
              >
                Property Type
              </label>
              <div className="relative">
                <SlidersHorizontal className="w-4 h-4 text-[#6A635B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="hero-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full h-12 pl-10 pr-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522] focus:border-[#493A32] focus:bg-white transition-colors cursor-pointer"
                >
                  <option value="">All Property Types</option>
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* BHK Configuration */}
            <div className="lg:col-span-2">
              <label
                htmlFor="hero-bhk"
                className="block text-xs font-medium text-[#6A635B] mb-1.5"
              >
                Bedrooms
              </label>
              <div className="relative">
                <BedDouble className="w-4 h-4 text-[#6A635B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="hero-bhk"
                  value={bhk}
                  onChange={(e) => setBhk(e.target.value)}
                  className="w-full h-12 pl-10 pr-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522] focus:border-[#493A32] focus:bg-white transition-colors cursor-pointer"
                >
                  {BHK_OPTIONS.map((b) => (
                    <option key={b.label} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search Houses CTA */}
            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full h-12 px-5 rounded-xl bg-[#493A32] hover:bg-[#362A24] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                <Search className="w-4 h-4 shrink-0" />
                <span>Search Houses</span>
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
