import { contactInfoItems } from '../consts';
import ContactInfoCard from './ContactInfoCard';

export function ContactInfo() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {contactInfoItems.map((item) => (
          <ContactInfoCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
