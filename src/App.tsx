import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SplashScreen } from './components/layout/SplashScreen';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { TrustBar } from './components/sections/TrustBar';
import { CategoriesSection } from './components/sections/CategoriesSection';
import { AboutSection } from './components/sections/AboutSection';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
// import { FeaturedProperties } from './components/sections/FeaturedProperties';
// import { PropertyModal } from './components/sections/PropertyModal';
import {
  ContactSection,
  type PrefilledEnquiry,
} from './components/sections/ContactSection';
import type { FilterTab } from './data/categories';

function App() {
  // const [activeTab, setActiveTab] = useState<FilterTab>('All');
  // const [purposeFilter, setPurposeFilter] = useState<PurposeFilter>('All');
  // const [locationFilter, setLocationFilter] = useState<LocationFilter>('All Locations');
  // const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);
  const [prefilledEnquiry, setPrefilledEnquiry] = useState<PrefilledEnquiry | null>(null);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCategory = useCallback(
    (filterGroup: FilterTab) => {
      setPrefilledEnquiry({
        propertyType: filterGroup === 'All' ? 'General Property Enquiry' : filterGroup,
        purpose:
          filterGroup === 'Leave & License' ? 'Leave & License / Rent' : 'Buy',
        message: `I would like to enquire about available ${filterGroup} in Mira Road (East).`,
        nonce: Date.now(),
      });
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#111827] overflow-x-clip">
        <SplashScreen />
        <Navbar onEnquireClick={() => scrollToSection('contact')} />

        <main className="flex-1">
          <HeroSection
            onExploreClick={() => scrollToSection('services')}
            onContactClick={() => scrollToSection('contact')}
          />

          <TrustBar />

          <CategoriesSection onSelectCategory={handleSelectCategory} />

          <AboutSection />

          <WhyChooseUs />

          {/*
          <FeaturedProperties
            activeTab={activeTab}
            purposeFilter={purposeFilter}
            locationFilter={locationFilter}
            onTabChange={setActiveTab}
            onResetFilters={handleResetFilters}
            onViewDetails={setSelectedProperty}
            onEnquireProperty={handleEnquireProperty}
            onCustomRequest={handleCustomRequest}
          />
          */}

          <ContactSection prefilled={prefilledEnquiry} />
        </main>

        <Footer onSelectCategory={handleSelectCategory} />

        {/*
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onEnquire={handleEnquireProperty}
        />
        */}
      </div>
    </MotionConfig>
  );
}

export default App;
