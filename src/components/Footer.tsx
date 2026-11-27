import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Facebook, Instagram, MessageCircle, X } from 'lucide-react';
import { CategorySlug } from '../types/property';

interface FooterProps {
  onNavigatePage: (
    view: 'home' | 'explore-houses' | 'categories' | 'about' | 'contact',
  ) => void;
  onNavigateHomeSection: (sectionId?: string) => void;
  onSelectCategory: (slug: CategorySlug) => void;
  onOpenListProperty: () => void;
}

const FOOTER_CATEGORIES: { slug: CategorySlug; label: string }[] = [
  { slug: 'independent-houses', label: 'Independent Houses' },
  { slug: 'apartments', label: 'Family Apartments' },
  { slug: 'villas', label: 'Independent Villas' },
  { slug: '2-bhk', label: '2 BHK Homes' },
  { slug: '3-bhk', label: '3 BHK Homes' },
  { slug: 'pg-shared', label: 'PG / Shared Rooms' },
];

export function Footer({
  onNavigatePage,
  onNavigateHomeSection,
  onSelectCategory,
  onOpenListProperty,
}: FooterProps) {
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-[#282522] text-[#FAF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & About */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigateHomeSection('hero')}
              className="flex items-center gap-2.5 text-white cursor-pointer"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#D8C7AE]"
                aria-hidden="true"
              >
                <path
                  d="M4 13.5L14 5L24 13.5V23.5H17.5V16.5H10.5V23.5H4V13.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M2 14.5L14 4L26 14.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-xl font-semibold tracking-tight">
                Nivasam
              </span>
            </button>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              A refined Indian residential rental platform curating verified
              independent houses, apartments, and villas across Namakkal, Salem,
              Erode, Coimbatore, Tiruchengode, Trichy, and Chennai.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://wa.me/919842250108"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D8C7AE] hover:text-[#282522] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D8C7AE] hover:text-[#282522] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D8C7AE] hover:text-[#282522] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Explore Houses
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('explore-houses')}
                  className="hover:text-[#D8C7AE] transition-colors cursor-pointer"
                >
                  Explore Houses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('categories')}
                  className="hover:text-[#D8C7AE] transition-colors cursor-pointer"
                >
                  All Categories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('about')}
                  className="hover:text-[#D8C7AE] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('contact')}
                  className="hover:text-[#D8C7AE] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHomeSection('instagram-reels')}
                  className="hover:text-[#D8C7AE] transition-colors cursor-pointer"
                >
                  Video Walkthroughs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenListProperty}
                  className="hover:text-[#D8C7AE] transition-colors cursor-pointer"
                >
                  List Your Property
                </button>
              </li>
            </ul>
          </div>

          {/* Property Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Property Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {FOOTER_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.slug)}
                    className="hover:text-[#D8C7AE] transition-colors cursor-pointer"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Contact Details
            </h3>
            <div className="space-y-2.5 text-sm text-white/70">
              <p>42 Paramathi Road, Namakkal, Tamil Nadu 637001</p>
              <p className="tabular-nums">Phone: +91 98422 50108</p>
              <p>Email: hello@nivasamhomes.in</p>
              <p className="text-xs text-white/55 pt-1">
                Mon – Sun · 9:00 AM – 7:30 PM IST
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Nivasam Homes. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy & Terms Modal */}
      <AnimatePresence>
        {legalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalDoc(null)}
            className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF9F5] text-[#282522] rounded-[24px] max-w-lg w-full p-6 sm:p-7 shadow-2xl max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#282522]/10">
                <h3 className="font-display text-lg font-semibold">
                  {legalDoc === 'privacy'
                    ? 'Privacy Policy'
                    : 'Terms and Conditions'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalDoc(null)}
                  className="w-8 h-8 rounded-full hover:bg-[#F1EEE6] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm text-[#6A635B] leading-relaxed">
                {legalDoc === 'privacy' ? (
                  <>
                    <p>
                      Nivasam respects the privacy of tenants and homeowners.
                      Contact numbers and enquiry details submitted through
                      property visit requests or listing forms are used solely
                      to coordinate property tours and rental agreements.
                    </p>
                    <p>
                      Saved wishlist homes and owner submissions made in this
                      browser are stored locally for your convenience and are
                      never sold to third-party telemarketers.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      All property specifications, amenities, and availability
                      dates are verified with property owners at the time of
                      listing. Final lease terms are governed by a signed rental
                      agreement between the homeowner and tenant under
                      applicable Indian tenancy laws.
                    </p>
                    <p>
                      Property owners submitting homes agree to provide accurate
                      photographs, clear utility terms, and timely updates once
                      a home is rented.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
