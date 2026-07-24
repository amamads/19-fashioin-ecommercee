import { Caption, H4 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { Heart, Share } from 'lucide-react';
import ProductRating from '../ProductRating';
import { ProductWithRelations } from '@/shared/types/db';

export default function ProductHeader({
  name,
  rating,
  commentsCount,
  category,
}: {
  name: string;
  rating: number;
  commentsCount: number;
  category: ProductWithRelations['category'];
}) {
  return (
    <header className="space-y-1">
      <div className="flex justify-between items-center">
        <div>
          <H4>{name}</H4>
          <caption className='text-nowrap text-neutral-8'>
            {category.parentId && <span>{category.parent?.name}{' - '}</span>}
            <span>{category.name}</span>
          </caption>
        </div>
        <div className="space-x-2">
          <Button variant="outline" size="icon">
            <Share />
          </Button>
          <Button variant="outline" size="icon">
            <Heart />
          </Button>
        </div>
      </div>
      <div className="flex gap-2">
        <ProductRating value={rating} />
        <Caption>({commentsCount} نظر)</Caption>
      </div>
    </header>
  );
}
