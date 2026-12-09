import { termSectionsItems } from '../consts';
import TermSection from './TermSection';

export function TermsContent() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-6">
      <div className="flex flex-col gap-6">
        {termSectionsItems.map((section) => (
          <TermSection key={section.title} section={section} />
        ))}
      </div>
    </section>
  );
}
