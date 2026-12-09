export interface ContactInfoItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export interface SocialLink {
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  label: string;
  ariaLabel: string;
}