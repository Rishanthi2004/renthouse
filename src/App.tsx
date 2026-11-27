import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  INITIAL_FILTERS,
  INITIAL_INSTAGRAM_REELS,
  INITIAL_PROPERTIES,
  matchesCategory,
} from './data/properties';
import {
  ActivePage,
  CategorySlug,
  InstagramReelSlot,
  Property,
  PropertyFilters,
  SortOption,
} from './types/property';
import { CategorySection } from './components/CategorySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSearchCriteria, HeroSection } from './components/HeroSection';
import { InstagramShowcaseSection } from './components/InstagramShowcaseSection';
import { ListPropertyPage } from './components/ListPropertyPage';
import { Navbar } from './components/Navbar';
import { PageHeaderBanner } from './components/PageHeaderBanner';
import { PropertyDetailPage } from './components/PropertyDetailPage';
import { PropertyListingsSection } from './components/PropertyListingsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { WishlistDrawer } from './components/WishlistDrawer';

const STORAGE_KEYS = {
  wishlist: 'nivasam_wishlist_v1',
  customProps: 'nivasam_owner_properties_v1',
  reels: 'nivasam_instagram_reels_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function parseLocationToPage(): ActivePage {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash.replace(/^#/, '').replace(/\/+$/, '');
  const target = hash && hash.startsWith('/') ? hash : path;

  if (target.startsWith('/property/')) {
    return { view: 'property', propertyId: target.replace('/property/', '') };
  }
  if (target === '/explore-houses' || target === '/explore-house') {
    return { view: 'explore-houses' };
  }
  if (target === '/categories') {
    return { view: 'categories' };
  }
  if (target === '/about' || target === '/about-us') {
    return { view: 'about' };
  }
  if (target === '/contact' || target === '/contact-us') {
    return { view: 'contact' };
  }
  if (target === '/list-property') {
    return { view: 'list-property' };
  }
  return { view: 'home' };
}

function pageToPath(page: ActivePage): string {
  switch (page.view) {
    case 'home':
      return '/';
    case 'explore-houses':
      return '/explore-houses';
    case 'categories':
      return '/categories';
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'list-property':
      return '/list-property';
    case 'property':
      return `/property/${page.propertyId}`;
  }
}

export default function App() {
  const [ownerProperties, setOwnerProperties] = useState<Property[]>(() =>
    readStorage<Property[]>(STORAGE_KEYS.customProps, []),
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, []),
  );
  const [reels, setReels] = useState<InstagramReelSlot[]>(() =>
    readStorage<InstagramReelSlot[]>(STORAGE_KEYS.reels, INITIAL_INSTAGRAM_REELS),
  );

  const allProperties = useMemo(
    () => [...ownerProperties, ...INITIAL_PROPERTIES],
    [ownerProperties],
  );

  const [activePage, setActivePage] = useState<ActivePage>(() =>
    parseLocationToPage(),
  );
  const [filters, setFilters] = useState<PropertyFilters>(INITIAL_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const [wishlistOpen, setWishlistOpen] = useState(false);

  // Persist user data
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.customProps,
        JSON.stringify(ownerProperties),
      );
    } catch {
      // ignore
    }
  }, [ownerProperties]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reels, JSON.stringify(reels));
    } catch {
      // ignore
    }
  }, [reels]);

  // Listen to browser Back/Forward navigation
  useEffect(() => {
    const syncFromUrl = () => {
      setActivePage(parseLocationToPage());
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  const navigateTo = (page: ActivePage) => {
    const nextPath = pageToPath(page);
    try {
      window.history.pushState(null, '', nextPath);
    } catch {
      window.location.hash = `#${nextPath}`;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  const handleNavigatePage = (
    view: 'home' | 'explore-houses' | 'categories' | 'about' | 'contact',
  ) => {
    navigateTo({ view });
  };

  const handleNavigateHomeSection = (sectionId?: string) => {
    if (activePage.view !== 'home') {
      navigateTo({ view: 'home' });
      if (sectionId && sectionId !== 'hero') {
        scrollToSection(sectionId);
      }
      return;
    }

    if (!sectionId || sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scrollToSection(sectionId);
    }
  };

  const handleOpenProperty = (propertyId: string) => {
    navigateTo({ view: 'property', propertyId });
  };

  const handleOpenListProperty = () => {
    navigateTo({ view: 'list-property' });
  };

  const handleToggleWishlist = (propertyId: string) => {
    setWishlistIds((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId],
    );
  };

  const handleHeroSearch = (criteria: HeroSearchCriteria) => {
    setFilters((prev) => ({
      ...prev,
      category: 'all',
      city: criteria.city,
      locality: criteria.locality,
      propertyType: criteria.propertyType,
      bhk: criteria.bhk,
    }));
    scrollToSection('explore-houses');
  };

  const handleQuickSearch = (query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
    if (activePage.view === 'home') {
      scrollToSection('explore-houses');
    } else {
      navigateTo({ view: 'explore-houses' });
    }
  };

  const handleSelectCategoryOnHome = (slug: CategorySlug) => {
    setFilters((prev) => ({ ...prev, category: slug }));
    scrollToSection('explore-houses');
  };

  const handleSelectCategoryFromFooter = (slug: CategorySlug) => {
    setFilters((prev) => ({ ...prev, category: slug }));
    navigateTo({ view: 'explore-houses' });
  };

  const handleUpdateReelUrl = (reelId: string, url: string) => {
    setReels((prev) =>
      prev.map((slot) => (slot.id === reelId ? { ...slot, reelUrl: url } : slot)),
    );
  };

  const handleAddOwnerProperty = (property: Property) => {
    setOwnerProperties((prev) => [property, ...prev]);
  };

  // Dynamic Filtering & Sorting
  const filteredProperties = useMemo(() => {
    const query = filters.searchQuery.trim().toLowerCase();

    const matched = allProperties.filter((p) => {
      if (!matchesCategory(p, filters.category)) return false;
      if (filters.city && p.city !== filters.city) return false;
      if (filters.locality && p.locality !== filters.locality) return false;
      if (filters.propertyType && p.propertyType !== filters.propertyType) {
        return false;
      }

      if (filters.bhk) {
        if (filters.bhk === '4+') {
          if (p.bhk < 4) return false;
        } else if (p.bhk !== Number(filters.bhk)) {
          return false;
        }
      }

      if (filters.furnishing && p.furnishing !== filters.furnishing) {
        return false;
      }
      if (filters.bathrooms && p.bathrooms < Number(filters.bathrooms)) {
        return false;
      }
      if (filters.parkingOnly && !p.hasParking) return false;
      if (filters.balconyOnly && !p.hasBalcony) return false;
      if (filters.liftOnly && !p.hasLift) return false;
      if (filters.waterSupply && p.waterSupply !== filters.waterSupply) {
        return false;
      }
      if (filters.petFriendlyOnly && !p.petFriendly) return false;
      if (filters.availableImmediatelyOnly && !p.availableImmediately) {
        return false;
      }
      if (
        filters.tenantPreference &&
        p.tenantPreference !== filters.tenantPreference
      ) {
        return false;
      }
      if (
        filters.amenityFilter &&
        !p.amenities.includes(filters.amenityFilter)
      ) {
        return false;
      }

      if (query) {
        const haystack = [
          p.name,
          p.city,
          p.locality,
          p.propertyType,
          p.furnishing,
          p.bhk > 0 ? `${p.bhk} bhk` : '',
          ...p.amenities,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...matched];
    if (sortBy === 'area-desc') {
      sorted.sort((a, b) => b.areaSqFt - a.areaSqFt);
    } else if (sortBy === 'bhk-desc') {
      sorted.sort((a, b) => b.bhk - a.bhk);
    } else {
      sorted.sort((a, b) => b.listedDate.localeCompare(a.listedDate));
    }

    return sorted;
  }, [allProperties, filters, sortBy]);

  const savedProperties = useMemo(
    () => allProperties.filter((p) => wishlistIds.includes(p.id)),
    [allProperties, wishlistIds],
  );

  const selectedProperty = useMemo(() => {
    if (activePage.view !== 'property') return null;
    return (
      allProperties.find((p) => p.id === activePage.propertyId) ||
      allProperties[0]
    );
  }, [activePage, allProperties]);

  const totalAvailableCount = useMemo(
    () => allProperties.filter((p) => p.status === 'Available').length,
    [allProperties],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#282522]">
      <Navbar
        activePage={activePage}
        wishlistCount={wishlistIds.length}
        onNavigatePage={handleNavigatePage}
        onOpenListProperty={handleOpenListProperty}
        onOpenWishlist={() => setWishlistOpen(true)}
        onQuickSearch={handleQuickSearch}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {/* HOME PAGE — Full All-in-One Experience */}
          {activePage.view === 'home' && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <HeroSection
                totalAvailableCount={totalAvailableCount}
                onSearch={handleHeroSearch}
                onExploreHouses={() => navigateTo({ view: 'explore-houses' })}
              />

              <InstagramShowcaseSection
                reels={reels}
                onUpdateReelUrl={handleUpdateReelUrl}
                onViewProperty={handleOpenProperty}
              />

              <CategorySection
                properties={allProperties}
                selectedCategory={filters.category}
                onSelectCategory={handleSelectCategoryOnHome}
              />

              <WhyChooseUsSection />

              <PropertyListingsSection
                properties={filteredProperties}
                totalCount={allProperties.length}
                filters={filters}
                sortBy={sortBy}
                wishlistIds={wishlistIds}
                onApplyFilters={setFilters}
                onSelectCategory={(slug) =>
                  setFilters((prev) => ({ ...prev, category: slug }))
                }
                onClearAll={() => setFilters(INITIAL_FILTERS)}
                onSortChange={setSortBy}
                onToggleWishlist={handleToggleWishlist}
                onViewDetails={handleOpenProperty}
                onOpenAllPage={() => navigateTo({ view: 'explore-houses' })}
              />

              <TestimonialsSection />

              <ContactSection onOpenListProperty={handleOpenListProperty} />
            </motion.div>
          )}

          {/* DEDICATED EXPLORE HOUSES PAGE (/explore-houses) */}
          {activePage.view === 'explore-houses' && (
            <motion.div
              key="explore-houses-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <PageHeaderBanner
                eyebrow="Explore Houses"
                title="Explore Homes Available for Rent"
                description="Browse all verified independent houses, family apartments, and courtyard villas across Namakkal, Salem, Erode, Coimbatore, Tiruchengode, Trichy, and Chennai."
                onBackHome={() => navigateTo({ view: 'home' })}
              />
              <PropertyListingsSection
                properties={filteredProperties}
                totalCount={allProperties.length}
                filters={filters}
                sortBy={sortBy}
                wishlistIds={wishlistIds}
                onApplyFilters={setFilters}
                onSelectCategory={(slug) =>
                  setFilters((prev) => ({ ...prev, category: slug }))
                }
                onClearAll={() => setFilters(INITIAL_FILTERS)}
                onSortChange={setSortBy}
                onToggleWishlist={handleToggleWishlist}
                onViewDetails={handleOpenProperty}
                isDedicatedPage
              />
            </motion.div>
          )}

          {/* DEDICATED CATEGORIES PAGE (/categories) */}
          {activePage.view === 'categories' && (
            <motion.div
              key="categories-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <PageHeaderBanner
                eyebrow="Property Categories"
                title="Browse by Property Category"
                description="Select any home category below to explore matching rental properties across Tamil Nadu."
                onBackHome={() => navigateTo({ view: 'home' })}
              />
              <CategorySection
                properties={allProperties}
                selectedCategory={filters.category}
                onSelectCategory={(slug) => {
                  setFilters((prev) => ({ ...prev, category: slug }));
                  scrollToSection('explore-houses');
                }}
              />
              <PropertyListingsSection
                properties={filteredProperties}
                totalCount={allProperties.length}
                filters={filters}
                sortBy={sortBy}
                wishlistIds={wishlistIds}
                onApplyFilters={setFilters}
                onSelectCategory={(slug) =>
                  setFilters((prev) => ({ ...prev, category: slug }))
                }
                onClearAll={() => setFilters(INITIAL_FILTERS)}
                onSortChange={setSortBy}
                onToggleWishlist={handleToggleWishlist}
                onViewDetails={handleOpenProperty}
                isDedicatedPage
              />
            </motion.div>
          )}

          {/* DEDICATED ABOUT US PAGE (/about) */}
          {activePage.view === 'about' && (
            <motion.div
              key="about-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <PageHeaderBanner
                eyebrow="About Nivasam"
                title="Thoughtfully Curated Indian Rental Homes"
                description="We connect families and working professionals with verified independent houses, apartments, and villas across Tamil Nadu — built on clarity, trust, and local care."
                onBackHome={() => navigateTo({ view: 'home' })}
              />
              <WhyChooseUsSection />
              <TestimonialsSection />
              <ContactSection onOpenListProperty={handleOpenListProperty} />
            </motion.div>
          )}

          {/* DEDICATED CONTACT PAGE (/contact) */}
          {activePage.view === 'contact' && (
            <motion.div
              key="contact-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <PageHeaderBanner
                eyebrow="Contact Us"
                title="Speak With Our Local Rental Advisors"
                description="Need help finding a home near schools, workplaces, or specific Tamil Nadu localities? Reach out and our team will guide you from shortlisting to move-in."
                onBackHome={() => navigateTo({ view: 'home' })}
              />
              <ContactSection onOpenListProperty={handleOpenListProperty} />
            </motion.div>
          )}

          {/* PROPERTY DETAILS PAGE (/property/:id) */}
          {activePage.view === 'property' && selectedProperty && (
            <PropertyDetailPage
              key={`property-${selectedProperty.id}`}
              property={selectedProperty}
              isWishlisted={wishlistIds.includes(selectedProperty.id)}
              onBack={() => navigateTo({ view: 'explore-houses' })}
              onToggleWishlist={handleToggleWishlist}
            />
          )}

          {/* LIST YOUR PROPERTY PAGE (/list-property) */}
          {activePage.view === 'list-property' && (
            <ListPropertyPage
              key="list-property-view"
              onBack={() => navigateTo({ view: 'home' })}
              onAddProperty={handleAddOwnerProperty}
              onViewProperty={handleOpenProperty}
            />
          )}
        </AnimatePresence>
      </main>

      <Footer
        onNavigatePage={handleNavigatePage}
        onNavigateHomeSection={handleNavigateHomeSection}
        onSelectCategory={handleSelectCategoryFromFooter}
        onOpenListProperty={handleOpenListProperty}
      />

      <WishlistDrawer
        open={wishlistOpen}
        savedProperties={savedProperties}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onViewDetails={handleOpenProperty}
      />
    </div>
  );
}
