import Link from "next/link";
import type { ReactNode } from "react";
import { isExternal } from "@/lib/booking";

type Props = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

/**
 * A link into the booking flow: our own /book/ page (client-side navigation)
 * or Square's booking site (opens in the same tab, Square's flow is mobile-ready).
 */
export function BookingLink({ href, className, children, onClick }: Props) {
  if (isExternal(href)) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
