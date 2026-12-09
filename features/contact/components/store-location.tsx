import { H5 } from '@/shared/components/atoms/Typography';
import { MapPin } from 'lucide-react';

export function StoreLocation() {
  return (
    <section className="mx-auto max-w-6xl py-6">
      <div className="flex flex-col gap-4">
        <H5 className="text-neutral-13 text-right">موقعیت فروشگاه</H5>
        <div className="relative h-72 bg-neutral-2 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-neutral-9">
              <MapPin className="mx-auto size-12 text-neutral-7 mb-2" aria-hidden />
              <p className="text-sm">موقعیت فروشگاه روی نقشه</p>
              <p className="text-xs">تهران، خیابان ولیعصر، نرسیده به میدان ونک، پلاک ۲۰</p>
            </div>
          </div>
          <button
            type="button"
            className="absolute bottom-8 right-8 size-12 p-3 bg-white rounded-lg border border-neutral-7 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
            aria-label="موقعیت دقیق فروشگاه"
          >
            <MapPin className="size-5 text-neutral-7" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}