import { BadgeCheck, ShieldCheck, Truck } from "lucide-react";
import { H5, BodyXs } from '@/shared/components/atoms/Typography';

const items = [
  {
    icon: ShieldCheck,
    title: "پرداخت امن",
    text: "با سیستم‌ پرداخت مطمئن و رمزگذاری‌شده، خریدی راحت و بی‌دغدغه را تجربه کنید، امنیت شما اولویت ماست.",
  },
  {
    icon: Truck,
    title: "ارسال به سراسر کشور",
    text: "هر کجای ایــــران که باشید، سفارش شما در کوتاه‌تریـن زمــان به دستتان خواهد رسید. از هر نقطه‌ای خرید کنید و درب منزل تحویل بگیرید.",
  },
  {
    icon: BadgeCheck,
    title: "ضمانت اصالت کالا",
    text: "با اطمینان خرید کنید، تمام محصولات با ضمانت اصـــالت و کیفیت عرضه می‌شوند تا شما با خیال راحت از ما خرید کنید.",
  },
];

export function TrustBadges() {
  return (
    <section className="bg-neutral-1 rounded-sm">
      <div className="mx-auto grid max-w-6xl gap-4 px-5 py-8 md:grid-cols-3 md:gap-8">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col gap-2">
            <div className="flex flex-col gap-4">
              <div className="flex size-10 items-center justify-center rounded-lg bg-white">
                <Icon className="size-5 text-neutral-8" aria-hidden />
              </div>
              <H5 className="text-neutral-13">{title}</H5>
            </div>
            <BodyXs className="text-neutral-10">{text}</BodyXs>
          </div>
        ))}
      </div>
    </section>
  );
}
