import paths from '@/shared/paths';
import { Heart, LucideIcon, MapPin, NotebookPen, User } from 'lucide-react';

export const accountTabs: {
  title: string;
  id: string;
  icon: LucideIcon;
  href: string;
}[] = [
  {
    title: 'حساب کاربری',
    icon: User,
    id: 'profile',
    href: paths.account.profile,
  },
  {
    title: 'پیگیری سفارشات',
    icon: NotebookPen,
    id: 'orders',
    href: paths.account.orders,
  },
  {
    title: 'علاقه مندی ها',
    icon: Heart,
    id: 'favorites',
    href: paths.account.favorites,
  },
  {
    title: 'آدرس های من',
    icon: MapPin,
    id: 'addresses',
    href: paths.account.addresses,
  },
];
