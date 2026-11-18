import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/components/ui/accordion';
import { H4, BodySm, Caption, BodyXs } from '@/shared/components/atoms/Typography';

// فقط جواب سوال دوم تو طرح بود؛ بقیه رو خودت پر کن
const faqs = [
  {
    q: 'چگونه می‌توانم لباس سفارشی‌سازی شده سفارش دهم؟',
    a: 'برای سفارش لباس سفارشی‌سازی شده، ابتدا به صفحه طراحی بروید، مدل مورد نظر خود را انتخاب کنید، پارچه، رنگ و جزئیات را مشخص کنید، سپس اندازه‌های خود را وارد کنید و سفارش را نهایی نمایید.',
  },
  {
    q: 'مدت زمان تحویل لباس‌های سفارشی چقدر است؟',
    a: 'تحویل لباس‌های سفارشی معمولاً بین 10 تا 15 روز کاری زمان می‌برد. البته زمان دقیق به نوع لباس و پیچیدگی سفارشی‌سازی بستگی دارد. پس از ثبت سفارش، تیم ما به شما زمان دقیق تحویل را اعلام می‌کند.',
  },
  {
    q: 'آیا امکان بازگشت و تعویض لباس‌های سفارشی وجود دارد؟',
    a: 'به دلیل ماهیت سفارشی‌سازی شده محصولات، بازگشت و تعویض تنها در موارد معیوبیت تولید یا عدم تطابق با سفارش ثبت شده امکان‌پذیر است. برای اطلاعات بیشتر با پشتیبانی تماس بگیرید.',
  },
  {
    q: 'چگونه می‌توانم سایز دقیق خود را برای سفارش وارد کنم؟',
    a: 'در صفحه طراحی، راهنمای اندازه‌گیری قدم‌به‌قدم وجود دارد که به شما کمک می‌کند سایز‌های دقیق بدنی خود را وارد کنید. همچنین می‌توانید با مشاوران ما چت کنید تا راهنمایی شوید.',
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-neutral-1">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8">
        <div className="flex flex-col gap-2">
          <H4 className="text-neutral-13">
            سوالات متداول، پاسخ سوالات خود را اینجا پیدا کنید
          </H4>
          <BodyXs className="text-primary">سوالات مختلف کاربران</BodyXs>
        </div>
        <BodyXs className="max-w-3xl text-justify text-neutral-10">
          در این بخش، به پرتکرارترین سوالات شما درباره خرید، سفارش و استفاده از
          خدمات مزون آنلاین ما پاسخ داده‌ایم. اگر سوال دیگری دارید، حتماً با ما
          تماس بگیرید!
        </BodyXs>

        <Accordion
          type="single"
          collapsible
          defaultValue="item-1"
          className="flex flex-col gap-4"
        >
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="rounded-lg border-b-0 bg-white px-4"
            >
              <AccordionTrigger className="py-3 text-start font-normal leading-5 text-neutral-11 hover:no-underline data-[state=open]:font-semibold data-[state=open]:text-neutral-13">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pt-3 leading-6 text-neutral-10">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
