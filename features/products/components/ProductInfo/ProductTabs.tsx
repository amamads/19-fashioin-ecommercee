import Comments from "@/features/home/components/Comments";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/accordion";
export default function ProductTabs({description}:{description:string}) {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="description">
        <AccordionTrigger>توضیحات محصول</AccordionTrigger>
        <AccordionContent>{description}</AccordionContent>
      </AccordionItem>
      <AccordionItem value="comments">
        <AccordionTrigger>نظرات مشتریان</AccordionTrigger>
        <AccordionContent>
          <Comments />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
