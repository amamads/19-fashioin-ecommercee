import { TermsContent } from '@/features/terms/components/terms-content';
import { TermsIntro } from '@/features/terms/components/terms-intro';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'قوانین و مقررات | رگال',
};

export default function TermsPage() {
  return (
    <main>
      <TermsIntro />
      <TermsContent />
    </main>
  );
}
