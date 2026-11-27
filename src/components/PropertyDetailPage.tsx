import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpDown,
  Bath,
  BedDouble,
  Bike,
  Calendar,
  Camera,
  Car,
  Check,
  CheckCircle2,
  Compass,
  DoorClosed,
  Droplets,
  Flame,
  Heart,
  Hospital,
  Instagram,
  Lock,
  MapPin,
  Maximize2,
  MessageCircle,
  PawPrint,
  Phone,
  Share2,
  ShieldCheck,
  Smile,
  Sofa,
  Sun,
  Trees,
  Users,
  UtensilsCrossed,
  Wifi,
  X,
  Zap,
} from 'lucide-react';
import { HOUSE_AMENITIES } from '../data/properties';
import { Property } from '../types/property';
import { getInstagramEmbedUrl } from '../utils/formatters';
import { ResilientImage } from './ResilientImage';

const FACILITY_ICONS: Record<string, typeof Droplets> = {
  Droplets,
  Car,
  Bike,
  Zap,
  ArrowUpDown,
  ShieldCheck,
  Camera,
  UtensilsCrossed,
  DoorClosed,
  Bath,
  Sun,
  Trees,
  Wifi,
  Flame,
  Lock,
  PawPrint,
  Smile,
  Hospital,
};

interface PropertyDetailPageProps {
  property: Property;
  isWishlisted: boolean;
  onBack: () => void;
  onToggleWishlist: (id: string) => void;
}

const VISIT_SLOTS = [
  '10:00 AM – 11:30 AM',
  '12:00 PM – 1:30 PM',
  '4:00 PM – 5:30 PM',
  '5:30 PM – 7:00 PM',
];

export function PropertyDetailPage({
  property,
  isWishlisted,
  onBack,
  onToggleWishlist,
}: PropertyDetailPageProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Interactive Inquiry & Visit Scheduling State
  const [activeActionTab, setActiveActionTab] = useState<'visit' | 'contact'>('visit');
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitDate, setVisitDate] = useState('2026-12-01');
  const [visitSlot, setVisitSlot] = useState(VISIT_SLOTS[0]);
  const [enquiryNotes, setEnquiryNotes] = useState('');
  const [submissionConfirmation, setSubmissionConfirmation] = useState<string | null>(null);

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2200);
  };

  const handleActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim() || !visitorPhone.trim()) return;
    if (activeActionTab === 'visit') {
      setSubmissionConfirmation(
        `Your house visit for ${property.name} is requested for ${visitDate} (${visitSlot}). ${property.ownerName} or our Nivasam coordinator will confirm via ${visitorPhone}.`,
      );
    } else {
      setSubmissionConfirmation(
        `Your message has been sent to homeowner ${property.ownerName}. Expect a direct callback at ${visitorPhone} shortly.`,
      );
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Nivasam, I am interested in "${property.name}" in ${property.locality}, ${property.city}. Could you please share availability and visit timings?`,
  );
  const whatsappHref = `https://wa.me/919842250108?text=${whatsappText}`;
  const igEmbed = property.instagramReelUrl
    ? getInstagramEmbedUrl(property.instagramReelUrl)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="py-8 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Quick Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#493A32] hover:text-[#282522] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Explore Houses</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#282522]/10 hover:bg-[#F1EEE6] text-xs font-medium text-[#282522] transition-colors cursor-pointer"
            >
              {copiedShare ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#493A32]" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(property.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isWishlisted
                  ? 'bg-[#493A32] text-white'
                  : 'bg-white border border-[#282522]/10 hover:bg-[#F1EEE6] text-[#282522]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
              <span>{isWishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}</span>
            </button>
          </div>
        </div>

        {/* Title Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A635B] mb-2">
              <span className="font-medium text-[#493A32]">{property.status}</span>
              <span aria-hidden="true">·</span>
              <span>{property.propertyType}</span>
              <span aria-hidden="true">·</span>
              <span>{property.furnishing}</span>
              <span aria-hidden="true">·</span>
              <span>Available: {property.availableFrom}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#282522]">
              {property.name}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-[#6A635B]">
              <MapPin className="w-4 h-4 text-[#493A32]" />
              <span>
                {property.locality}, {property.city}, Tamil Nadu
              </span>
            </p>
          </div>

          <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#282522]/8 flex items-center gap-6 self-start lg:self-auto">
            <div>
              <p className="text-[11px] text-[#6A635B]">Configuration</p>
              <p className="font-display text-lg font-semibold text-[#282522] tabular-nums">
                {property.bhk > 0 ? `${property.bhk} BHK` : property.propertyType}
              </p>
            </div>
            <div className="w-px h-9 bg-[#282522]/10" />
            <div>
              <p className="text-[11px] text-[#6A635B]">Availability</p>
              <p className="font-display text-base font-semibold text-[#493A32]">
                {property.availableFrom}
              </p>
            </div>
          </div>
        </div>

        {/* Main Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 8 Columns: Gallery, Specs, Description, Amenities, 3D Tour, Instagram, Map */}
          <div className="lg:col-span-8 space-y-8">
            {/* Property Image Gallery */}
            <div className="space-y-3">
              <div
                onClick={() => setLightboxOpen(true)}
                className="relative aspect-[16/10] rounded-[24px] overflow-hidden bg-[#F1EEE6] cursor-zoom-in border border-[#282522]/6"
              >
                <ResilientImage
                  src={property.images[selectedImageIdx] || property.images[0]}
                  alt={`${property.name} view ${selectedImageIdx + 1}`}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-[#282522]/80 text-white text-xs font-medium tabular-nums">
                  {selectedImageIdx + 1} / {property.images.length} · Click to zoom
                </span>
              </div>

              <div className="grid grid-cols-4 gap-3">
                {property.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`relative aspect-[4/3] rounded-xl overflow-hidden transition-all cursor-pointer border-2 ${
                      selectedImageIdx === idx
                        ? 'border-[#493A32]'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={img}
                      alt={`${property.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Key Specifications Grid */}
            <div className="bg-white rounded-[24px] p-6 border border-[#282522]/8">
              <h2 className="font-display text-lg font-semibold text-[#282522] mb-5">
                Property Overview
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                <div className="flex items-start gap-3">
                  <BedDouble className="w-4 h-4 text-[#493A32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6A635B]">Configuration</p>
                    <p className="text-sm font-semibold text-[#282522] tabular-nums">
                      {property.bhk > 0 ? `${property.bhk} BHK` : 'Commercial'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Bath className="w-4 h-4 text-[#493A32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6A635B]">Bathrooms</p>
                    <p className="text-sm font-semibold text-[#282522] tabular-nums">
                      {property.bathrooms} Attached / Common
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Maximize2 className="w-4 h-4 text-[#493A32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6A635B]">Built-up Area</p>
                    <p className="text-sm font-semibold text-[#282522] tabular-nums">
                      {property.areaSqFt.toLocaleString('en-IN')} sq.ft
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sofa className="w-4 h-4 text-[#493A32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6A635B]">Furnishing</p>
                    <p className="text-sm font-semibold text-[#282522]">
                      {property.furnishing}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Car className="w-4 h-4 text-[#493A32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6A635B]">Parking</p>
                    <p className="text-sm font-semibold text-[#282522]">
                      {property.parking}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Droplets className="w-4 h-4 text-[#493A32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6A635B]">Water Supply</p>
                    <p className="text-sm font-semibold text-[#282522]">
                      {property.waterSupply}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Compass className="w-4 h-4 text-[#493A32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6A635B]">Facing &amp; Floor</p>
                    <p className="text-sm font-semibold text-[#282522]">
                      {property.facing} · {property.floorInfo}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-[#493A32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6A635B]">Preferred Tenants</p>
                    <p className="text-sm font-semibold text-[#282522]">
                      {property.tenantPreference}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* House Description */}
            <div className="bg-white rounded-[24px] p-6 border border-[#282522]/8">
              <h2 className="font-display text-lg font-semibold text-[#282522] mb-3">
                About This Home
              </h2>
              <p className="text-[15px] text-[#6A635B] leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* House Facilities Available in This Property */}
            <div className="bg-white rounded-[24px] p-6 border border-[#282522]/8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#282522]">
                    Facilities Available in This House
                  </h2>
                  <p className="text-xs text-[#6A635B] mt-0.5">
                    Verified amenities included specifically with {property.name}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#493A32] tabular-nums">
                  {property.amenities.length} Included
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities.map((amenityLabel) => {
                  const meta = HOUSE_AMENITIES.find(
                    (item) => item.label === amenityLabel,
                  );
                  const Icon =
                    (meta && FACILITY_ICONS[meta.iconName]) || Check;

                  return (
                    <div
                      key={amenityLabel}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF9F5] border border-[#282522]/6"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white text-[#493A32] flex items-center justify-center shrink-0 border border-[#282522]/6">
                        <Icon className="w-4 h-4" strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-[13px] font-semibold text-[#282522] leading-snug">
                          {amenityLabel}
                        </p>
                        {meta?.detail && (
                          <p className="text-[11px] text-[#6A635B] mt-0.5 leading-snug">
                            {meta.detail}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Instagram Video Walkthrough (if linked) */}
            {igEmbed && (
              <div className="bg-white rounded-[24px] p-6 border border-[#282522]/8">
                <div className="flex items-center gap-2 mb-4">
                  <Instagram className="w-4 h-4 text-[#493A32]" />
                  <h2 className="font-display text-lg font-semibold text-[#282522]">
                    Instagram Property Walkthrough
                  </h2>
                </div>
                <div className="aspect-[9/12] max-w-sm rounded-2xl overflow-hidden border border-[#282522]/10 bg-black">
                  <iframe
                    src={igEmbed}
                    title={`${property.name} Instagram Reel`}
                    className="w-full h-full border-0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Google Maps Location */}
            <div className="bg-white rounded-[24px] p-6 border border-[#282522]/8">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h2 className="font-display text-lg font-semibold text-[#282522]">
                    Neighborhood &amp; Location
                  </h2>
                  <p className="text-xs text-[#6A635B] mt-0.5">
                    {property.mapQuery}
                  </p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#493A32] hover:underline whitespace-nowrap"
                >
                  Open in Google Maps
                </a>
              </div>
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#F1EEE6] border border-[#282522]/8">
                <iframe
                  title={`Map showing ${property.mapQuery}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(property.mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Sticky Contact Owner / Schedule Visit / WhatsApp Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white rounded-[24px] p-6 border border-[#282522]/8 shadow-[0_14px_38px_-18px_rgba(73,58,50,0.18)]">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#282522]/8">
                <div>
                  <p className="text-xs text-[#6A635B]">Verified Owner</p>
                  <p className="font-display text-base font-semibold text-[#282522]">
                    {property.ownerName}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#6A635B]">Availability</p>
                  <p className="text-xs font-semibold text-[#493A32] mt-0.5">
                    {property.availableFrom}
                  </p>
                </div>
              </div>

              {/* Action Tabs: Schedule Visit vs Contact Owner */}
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F1EEE6] rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveActionTab('visit');
                    setSubmissionConfirmation(null);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeActionTab === 'visit'
                      ? 'bg-[#493A32] text-white'
                      : 'text-[#282522]/75 hover:text-[#282522]'
                  }`}
                >
                  Schedule a Visit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveActionTab('contact');
                    setSubmissionConfirmation(null);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeActionTab === 'contact'
                      ? 'bg-[#493A32] text-white'
                      : 'text-[#282522]/75 hover:text-[#282522]'
                  }`}
                >
                  Contact Owner
                </button>
              </div>

              {submissionConfirmation ? (
                <div className="py-5 text-center space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#F1EEE6] text-[#493A32] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <p className="font-display text-base font-semibold text-[#282522]">
                    Request Confirmed
                  </p>
                  <p className="text-xs text-[#6A635B] leading-relaxed">
                    {submissionConfirmation}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmissionConfirmation(null)}
                    className="mt-2 px-4 py-2 rounded-full bg-[#F1EEE6] text-xs font-medium text-[#282522] hover:bg-[#D8C7AE]/60 cursor-pointer"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleActionSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-[#6A635B] mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="e.g. Karthik Velan"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#6A635B] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                      placeholder="+91 98422 00000"
                      className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                    />
                  </div>

                  {activeActionTab === 'visit' ? (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-[#6A635B] mb-1">
                          Preferred Visit Date
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-[#6A635B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="date"
                            value={visitDate}
                            onChange={(e) => setVisitDate(e.target.value)}
                            className="w-full h-11 pl-10 pr-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#6A635B] mb-1">
                          Preferred Time Slot
                        </label>
                        <select
                          value={visitSlot}
                          onChange={(e) => setVisitSlot(e.target.value)}
                          className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522]"
                        >
                          {VISIT_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </>
                  ) : (
                    <div>
                      <label className="block text-xs font-medium text-[#6A635B] mb-1">
                        Message to Owner
                      </label>
                      <textarea
                        rows={3}
                        value={enquiryNotes}
                        onChange={(e) => setEnquiryNotes(e.target.value)}
                        placeholder="Share family size, move-in month, or any questions..."
                        className="w-full p-3 rounded-xl bg-[#FAF9F5] border border-[#282522]/10 text-sm text-[#282522] resize-none"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full h-12 rounded-full bg-[#493A32] hover:bg-[#362A24] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    {activeActionTab === 'visit'
                      ? 'Schedule a House Visit'
                      : 'Contact Owner'}
                  </button>
                </form>
              )}

              {/* Direct WhatsApp & Phone Buttons */}
              <div className="mt-4 pt-4 border-t border-[#282522]/8 space-y-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 rounded-full bg-[#F1EEE6] hover:bg-[#D8C7AE]/60 text-[#282522] text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#493A32]" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <a
                  href={`tel:${property.ownerPhone.replace(/\s+/g, '')}`}
                  className="w-full h-10 rounded-full border border-[#282522]/12 hover:bg-[#FAF9F5] text-[#282522] text-xs font-medium flex items-center justify-center gap-2 transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#493A32]" />
                  <span>Call {property.ownerPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-[#282522]/90 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              aria-label="Close gallery"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full space-y-4"
            >
              <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-black">
                <ResilientImage
                  src={property.images[selectedImageIdx] || property.images[0]}
                  alt={property.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex justify-center gap-2">
                {property.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImageIdx(i)}
                    className={`w-16 h-12 rounded-lg overflow-hidden border-2 cursor-pointer ${
                      i === selectedImageIdx
                        ? 'border-[#D8C7AE]'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
