'use client';

import Addresses from '@/features/account/components/Addresses';
import Favorites from '@/features/account/components/Favorites';
import LogoutTab from '@/features/account/components/LogoutTab';
import Orders from '@/features/account/components/Orders';
import Profile from '@/features/account/components/Profile';
import UserBox from '@/features/account/components/UserBox';
import {
  Heart,
  LogOut,
  LucideIcon,
  MapPin,
  NotebookPen,
  User,
} from 'lucide-react';
import { ReactNode } from 'react';

export default function AccountPage() {
  // const {user} = await getAuth();
  // console.log(user);
  const tabs: {
    id: string;
    title: string;
    value: string;
    icon: LucideIcon;
    tag: ReactNode;
  }[] = [
    {
      id: 'tab-profile',
      title: 'حساب کاربری',
      icon: User,
      value: 'profile',
      tag: <Profile />,
    },
    {
      id: 'tab-orders',
      title: 'پیگیری سفارشات',
      icon: NotebookPen,
      value: 'orders',
      tag: <Orders />,
    },
    {
      id: 'tab-favorites',
      title: 'علاقه مندی ها',
      icon: Heart,
      value: 'favorites',
      tag: <Favorites />,
    },
    {
      id: 'tab-addresses',
      title: 'آدرس های من',
      icon: MapPin,
      value: 'addresses',
      tag: <Addresses />,
    }
  ];
  return (
    <div>
      <UserBox />
      {/* - userbox and tabs - account - order tracking - favorite - exit */}
    </div>
  );
}
