import paths from '@/shared/paths';
import { Heart, LucideIcon, MapPin, NotebookPen, User } from 'lucide-react';

export const accountTabs: {
  text: string;
  title:string;
  id: string;
  icon: LucideIcon;
  href: string;
}[] = [
  {
    text: 'حساب کاربری',
    title:"اطلاعات حساب کاربری",
    icon: User,
    id: 'profile',
    href: paths.account.profile,
  },
  {
    text: 'پیگیری سفارشات',
    title:"تاریخیچه سفارشات",
    icon: NotebookPen,
    id: 'orders',
    href: paths.account.orders,
  },
  {
    text: 'علاقه مندی ها',
    title:"لیست علاقه مندی ها",
    icon: Heart,
    id: 'favorites',
    href: paths.account.favorites,
  },
  {
    text: 'آدرس های من',
    title:"لیست آدرس ها",
    icon: MapPin,
    id: 'addresses',
    href: paths.account.addresses,
  },
];
