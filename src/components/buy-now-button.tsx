import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const BUY_NOW_NOTICE = "Checkout is not connected yet.";

export function BuyNowNotice({ id, className }: { id?: string; className?: string }) {
  return (
    <p
      id={id}
      role="status"
      aria-live="polite"
      className={cn(
        "border border-border bg-muted px-3 py-2 text-xs text-muted-foreground",
        className,
      )}
    >
      {BUY_NOW_NOTICE}
    </p>
  );
}

type BuyNowButtonProps = {
  productName: string;
  size?: "card" | "detail";
  prominence?: "primary" | "outline";
  noticeOpen?: boolean;
  onToggleNotice?: () => void;
  noticeId?: string;
  className?: string;
};

export function BuyNowButton({
  productName,
  size = "card",
  prominence = "outline",
  noticeOpen,
  onToggleNotice,
  noticeId,
  className,
}: BuyNowButtonProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const generatedId = useId();
  const controlled = noticeOpen !== undefined && onToggleNotice !== undefined;
  const isOpen = controlled ? noticeOpen : internalOpen;
  const resolvedNoticeId = noticeId ?? generatedId;

  function handleClick() {
    if (controlled) {
      onToggleNotice();
    } else {
      setInternalOpen(true);
    }
  }

  const button = (
    <Button
      type="button"
      variant={prominence === "primary" ? "default" : "outline"}
      onClick={handleClick}
      aria-label={`Buy now — ${productName}`}
      aria-expanded={isOpen}
      aria-describedby={isOpen ? resolvedNoticeId : undefined}
      className={cn(
        "rounded-none uppercase tracking-wider",
        size === "detail" ? "h-12 px-8" : "h-10 text-xs",
        prominence === "outline" &&
          "border-foreground bg-background text-foreground hover:bg-foreground hover:text-background",
        className,
      )}
    >
      Buy now
    </Button>
  );

  if (controlled) return button;

  return (
    <div className="flex flex-col gap-2">
      {button}
      {isOpen ? <BuyNowNotice id={resolvedNoticeId} /> : null}
    </div>
  );
}