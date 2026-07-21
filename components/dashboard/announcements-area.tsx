import { Megaphone } from "lucide-react";
import type { Announcement } from "@/types/portal";
import { cn } from "@/lib/utils";

type AnnouncementsAreaProps = {
  announcements: Announcement[];
};

export function AnnouncementsArea({ announcements }: AnnouncementsAreaProps) {
  if (announcements.length === 0) return null;

  return (
    <section
      className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8"
      aria-label="お知らせ"
    >
      <div className="space-y-2">
        {announcements.map((announcement) => (
          <div
            key={announcement.id}
            className={cn(
              "rounded-xl border px-4 py-3.5",
              announcement.isHighlighted
                ? "border-sky-200 bg-sky-50"
                : "border-sky-100/80 bg-white",
            )}
          >
            <div className="flex items-start gap-3">
              <Megaphone
                className={cn(
                  "mt-0.5 h-4 w-4 shrink-0",
                  announcement.isHighlighted
                    ? "text-sky-600"
                    : "text-slate-400",
                )}
                aria-hidden="true"
              />
              <div>
                <h2 className="text-sm font-medium text-slate-800">
                  {announcement.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed whitespace-pre-wrap text-slate-500">
                  {announcement.body}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
