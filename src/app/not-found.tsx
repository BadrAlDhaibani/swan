import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { LogoMark } from "@/components/Logo";
import { BookingButtons } from "@/components/BookingButtons";

export const metadata: Metadata = {
  title: "Page Not Found",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container narrow className="text-center">
        <LogoMark className="mx-auto h-24 w-auto" />
        <p className="eyebrow mt-8 text-bronze">Error 404</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">This page has drifted away</h1>
        <div className="gold-rule mx-auto mt-6 w-24" aria-hidden="true" />
        <p className="mx-auto mt-6 max-w-md text-lg text-espresso-soft">
          The page you&apos;re looking for isn&apos;t here. Try the home page or our services and prices.
        </p>
        <div className="mt-8 flex justify-center gap-8">
          <Link href="/" className="eyebrow border-b border-gold pb-1 text-espresso hover:text-bronze">
            Home
          </Link>
          <Link href="/services/" className="eyebrow border-b border-gold pb-1 text-espresso hover:text-bronze">
            Services &amp; Prices
          </Link>
        </div>
        <BookingButtons className="mt-12" align="center" />
      </Container>
    </section>
  );
}
