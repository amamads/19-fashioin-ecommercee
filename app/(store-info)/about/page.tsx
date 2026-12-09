import { AboutIntro } from '@/features/about/components/about-intro';
import { Faq } from '@/features/about/components/faq';
import { FeaturesList } from '@/features/about/components/features-list';
import { Timeline } from '@/features/about/components/timeline';
import { TrustBadges } from '@/features/about/components/trust-badges';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'درباره ما | رگال',
};

export default function AboutPage() {
  return (
    <main>
      <AboutIntro />
      <FeaturesList />
      <TrustBadges />
      <Timeline />
      <Faq />
    </main>
  );
}
