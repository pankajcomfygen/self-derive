import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page Not Found | Dehradun Airport Self Drive" };

export default function NotFound() {
  return (
    <section className="container-x section-y min-h-[60vh]">
      <h1 className="h2 max-w-3xl">This road does not go through</h1>
      <p className="lead mt-5 max-w-xl">The page may have moved or the address may be mistyped. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-flame">Go to the homepage</Link>
        <Link href="/our-cars" className="btn-outline">See our cars</Link>
        <Link href="/contact-us" className="btn-outline">Contact us</Link>
      </div>
    </section>
  );
}
