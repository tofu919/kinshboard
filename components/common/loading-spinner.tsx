import { Loader2 } from "lucide-react";

export function LoadingSpinner({ message = "読み込み中..." }: { message?: string }) {
  return (
    <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 text-gray-500">
      <Loader2 className="h-8 w-8 animate-spin text-sky-500" aria-hidden="true" />
      <p className="text-sm">{message}</p>
    </div>
  );
}
