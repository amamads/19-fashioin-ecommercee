import { H5, Caption } from '@/shared/components/atoms/Typography';
import { ContactInfoItem } from '../types';

export default function ContactInfoCard({ item }: { item: ContactInfoItem }) {
  const Icon = item.icon;
  return (
    <div className="px-3 py-4 bg-neutral-2 rounded-xl flex items-start gap-2 " dir='ltr'>
      <div className="flex-1 flex flex-col items-end gap-2">
        <H5 className="text-neutral-11 text-right">{item.title}</H5>
        <Caption className="text-neutral-9 text-right">
          {item.description}
        </Caption>
      </div>
      <div className="size-10 p-2 bg-white rounded-lg flex items-center justify-center">
        <Icon className="size-6 text-neutral-8" aria-hidden />
      </div>
    </div>
  );
}
