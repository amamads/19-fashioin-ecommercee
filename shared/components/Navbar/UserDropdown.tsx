"use client";

import { cn } from "@/lib/utils";
import paths from "@/shared/paths";
import { LogIn, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { BodyXs } from "../atoms/Typography";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

type UserDropdownProps = {
  className?: string;
  iconClassName?: string;
};

export default function UserDropdown({
  className,
  iconClassName,
}: UserDropdownProps) {
  const router = useRouter();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="none"
          aria-label="حساب کاربری"
          className={cn("p-3.5 text-muted-foreground", className)}
        >
          <User
            className={cn("h-5 w-5 box-content", iconClassName)}
            strokeWidth={1.8}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-44">
        <DropdownMenuItem
          className="px-2 py-2.5"
          onSelect={() => router.push(paths.account.index)}
        >
          <User className="text-muted-foreground" />
          <BodyXs>حساب کاربری</BodyXs>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="px-2 py-2.5"
          onSelect={() => router.push(paths.auth.index)}
        >
          <LogIn className="text-muted-foreground" />
          <BodyXs>ورود / ثبت نام</BodyXs>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
