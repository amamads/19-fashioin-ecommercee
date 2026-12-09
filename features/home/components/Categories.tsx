import { fetchParentCategoriesWithBadges } from '@/db/queries/category.query';
import { cn } from '@/lib/utils';
import { H5 } from '@/shared/components/atoms/Typography';
import { Badge } from '@/shared/components/ui/badge';
import { PropsWithClassName } from '@/shared/types';
import Image from 'next/image';

export default async function Categories({ className }: PropsWithClassName) {
  const imageUrl = '/category.jpg';
  const cats = await fetchParentCategoriesWithBadges();
  return (
    <div className={cn(className, 'space-y-6')}>
      <H5>دسته بندی محصولات</H5>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {cats.map(({ name, order, badges }) => (
          <div key={order} className="relative overflow-hidden rounded-md">
            <Image
              className="aspect-2/3 w-full border border-primary object-cover"
              src={imageUrl}
              alt={name}
              height={920}
              width={640}
            />
            <div className="absolute z-10 bottom-2 right-2 space-y-1  text-background">
              <H5 className="text-inherit">{name}</H5>
              <div className="space-x-1">
                {badges.map((badge) => (
                  <Badge
                    key={badge.id}
                    variant="outline"
                    className="relative border-background/40 border-2 text-inherit"
                  >
                    <span className="z-10 font-light ">{badge.name}</span>
                    <div className="absolute rounded-md inset-0 bg-background/20 backdrop-blur-lg" />
                  </Badge>
                ))}
              </div>
            </div>
            <div className="absolute inset-0 top-2/5 bg-linear-to-b to-foreground/50" />
          </div>
        ))}
      </div>
    </div>
  );
}
