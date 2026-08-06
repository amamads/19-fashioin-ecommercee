import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import paths from '../paths';
import { PropsWithClassName } from '../types';
import { ProductWithRelations } from '../types/db';
import { BodySm, CaptionSm } from './atoms/Typography';
import ColoredSquare from './ColoredSquare';
import { Badge } from './ui/badge';

export default async function Product({
  className,
  product,
}: PropsWithClassName & { product: ProductWithRelations }) {
  const {
    name,
    slug,
    price,
    comparePrice,
    isPublished,
    images,
    variants,
    category,
  } = product;

  const mainImage = images.find((img) => img.order === 1);
  return (
    <div className={cn(className, 'space-y-2.5 text-right')}>
      <div className="relative w-42 min-h-60">
        <Image
          src={mainImage?.url || '/images/placeholder.png'}
          alt={mainImage?.alt || 'تصویر محصول'}
          className="min-w-41.75 object-cover"
          fill
        />
        <button className="absolute top-3 right-3">
          {isPublished ? (
            <FaRegHeart className="size-6 text-neutral-8" />
          ) : (
            <FaHeart className="size-6 text-neutral-8" />
          )}
        </button>
      </div>
      <Link className="space-y-2.5" href={paths.store.productShow(slug)}>
        <BodySm>{name}</BodySm>
        <div className="flex gap-1">
          {variants.map(({ color: { hex } },i) => (
            <ColoredSquare key={i} hex={hex} />
          ))}
        </div>
        <div className="flex gap-1">
          {category.parent && (
            <Badge variant="outline">{category.parent.name}</Badge>
          )}
          <Badge variant="outline">{category.name}</Badge>
        </div>
        <div className="flex gap-2 items-center">
          <CaptionSm className="text-neutral-8 line-through">
            {comparePrice}
          </CaptionSm>
          <BodySm>
            <span>{price.toLocaleString('fa-IR')}</span>
            <span>تومان</span>
          </BodySm>
        </div>
      </Link>
    </div>
  );
}
