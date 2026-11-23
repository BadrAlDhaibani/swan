import { site } from "@/config/site";
import { isSet } from "@/lib/placeholder";
import { Todo } from "./Todo";

export function HoursList({ dark = false }: { dark?: boolean }) {
  const anySet = site.hours.some((h) => isSet(h.time));

  if (!anySet) {
    return <Todo label="opening hours" dark={dark} />;
  }

  return (
    <dl className="space-y-2">
      {site.hours.map((h) => (
        <div key={h.days} className="flex items-baseline justify-between gap-6">
          <dt>{h.days}</dt>
          <dd className="text-right">{isSet(h.time) ? h.time : <Todo label="hours" dark={dark} />}</dd>
        </div>
      ))}
    </dl>
  );
}
