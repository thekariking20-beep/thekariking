import { Hero } from '@/components/Hero';
import { MenuScroll } from '@/components/MenuScroll';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { FounderSection } from '@/components/FounderSection';
import { HowItWorks } from '@/components/HowItWorks';
import { StoreDetails } from '@/components/StoreDetails';
import { Testimonials } from '@/components/Testimonials';
import { Offers } from '@/components/Offers';
import { AppDownload } from '@/components/AppDownload';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    document.title = "Kari King – Fresh Organic Meat in Tamil Nadu";
  }, []);

  return (
    <>
      <Hero />
      <MenuScroll />
      <Offers />
      <WhyChooseUs />
      <FounderSection />
      <HowItWorks />
      <StoreDetails />
      <Testimonials />
      <AppDownload />
    </>
  );
}
