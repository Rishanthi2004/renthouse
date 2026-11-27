import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Menu, Search, X } from 'lucide-react';
import { ActivePage } from '../types/property';

interface NavbarProps {
  activePage: ActivePage;
  wishlistCount: number;
  onNavigatePage: (
    view: 'home' | 'explore-houses' | 'categories' | 'about' | 'contact',
  ) => void;
  onOpenListProperty: () => void;
  onOpenWishlist: () => void;
  onQuickSearch: (query: string) => void;
}

const NAV_ITEMS: {
  label: string;
  view: 'home' | 'explore-houses' | 'categories' | 'about' | 'contact';
}[] = [
  { label: 'Home', view: 'home' },
  { label: 'Explore Houses', view: 'explore-houses' },
  { label: 'Categories', view: 'categories' },
  { label: 'About Us', view: 'about' },
  { label: 'Contact', view: 'contact' },
];

export function Navbar({
  activePage,
  wishlistCount,
  onNavigatePage,
  onOpenListProperty,
  onOpenWishlist,
  onQuickSearch,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const handleNavClick = (
    view: 'home' | 'explore-houses' | 'categories' | 'about' | 'contact',
  ) => {
    setMobileMenuOpen(false);
    onNavigatePage(view);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch(searchText);
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#282522]/8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[68px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-[#282522] hover:text-[#493A32] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Nivasam Home"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[#493A32] shrink-0"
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

          {/* Center Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage.view === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleNavClick(item.view)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer group ${
                    isActive
                      ? 'text-[#493A32]'
                      : 'text-[#282522]/80 hover:text-[#493A32]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#493A32] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#282522]/80 hover:text-[#493A32] hover:bg-[#F1EEE6] transition-colors cursor-pointer"
              aria-label="Search Rental Homes"
              title="Search houses"
            >
              {searchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" />}
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#282522]/80 hover:text-[#493A32] hover:bg-[#F1EEE6] transition-colors cursor-pointer"
              aria-label={`Saved Wishlist (${wishlistCount})`}
              title="Saved Homes"
            >
              <Heart
                className={`w-[18px] h-[18px] transition-colors ${
                  wishlistCount > 0 ? 'fill-[#493A32] text-[#493A32]' : ''
                }`}
              />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#493A32] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenListProperty}
              className={`hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                activePage.view === 'list-property'
                  ? 'bg-[#282522] text-white'
                  : 'bg-[#493A32] text-white hover:bg-[#362A24] shadow-sm hover:shadow'
              }`}
            >
              List Your Property
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#282522] hover:bg-[#F1EEE6] transition-colors cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Search Bar Dropdown */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#282522]/8 bg-white"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto px-4 sm:px-6 py-3.5 flex items-center gap-3"
            >
              <Search className="w-4 h-4 text-[#6A635B] shrink-0" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search by city, locality, or home name (e.g. Namakkal, 2 BHK, Fairlands, Villa)..."
                className="flex-1 bg-transparent text-sm text-[#282522] placeholder:text-[#6A635B] focus:outline-none py-1.5"
                autoFocus
              />
              {searchText && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchText('');
                    onQuickSearch('');
                  }}
                  className="text-xs text-[#6A635B] hover:text-[#282522] px-2 py-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium bg-[#493A32] text-white rounded-full hover:bg-[#362A24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Find Homes
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#282522]/8 bg-[#FAF9F5]"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage.view === item.view;
                return (
                  <button
                    key={item.view}
                    type="button"
                    onClick={() => handleNavClick(item.view)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl text-[15px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#493A32] text-white'
                        : 'text-[#282522] hover:bg-[#F1EEE6]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-3 mt-2 border-t border-[#282522]/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenListProperty();
                  }}
                  className="w-full py-3 px-4 rounded-full bg-[#493A32] text-white text-sm font-medium hover:bg-[#362A24] transition-colors cursor-pointer"
                >
                  List Your Property
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
