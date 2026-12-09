import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Camera,
  MessageSquare,
  Send,
} from 'lucide-react';
import { ContactInfoItem, SocialLink } from './types';
import { FaInstagram, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';

export const contactInfoItems: ContactInfoItem[] = [
  {
    icon: MapPin,
    title: 'آدرس',
    description: 'تهران،‌ ولیعصر نرسیده به میدان ونک',
  },
  {
    icon: Phone,
    title: 'تلفن',
    description: '۰۲۱ - ۱۲۳۴ ۵۶۷۹ | ۰۲۱ - ۱۲۳۴ ۵۶۷۸',
  },
  {
    icon: Mail,
    title: 'ایمیل',
    description: 'Info@regal.com',
  },
  {
    icon: Clock,
    title: 'ساعت کاری',
    description: 'شنبه تا چهارشنبه 9 صبح الی 18',
  },
];

export const socialLinks: SocialLink[] = [
  {
    icon: FaInstagram,
    href: '#',
    label: 'اینستاگرام',
    ariaLabel: 'اینستاگرام رگال',
  },
  {
    icon: FaWhatsapp ,
    href: '#',
    label: 'واتساپ',
    ariaLabel: 'واتساپ رگال',
  },
  {
    icon: FaTelegramPlane ,
    href: '#',
    label: 'تلگرام',
    ariaLabel: 'تلگرام رگال',
  },
];
