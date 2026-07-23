import * as React from "react";
import { cn } from "@/lib/utils";
import { CaptionSm } from "@/shared/components/atoms/Typography";

function SizeSquare({
  className,
  size,
  checked,
}: {
  className?: string;
  size: string;
  checked?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex size-8 items-center justify-center rounded-[4px] border border-input transition-colors",
        checked &&
          "border-primary bg-primary text-primary-foreground",
        className
      )}
    >
      <CaptionSm className="text-inherit!">
        {size}
      </CaptionSm>
    </div>
  );
}

export { SizeSquare  };