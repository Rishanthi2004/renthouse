import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ImagePlus,
  Trash2,
} from 'lucide-react';
import { CITY_LOCALITIES, HOUSE_AMENITIES, IMAGES } from '../data/properties';
import { FurnishingStatus, Property, PropertyType } from '../types/property';

interface ListPropertyPageProps {
  onBack: () => void;
  onAddProperty: (property: Property) => void;
  onViewProperty: (propertyId: string) => void;
}

const PROPERTY_TYPES: PropertyType[] = [
  'Independent House',
  'Apartment',
  'Villa',
  'PG / Shared Room',
  'Commercial Space',
];

export function ListPropertyPage({
  onBack,
  onAddProperty,
  onViewProperty,
}: ListPropertyPageProps) {
  const [ownerName, setOwnerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [propertyName, setPropertyName] = useState('');
  const [city, setCity] = useState('Namakkal');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] =
    useState<PropertyType>('Independent House');
  const [bhk, setBhk] = useState('2');
  const [bathrooms, setBathrooms] = useState('2');
  const [areaSqFt, setAreaSqFt] = useState('1200');
  const [furnishing, setFurnishing] =
    useState<FurnishingStatus>('Semi-Furnished');
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([
    '24/7 Water Supply',
    'Covered Parking',
    'Attached Bathroom',
  ]);
  const [description, setDescription] = useState('');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [instagramUrl, setInstagramUrl] = useState('');
  const [submittedPropertyId, setSubmittedPropertyId] = useState<string | null>(
    null,
  );

  const toggleFacility = (label: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.slice(0, 6).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setUploadedImages((prev) => [...prev.slice(0, 5), reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `prop-owner-${Date.now()}`;
    const bhkNum = propertyType === 'Commercial Space' ? 0 : Number(bhk) || 2;

    const fallbackGallery = [
      IMAGES.namakkalHouse,
      IMAGES.livingInterior,
      IMAGES.kitchenInterior,
      IMAGES.bedroomInterior,
    ];

    const newProperty: Property = {
      id,
      slug: `${propertyName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${id}`,
      name: propertyName.trim(),
      city,
      locality: location.trim() || 'Main Road',
      propertyType,
      bhk: bhkNum,
      bathrooms: Number(bathrooms) || 2,
      areaSqFt: Number(areaSqFt) || 1150,
      monthlyRent: 0,
      securityDeposit: 0,
      furnishing,
      status: 'Available',
      availableImmediately: true,
      availableFrom: 'Immediate Move-in',
      parking: selectedFacilities.includes('Covered Parking')
        ? 'Covered Car & Bike'
        : 'Two-Wheeler Parking',
      hasParking:
        selectedFacilities.includes('Covered Parking') ||
        selectedFacilities.includes('Two-Wheeler Parking'),
      hasBalcony: selectedFacilities.includes('Balcony'),
      hasLift: selectedFacilities.includes('Lift Facility'),
      waterSupply: '24/7 Borewell & Corp',
      petFriendly: selectedFacilities.includes('Pet Friendly'),
      tenantPreference: 'Family & Bachelors',
      facing: 'East Facing',
      floorInfo: propertyType === 'Apartment' ? 'Middle Floor' : 'Independent',
      ownerName: ownerName.trim(),
      ownerPhone: mobileNumber.trim(),
      description:
        description.trim() ||
        `Well-maintained ${bhkNum > 0 ? `${bhkNum} BHK ` : ''}${propertyType.toLowerCase()} in ${location || city}, listed directly by the homeowner.`,
      images:
        uploadedImages.length > 0
          ? [...uploadedImages, IMAGES.livingInterior]
          : fallbackGallery,
      amenities: selectedFacilities,
      instagramReelUrl: instagramUrl.trim() || undefined,
      has3dTour: false,
      mapQuery: `${location || city}, ${city}, Tamil Nadu`,
      listedDate: new Date().toISOString().slice(0, 10),
    };

    onAddProperty(newProperty);
    setSubmittedPropertyId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="py-10 sm:py-14"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#493A32] hover:text-[#282522] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#282522]">
            Have a House to Rent? List It With Us.
          </h1>
          <p className="mt-3 text-[15px] text-[#6A635B] max-w-2xl leading-relaxed">
            Reach verified families and working professionals across Tamil Nadu.
            Submit your property details below and your home will appear live in
            our Available Houses catalog immediately.
          </p>
        </div>

        {submittedPropertyId ? (
          <div className="bg-white rounded-[28px] p-8 sm:p-12 text-center border border-[#282522]/8 shadow-[0_14px_38px_-18px_rgba(73,58,50,0.16)]">
            <div className="w-14 h-14 rounded-2xl bg-[#F1EEE6] text-[#493A32] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#282522]">
              Your Property Is Now Live
            </h2>
            <p className="mt-2 text-sm text-[#6A635B] max-w-md mx-auto leading-relaxed">
              Thank you, {ownerName}. &ldquo;{propertyName}&rdquo; in {city} has
              been added to Nivasam&apos;s available homes.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onViewProperty(submittedPropertyId)}
                className="px-6 py-3 rounded-full bg-[#493A32] hover:bg-[#362A24] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                View Published Listing
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 rounded-full bg-[#F1EEE6] hover:bg-[#D8C7AE]/60 text-[#282522] text-sm font-medium transition-colors cursor-pointer"
              >
                Explore All Houses
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-[28px] p-6 sm:p-9 border border-[#282522]/8 shadow-[0_14px_38px_-18px_rgba(73,58,50,0.14)] space-y-8"
          >
            {/* Section 1: Owner Details */}
            <div>
              <h2 className="font-display text-lg font-semibold text-[#282522] pb-3 border-b border-[#282522]/8 mb-5">
                01. Owner Contact Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Owner Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="e.g. Muruganandam S."
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="+91 98422 00000"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Property Details */}
            <div>
              <h2 className="font-display text-lg font-semibold text-[#282522] pb-3 border-b border-[#282522]/8 mb-5">
                02. Property Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Property Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={propertyName}
                    onChange={(e) => setPropertyName(e.target.value)}
                    placeholder="e.g. East-Facing 2 BHK Independent House"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    City *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm"
                  >
                    {Object.keys(CITY_LOCALITIES).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Location / Locality *
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Paramathi Road / Fairlands"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Property Type *
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) =>
                      setPropertyType(e.target.value as PropertyType)
                    }
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm"
                  >
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    BHK *
                  </label>
                  <select
                    value={bhk}
                    onChange={(e) => setBhk(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm"
                  >
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4+ BHK</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                    Furnishing Status
                  </label>
                  <select
                    value={furnishing}
                    onChange={(e) =>
                      setFurnishing(e.target.value as FurnishingStatus)
                    }
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm"
                  >
                    <option value="Fully Furnished">Fully Furnished</option>
                    <option value="Semi-Furnished">Semi-Furnished</option>
                    <option value="Unfurnished">Unfurnished</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                      Bathrooms
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={6}
                      value={bathrooms}
                      onChange={(e) => setBathrooms(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                      Area (sq.ft)
                    </label>
                    <input
                      type="number"
                      min={200}
                      value={areaSqFt}
                      onChange={(e) => setAreaSqFt(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm tabular-nums"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Facilities */}
            <div>
              <h2 className="font-display text-lg font-semibold text-[#282522] pb-3 border-b border-[#282522]/8 mb-4">
                03. Available Facilities
              </h2>
              <div className="flex flex-wrap gap-2">
                {HOUSE_AMENITIES.map((item) => {
                  const active = selectedFacilities.includes(item.label);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleFacility(item.label)}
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

            {/* Section 4: Description, Images & Optional Media URLs */}
            <div className="space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#282522] pb-3 border-b border-[#282522]/8">
                04. Description, House Photos &amp; Video Link
              </h2>

              <div>
                <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                  Property Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe ventilation, water supply, nearby schools/hospitals, family preference, and street surroundings..."
                  className="w-full p-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm resize-none"
                />
              </div>

              {/* Upload House Images */}
              <div>
                <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                  Upload House Images
                </label>
                <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D8C7AE] bg-[#FAF9F5] hover:bg-[#F1EEE6]/70 px-6 py-7 cursor-pointer transition-colors">
                  <ImagePlus className="w-6 h-6 text-[#493A32] mb-2" />
                  <span className="text-sm font-medium text-[#282522]">
                    Click to upload house photographs
                  </span>
                  <span className="text-xs text-[#6A635B] mt-1">
                    JPG, PNG, or WEBP · Up to 6 images
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>

                {uploadedImages.length > 0 && (
                  <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                    {uploadedImages.map((src, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#282522]/10 group"
                      >
                        <img
                          src={src}
                          alt={`Uploaded house photo ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setUploadedImages((prev) =>
                              prev.filter((_, i) => i !== idx),
                            )
                          }
                          aria-label="Remove uploaded image"
                          className="absolute top-1 right-1 w-6 h-6 rounded-full bg-[#282522]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6A635B] mb-1.5">
                  Instagram Video URL (optional)
                </label>
                <input
                  type="url"
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  placeholder="https://www.instagram.com/reel/..."
                  className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#282522]/8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#6A635B]">
                Listing is published immediately with zero upfront charges.
              </p>
              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-[#493A32] hover:bg-[#362A24] text-white text-sm font-medium transition-colors shadow-sm cursor-pointer"
              >
                Submit Property
              </button>
            </div>
          </form>
        )}
      </div>
    </motion.div>
  );
}
