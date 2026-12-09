'use client';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import paths from '../../paths';
import { PropsWithClassName } from '../../types';
import { ProductWithRelations } from '../../types/db';
import { BodySm, CaptionSm } from '../atoms/Typography';
import ColoredSquare from '../ColoredSquare';
import { Badge } from '../ui/badge';
import WishListBtn from './WishListBtn';

export default function Product({
  className,
  product,
  isInWishList,
}: PropsWithClassName & {
  product: ProductWithRelations;
  isInWishList?: boolean;
}) {
  const { name, slug, price, comparePrice, images, variants, category, id } =
    product;

  const mainImage = images.find((img) => img.order === 1);
  return (
    <div className={cn(className, 'w-full space-y-2.5 text-right')}>
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-neutral-2">
        <Image
          src={mainImage?.url || '/images/placeholder.png'}
          alt={mainImage?.alt || 'تصویر محصول'}
          className="object-cover"
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <WishListBtn productId={id} isInWishList={isInWishList} />
      </div>
      <Link href={paths.store.productShow(slug)} className="block space-y-2.5">
        <BodySm className="line-clamp-2">{name}</BodySm>
        <div className="flex flex-wrap gap-1">
          {variants.map(({ color: { hex } }, i) => (
            <ColoredSquare key={i} hex={hex} />
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {category.parent && (
            <Badge variant="outline">{category.parent.name}</Badge>
          )}
          <Badge variant="outline">{category.name}</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {comparePrice ? (
            <CaptionSm className="text-neutral-8 line-through">
              {comparePrice.toLocaleString('fa-IR')}
            </CaptionSm>
          ) : null}
          <BodySm>
            <span>{price.toLocaleString('fa-IR')}</span>{' '}
            <span>تومان</span>
          </BodySm>
        </div>
      </Link>
    </div>
  );
}
