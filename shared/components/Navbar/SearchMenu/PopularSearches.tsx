import { cn } from '@/lib/utils';
import { PropsWithClassName } from '@/shared/types';
import { ChevronLeft } from 'lucide-react';
import { BodyXs } from '../../atoms/Typography';
import { Badge } from '../../ui/badge';

const DEFAULT_TERMS = ['مانتو', 'پیراهن', 'شلوار', 'کت', 'کفش', 'دامن'];

export default function PopularSearches({
  className,
  terms,
  onSelect,
}: PropsWithClassName & {
  terms?: string[];
  onSelect?: (term: string) => void;
}) {
  const items = (terms && terms.length > 0 ? terms : DEFAULT_TERMS).slice(0, 8);

  return (
    <div className={cn(className, 'space-y-4')}>
      <BodyXs>جستجو های پرطرفدار</BodyXs>

      <div className="flex flex-wrap gap-2">
        {items.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => onSelect?.(term)}
            className="inline-flex"
          >
            <Badge variant="secondary">
              <span>{term}</span>
              <ChevronLeft className="text-neutral-10" />
            </Badge>
          </button>
        ))}
      </div>
    </div>
  );
}
