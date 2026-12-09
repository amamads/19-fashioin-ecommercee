import { BodyXs, H3 } from '@/shared/components/atoms/Typography';

export function TermsIntro() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-6">
      <div className="flex flex-col gap-4">
        <H3 className="text-neutral-13 text-right">قوانین و مقررات</H3>
        <BodyXs className="text-justify text-neutral-10">
          به وب‌سایت ما خوش آمدید! این وب‌سایت با هدف ارائه خدمات فروش لباس‌های
          سفارشی و دست‌دوز طراحی شده است. با ورود به این وب‌سایت و استفاده از
          خدمات ما، شما موافقت خود را با تمامی قوانین و شرایط ذکرشده اعلام
          می‌دارید.
        </BodyXs>
      </div>
    </section>
  );
}
