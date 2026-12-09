import { Copyright } from 'lucide-react';
import Logo from '../atoms/Logo';
import { BodyXs, CaptionSm } from '../atoms/Typography';
import { Separator } from '../ui/separator';
import { helpfulLinksData, productCategoriesData } from './consts';
import ContactInfo from './ContactInfo';
import FooterLinkGroup from './FooterLinkGroup';
import MemberShipForm from './MemberShipForm';
import SocialMedia from './SocialMedia';
import { PropsWithClassName } from '@/shared/types';
import { cn } from '@/lib/utils';

export default function Footer({ className }: PropsWithClassName) {
  return (
    <footer
      className={cn(
        'bg-foreground px-default py-8 text-neutral-3',
        className,
      )}
    >
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div className="col-flex gap-3">
          <Logo />

          <BodyXs className="max-w-md text-justify text-inherit">
            به فروشگاه رگال خوش آمدید، جایی که استایل و شیک بودن به شما هدیه داده
            می‌شود. با خبرنامه رگال همراه باشید و اولین نفر باشید که اخبار،
            پیشنهادات و توصیه‌های دنیای مد و فشن را می شنوید.
          </BodyXs>

          <MemberShipForm />
        </div>

        <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-3">
          <FooterLinkGroup
            title={helpfulLinksData.title}
            items={helpfulLinksData.items}
          />
          <FooterLinkGroup
            title={productCategoriesData.title}
            items={productCategoriesData.items}
          />
          <ContactInfo className="col-span-2 lg:col-span-1" />
        </div>
      </div>

      <Separator className="my-6 bg-neutral-12" />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SocialMedia />
        <CaptionSm className="flex items-center gap-2 text-neutral-5">
          <Copyright className="size-4" />
          <span>تمامی حقوق مادی و معنوی برای مجموعه AMS محفوظ است.</span>
        </CaptionSm>
      </div>
    </footer>
  );
}
