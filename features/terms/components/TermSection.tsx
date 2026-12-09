import { BodyXs, Caption, H4 } from '@/shared/components/atoms/Typography';
import { TermSection as TermSectionType } from '../types';

export default function TermSection({ section }: { section: TermSectionType }) {
  return (
    <div className="p-4 bg-neutral-1 rounded-2xl flex flex-col gap-4">
      <div className="flex flex-col gap-4 w-full">
        <H4 className="text-neutral-13 text-right">{section.title}</H4>
        <div className="h-px bg-neutral-4 rounded-sm" />
        <ul className="flex flex-col gap-2 list-disc list-inside">
          {section.paragraphs.map((paragraph, index) => (
            <BodyXs key={index} className="text-justify text-neutral-9" as="li">
              {paragraph}
            </BodyXs>
          ))}
        </ul>
      </div>
    </div>
  );
}
