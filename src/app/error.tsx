"use client";

import { brand, telHref } from "@/lib/site";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="container-x section-y min-h-[60vh]">
      <h1 className="h2 max-w-3xl">This page did not load</h1>
      <p className="lead mt-5 max-w-xl">Please try again. If you need a car soon, call us on {brand.phoneDisplay}.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn-flame">Try again</button>
        <a href={telHref} className="btn-outline">Call us</a>
      </div>
    </section>
  );
}
