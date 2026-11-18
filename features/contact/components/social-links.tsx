import { H5 } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { socialLinks } from '../consts';

export function SocialLinks() {
  return (
    <section className="mx-auto max-w-6xl py-6">
      <div className="flex items-center justify-between">
        <H5 className="text-neutral-13 text-right md:w-32">شبکه‌های اجتماعی</H5>
        <div className="flex items-center gap-2">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
              >
                <Button
                  variant="outline"
                  size="icon"
                  className="border-primary text-primary hover:bg-neutral-1 hover:text-neutral-13"
                >
                  <Icon className="size-5 text-primary" />
                </Button>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
