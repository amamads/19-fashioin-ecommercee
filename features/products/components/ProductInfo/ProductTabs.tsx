import Comments from "@/features/home/components/Comments";
import CommentsList from "@/shared/components/CommentsList";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/accordion";
import { CommentWithUser } from "@/shared/types/db";
export default function ProductTabs({
  description,
  comments,
}: {
  description: string;
  comments: CommentWithUser[];
}) {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="description">
        <AccordionTrigger>توضیحات محصول</AccordionTrigger>
        <AccordionContent>{description}</AccordionContent>
      </AccordionItem>
      <AccordionItem value="comments">
        <AccordionTrigger>نظرات مشتریان</AccordionTrigger>
        <AccordionContent>
          <CommentsList fetchedComments={comments} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
