import { LoaderCircle } from "lucide-react";

export function Loading() {
  return (
    <div className="flex items-center justify-center">
      <LoaderCircle className="size-20 animate-spin text-teal-700" />
    </div>
  );
}