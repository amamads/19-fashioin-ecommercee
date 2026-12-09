import Image from 'next/image';
import { H2, BodyMd, BodyXs } from '@/shared/components/atoms/Typography';

export function AboutIntro() {
  return (
    <section className="mx-auto max-w-6xl pt-6">
      <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-10">
        <div className="flex flex-col gap-4">
          <H2 className="text-neutral-13">
            <span className="text-neutral-13">درباره </span>
            <span className="text-primary">رگــــال</span>
          </H2>
          <BodyXs className="text-justify text-neutral-10">
            همه‌چیز از یک ایده ساده شروع شد: ایجاد مزونی که زیبایی، اصالت و
            سفارشی‌سازی را در یک تجربه منحصر به فرد ترکیب کند. ما در دنیایی
            زندگی می‌کنیم که لباس چیزی فراتر از پوشش است؛ لباس نمایانگر شخصیت،
            سبک و حتی باورهای ماست. با همین دیدگاه، برند ما در سال 1403
            بنیان‌گذاری شد تا به زنان امکان دهد لباسی بپوشند که نه تنها زیباست،
            بلکه دقیقاً با خواسته‌ها و اندازه‌های آن‌ها همخوانی دارد. در قلب
            برند ما، این اعتقاد وجود دارد که هر زن باید لباسی بپوشد که به‌طور
            کامل با او هماهنگ باشد. به همین دلیل است که ما از تکنولوژی
            سفارشی‌سازی زنده و چت مستقیم با طراحان استفاده می‌کنیم تا هر مشتری،
            بهترین تجربه خرید را داشته باشد.
          </BodyXs>
        </div>

        {/* TODO: عکس واقعی بذار. برای placehold.co باید تو next.config remotePatterns اضافه بشه */}
        <Image
          // src="https://placehold.co/350x266"
          src="/banner-1.png"
          alt="مزون رگال"
          width={350}
          height={266}
          className="h-64 w-full rounded-xl object-cover md:h-full md:max-h-80"
        />
      </div>
    </section>
  );
}
