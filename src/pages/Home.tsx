import { Hero } from '@/components/Hero';
import { MenuScroll } from '@/components/MenuScroll';
import { SpicesScroll } from '@/components/SpicesScroll';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { FounderSection } from '@/components/FounderSection';
import { HowItWorks } from '@/components/HowItWorks';
import { StoreDetails } from '@/components/StoreDetails';
import { Testimonials } from '@/components/Testimonials';
import { Offers } from '@/components/Offers';
import { AppDownload } from '@/components/AppDownload';
import { motion } from 'framer-motion';

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = "Kari King – Fresh Organic Meat in Tamil Nadu";
  }, []);

  return (
    <>
      <Hero 
        subtitle={t('hero.subtitle')}
        headline={t('hero.headline')}
        sub={t('hero.sub')}
      />

      <MenuScroll />
      <SpicesScroll />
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
