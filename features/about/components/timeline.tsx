import { cn } from '@/lib/utils';
import {
  BodyXs,
  Caption,
  CaptionSm,
  H3,
  H6
} from '@/shared/components/atoms/Typography';

const milestones = [
  {
    year: '1400',
    title: 'آغاز رویا',
    text: 'همه‌چیز با یک رویا شروع شد، خلق لباسی که هر زن در آن نه تنها زیبا، بلکه منحصر به فرد باشد. از همان ابتدا، هدف ما ساختن تجربه‌ای فراتر از یک خرید ساده بود.',
    active: true,
  },
  {
    year: '1401',
    title: 'اولین طراحی‌ها',
    text: 'اولین مجموعه لباس‌های سفارشی ما با تمرکز بر جزئیات دقیق و زیبایی روانه بازار شد، بازخوردها بسیار مثبت بود و ما تصمیم گرفتیم به صورت جدی به مسیر ادامه دهیم.',
  },
  {
    year: '1402',
    title: 'گسترش کسب‌وکار',
    text: 'با استقبال مشتریان و افزایش تقاضا، برند ما به سرعت رشد کرد، و ورود به بازارهای جدید، گام بزرگی در جهت توسعه و تقویت جایگاه ما در بین رقبا بود.',
  },
  {
    year: '1403',
    title: 'ورود به دنیای دیجیتال',
    text: 'با راه‌اندازی وب‌سایت، تجربه خرید سفارشی و آنلاین را برای مشتریان فراهم کردیم، اکنون هر فرد می‌تواند به سادگی لباس دلخواه خود را طراحی و سفارش دهد.',
  },
];

export function Timeline() {
  return (
    <section className="mx-auto max-w-6xl py-8">
      <div className="flex flex-col gap-4">
        <H3 className="text-neutral-13">
          <span className="text-primary">سفر ما</span>
          <span className="text-neutral-13"> تا به امروز</span>
        </H3>
        <BodyXs className="max-w-3xl text-justify text-neutral-10">
          از آغاز با یک ایده ساده تا تبدیل شدن به برندی پیشرو در طراحی لباس‌های
          سفارشی، مسیر ما پر از خلاقیت، نوآوری و رشد بوده است. هر مرحله از این
          سفر، با تلاش برای ارائه تجربه‌ای منحصربه‌فرد و شخصی‌سازی‌شده برای
          مشتریان همراه بوده است. با ما همراه شوید و نگاهی به نقاط عطف مهم این
          مسیر بیندازید، و ببینید چگونه به آینده‌ای الهام‌بخش و نوآورانه قدم
          می‌گذاریم.
        </BodyXs>
      </div>

      <ol className="relative mt-8 flex flex-col gap-6">
        <span
          aria-hidden
          className="absolute inset-y-0 inset-s-7 w-0.5 -translate-x-1/2 bg-neutral-4 rtl:translate-x-1/2"
        />

        {milestones.map((m) => (
          <li key={m.year} className="relative flex items-center gap-4">
            <span
              className={cn(
                'z-10 flex size-14 shrink-0 items-center justify-center rounded-full text-base font-semibold',
                m.active
                  ? 'bg-primary text-white outline -outline-offset-1 outline-neutral-3'
                  : 'bg-neutral-2 text-neutral-8',
              )}
            >
              <Caption as="span" className="text-inherit!">
                {m.year}
              </Caption>
            </span>
            <div className="flex max-w-md flex-1 flex-col gap-2 rounded-lg bg-neutral-1 p-4">
              <H6
                className={cn(
                  'text-neutral-13',
                  m.active ? 'text-neutral-7' : '',
                )}
              >
                {m.title}
              </H6>
              <CaptionSm className="text-justify text-neutral-9">
                {m.text}
              </CaptionSm>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
