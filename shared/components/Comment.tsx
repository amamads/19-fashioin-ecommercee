import ProductRating from "@/features/products/components/ProductRating";
import { Review } from "@/generated/prisma/client";
import {
  BodySm,
  Caption,
  CaptionSm,
} from "@/shared/components/atoms/Typography";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import { Ampersands } from "lucide-react";
import { CommentWithUser } from "../types/db";

export default function Comment({
  comment: {
    body,
    rating,
    title,
    user: { name, image },
  },
}: {
  comment: CommentWithUser;
}) {
  return (
    <div className="min-w-64.5">
      <header className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          <Avatar className="size-12">
            {image && <AvatarImage src={image} className="rounded-md" />}
            <AvatarFallback>{name.slice(0, 3)}</AvatarFallback>
          </Avatar>
          <BodySm>علی راد</BodySm>
        </div>

        <Ampersands className="size-8 rotate-180 text-neutral-5" />
      </header>
      <main className="mt-4">
        <Caption>{title}</Caption>
        <CaptionSm className="text-neutral-11! text-justify" as="p">
          {body}
        </CaptionSm>
      </main>
      <footer className="flex gap-1 mt-2">
        <ProductRating value={rating} />
      </footer>
    </div>
  );
}
