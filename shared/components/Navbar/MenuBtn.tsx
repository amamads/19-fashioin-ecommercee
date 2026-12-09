import { cn } from "@/lib/utils";
import { PropsWithOpen } from "@/shared/types";
import { LucideIcon, XIcon } from "lucide-react";
import { Button } from "../ui/button";

type MenuBtnProps = PropsWithOpen & {
  toggleOpen: () => void;
  icon: LucideIcon;
  className?: string;
  iconClassName?: string;
  ariaLabel?: string;
};

export default function MenuBtn({
  open,
  toggleOpen,
  icon: Icon,
  className,
  iconClassName,
  ariaLabel,
}: MenuBtnProps) {
  return (
    <Button
      variant="ghost"
      size="none"
      onClick={() => toggleOpen()}
      aria-label={ariaLabel}
      aria-expanded={open}
      className={cn("relative p-3.5 text-muted-foreground", className)}
    >
      <XIcon
        className={cn(
          "absolute h-5 w-5 box-content transition-all duration-200",
          iconClassName,
          open ? "opacity-100 scale-100" : "opacity-0 scale-75",
        )}
        strokeWidth={1.8}
        aria-hidden="true"
      />
      <Icon
        className={cn(
          "h-5 w-5 box-content transition-all duration-200",
          iconClassName,
          open ? "opacity-0 scale-75" : "opacity-100 scale-100",
        )}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </Button>
  );
}

