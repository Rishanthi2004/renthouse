import { motion } from 'motion/react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Car,
  Heart,
  MapPin,
  Maximize2,
  Sofa,
} from 'lucide-react';
import { Property } from '../types/property';
import { ResilientImage } from './ResilientImage';

interface PropertyCardProps {
  property: Property;
  index?: number;
  isWishlisted: boolean;
  onToggleWishlist: (propertyId: string) => void;
  onViewDetails: (propertyId: string) => void;
}

export function PropertyCard({
  property,
  index = 0,
  isWishlisted,
  onToggleWishlist,
  onViewDetails,
}: PropertyCardProps) {
  const isAvailable = property.status === 'Available';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.42,
        delay: Math.min((index % 3) * 0.06, 0.18),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group bg-white rounded-[24px] p-3.5 shadow-[0_10px_30px_-16px_rgba(73,58,50,0.14)] hover:shadow-[0_18px_40px_-16px_rgba(73,58,50,0.22)] transition-all duration-300 flex flex-col border border-[#282522]/6"
    >
      {/* Image Frame */}
      <div
        onClick={() => onViewDetails(property.id)}
        className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-[#F1EEE6] cursor-pointer"
      >
        <ResilientImage
          src={property.images[0]}
          alt={`${property.name} in ${property.locality}, ${property.city}`}
          fallbackTitle={property.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#282522]/40 to-transparent pointer-events-none" />

        {/* Status label & Wishlist button */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span
            className={`px-3 py-1 rounded-lg text-xs font-medium tracking-tight ${
              isAvailable
                ? 'bg-[#FAF9F5]/95 text-[#282522]'
                : 'bg-[#282522]/85 text-white'
            }`}
          >
            {property.status}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(property.id);
            }}
            aria-label={
              isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
            }
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
              isWishlisted
                ? 'bg-[#493A32] text-white scale-105'
                : 'bg-[#FAF9F5]/95 text-[#282522] hover:bg-white hover:scale-105'
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-transform ${
                isWishlisted ? 'fill-current' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="pt-4 px-1.5 pb-1.5 flex-1 flex flex-col">
        <div className="flex items-center gap-1.5 text-xs text-[#6A635B]">
          <span>{property.propertyType}</span>
          <span aria-hidden="true">·</span>
          <span>{property.furnishing}</span>
        </div>

        <h3
          onClick={() => onViewDetails(property.id)}
          className="mt-1.5 font-display text-[17px] font-semibold text-[#282522] group-hover:text-[#493A32] transition-colors leading-snug cursor-pointer line-clamp-1"
        >
          {property.name}
        </h3>

        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#6A635B]">
          <MapPin className="w-3.5 h-3.5 text-[#493A32]/70 shrink-0" />
          <span className="truncate">
            {property.locality}, {property.city}
          </span>
        </p>

        {/* Key Specs Row */}
        <div className="mt-4 pt-3.5 border-t border-[#282522]/8 grid grid-cols-3 gap-2 text-xs text-[#282522]/85">
          <div className="flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5 text-[#6A635B] shrink-0" />
            <span className="tabular-nums truncate">
              {property.bhk > 0 ? `${property.bhk} BHK` : 'Open Floor'}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-3.5 h-3.5 text-[#6A635B] shrink-0" />
            <span className="tabular-nums truncate">
              {property.bathrooms} Bath{property.bathrooms > 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-[#6A635B] shrink-0" />
            <span className="tabular-nums truncate">
              {property.areaSqFt.toLocaleString('en-IN')} sq.ft
            </span>
          </div>
        </div>

        {/* Furnishing & Parking sub-row */}
        <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-[#6A635B]">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Car className="w-3.5 h-3.5 shrink-0 text-[#493A32]/70" />
            <span className="truncate">{property.parking}</span>
          </span>
          <span className="inline-flex items-center gap-1 shrink-0">
            <Sofa className="w-3.5 h-3.5 text-[#493A32]/70" />
            <span>{property.tenantPreference === 'Family Only' ? 'Family' : 'All'}</span>
          </span>
        </div>

        {/* Availability & Action */}
        <div className="mt-5 pt-3.5 border-t border-[#282522]/8 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] text-[#6A635B]">Availability</p>
            <p className="font-display text-sm font-semibold text-[#282522] truncate">
              {property.availableFrom}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(property.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F1EEE6] group-hover:bg-[#493A32] text-[#282522] group-hover:text-white text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
