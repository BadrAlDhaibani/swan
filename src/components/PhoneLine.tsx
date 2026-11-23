import { site } from "@/config/site";
import { telHref } from "@/lib/contact";
import { isSet } from "@/lib/placeholder";
import { Todo } from "./Todo";

/** The phone number as text (links to tel:), or a placeholder if not set. */
export function PhoneLine({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  if (!isSet(site.phone)) return <Todo label="phone number" dark={dark} />;
  return (
    <a href={telHref} className={`underline-offset-4 hover:underline ${className}`}>
      {site.phone}
    </a>
  );
}

export function EmailLine({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  if (!isSet(site.email)) return <Todo label="email address" dark={dark} />;
  return (
    <a href={`mailto:${site.email}`} className={`break-all underline-offset-4 hover:underline ${className}`}>
      {site.email}
    </a>
  );
}
