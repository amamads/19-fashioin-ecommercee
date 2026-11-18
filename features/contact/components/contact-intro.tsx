import { H2, BodySm, H3, CaptionSm } from '@/shared/components/atoms/Typography';

export function ContactIntro() {
  return (
    <section className="mx-auto max-w-6xl pt-6">
      <div className="flex flex-col gap-4">
        <H3 className="text-neutral-13 text-right">
          <span>با ما در </span>
          <span className="text-primary">تماس</span>
          <span> باشید...</span>
        </H3>
        <CaptionSm className="text-justify text-neutral-9">
          در صورت نیاز به هرگونه راهنمایی، پیشنهاد یا انتقاد، از طریق اطلاعات
          تماس زیر با ما در ارتباط باشید. ما تلاش می‌کنیم که در کوتاه‌ترین زمان
          ممکن پاسخگوی پیام‌های شما باشیم. شما می‌توانید از طریق شماره تلفن،
          ایمیل یا فرم تماس با ما در ارتباط باشید.
        </CaptionSm>
      </div>
    </section>
  );
}
