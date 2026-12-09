import { CircleCheck } from 'lucide-react';
import { BodyMd, BodyXs } from '@/shared/components/atoms/Typography';
import { FaCircleCheck } from 'react-icons/fa6';

const features = [
  'طراحی لباس‌های سفارشی با انتخاب پارچه، رنگ، و جزئیات منحصر به فرد، دقیقاً مطابق با سلیقه شما.',
  'تجربه خرید آسان و سفارشی‌سازی زنده با راهنمای قدم به قدم برای اندازه‌گیری دقیق.',
  'ارسال سریع با گزینه‌های مختلف تحویل حضوری و آنلاین، بسته به نیاز و موقعیت شما.',
  'دسترسی به ترندهای روز دنیا و جدیدترین سبک‌های مد، همه در رگال.',
];

export function FeaturesList() {
  return (
    <section className="mx-auto max-w-6xl py-6">
      <ul className="divide-y divide-neutral-4">
        {features.map((text) => (
          <li key={text} className="flex items-center gap-1 bg-white p-1">
            <span className="flex shrink-0 px-1 py-4">
              <FaCircleCheck className="size-6 text-primary" aria-hidden />
            </span>
            <BodyXs className="flex-1 text-justify text-neutral-11">
              {text}
            </BodyXs>
          </li>
        ))}
      </ul>
    </section>
  );
}
