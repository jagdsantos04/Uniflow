import { BookOpenCheck } from "lucide-react";

export function Logo() {
  return (
    <span aria-label="UniFlow" className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
      <BookOpenCheck className="size-[18px]" aria-hidden="true" />
    </span>
  );
}
