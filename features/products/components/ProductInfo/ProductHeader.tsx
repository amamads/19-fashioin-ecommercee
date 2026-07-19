import { Caption, H4 } from "@/shared/components/atoms/Typography";
import { Button } from "@/shared/components/ui/button";
import { Heart, Share } from "lucide-react";
import ProductRating from "../ProductRating";

export default function ProductHeader({
  name,
  rating,
  commentsCount,
}: {
  name: string;
  rating: number;
  commentsCount: number;
}) {
  return (
    <header className="space-y-1">
      <div className="flex justify-between items-center">
        <H4>{name}</H4>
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
