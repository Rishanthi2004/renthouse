export type PropertyType =
  | 'Independent House'
  | 'Apartment'
  | 'Villa'
  | 'PG / Shared Room'
  | 'Commercial Space';

export type FurnishingStatus =
  | 'Fully Furnished'
  | 'Semi-Furnished'
  | 'Unfurnished';

export type TenantPreference = 'Family Only' | 'Bachelors Allowed' | 'Family & Bachelors';

export type AvailabilityStatus = 'Available' | 'Rented';

export type SortOption = 'latest' | 'area-desc' | 'bhk-desc';

export type CategorySlug =
  | 'all'
  | 'independent-houses'
  | 'apartments'
  | 'villas'
  | '1-bhk'
  | '2-bhk'
  | '3-bhk'
  | 'furnished'
  | 'unfurnished'
  | 'pg-shared'
  | 'commercial';

export interface Property {
  id: string;
  slug: string;
  name: string;
  city: string;
  locality: string;
  propertyType: PropertyType;
  bhk: number; // 0 for commercial / studio / shared room
  bathrooms: number;
  areaSqFt: number;
  monthlyRent: number;
  securityDeposit: number;
  furnishing: FurnishingStatus;
  status: AvailabilityStatus;
  availableImmediately: boolean;
  availableFrom: string;
  parking: string;
  hasParking: boolean;
  hasBalcony: boolean;
  hasLift: boolean;
  waterSupply: '24/7 Borewell & Corp' | '24/7 Municipal' | '24/7 Borewell';
  petFriendly: boolean;
  tenantPreference: TenantPreference;
  facing: string;
  floorInfo: string;
  ownerName: string;
  ownerPhone: string;
  description: string;
  images: string[];
  amenities: string[];
  instagramReelUrl?: string;
  tour3dUrl?: string;
  has3dTour: boolean;
  mapQuery: string;
  listedDate: string; // ISO date string for sorting by latest
}

export interface PropertyFilters {
  category: CategorySlug;
  city: string;
  locality: string;
  propertyType: string;
  bhk: string; // '' | '1' | '2' | '3' | '4+'
  minRent: string;
  maxRent: string;
  furnishing: string;
  bathrooms: string;
  parkingOnly: boolean;
  balconyOnly: boolean;
  liftOnly: boolean;
  waterSupply: string;
  petFriendlyOnly: boolean;
  availableImmediatelyOnly: boolean;
  tenantPreference: string;
  amenityFilter: string;
  searchQuery: string;
}

export interface CategoryItem {
  slug: CategorySlug;
  label: string;
  iconName:
    | 'Home'
    | 'Building2'
    | 'Castle'
    | 'DoorOpen'
    | 'BedDouble'
    | 'LayoutGrid'
    | 'Sofa'
    | 'Box'
    | 'Users'
    | 'Store';
}

export interface AmenityItem {
  id: string;
  label: string;
  detail: string;
  iconName: string;
}

export interface InstagramReelSlot {
  id: string;
  propertyId: string;
  propertyName: string;
  location: string;
  monthlyRent: number;
  thumbnail: string;
  reelUrl: string;
  duration: string;
  highlights: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  rentedHome: string;
  rating: number;
  quote: string;
  moveInDate: string;
}

export type ActivePage =
  | { view: 'home' }
  | { view: 'explore-houses' }
  | { view: 'categories' }
  | { view: 'about' }
  | { view: 'contact' }
  | { view: 'property'; propertyId: string }
  | { view: 'list-property' };
