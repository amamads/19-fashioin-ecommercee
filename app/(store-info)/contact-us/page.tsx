import { ContactForm } from '@/features/contact/components/contact-form';
import { ContactInfo } from '@/features/contact/components/contact-info';
import { ContactIntro } from '@/features/contact/components/contact-intro';
import { SocialLinks } from '@/features/contact/components/social-links';
import { StoreLocation } from '@/features/contact/components/store-location';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'تماس با ما | رگال',
};

export default function ContactUsPage() {
  return (
      <main>
        <ContactIntro />
        <ContactInfo />
        <ContactForm />
        <SocialLinks />
        <StoreLocation />
      </main>
  );
}
