import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import credits from "@/data/image-credits.json";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

const page = pages.credits;
export const metadata = pageMetadata({ ...page, index: false });

export default function CreditsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Image Credits", href: page.path }]} title={page.h1} text="Location photos come from Wikimedia Commons. They were resized and compressed, and may be cropped on the page. Each stays under its original licence." />
      <ul className="container-x section-y grid gap-x-10 md:grid-cols-2">
        {Object.entries(credits).map(([src, c]) => (
          <li key={src} className="flex gap-4 border-t border-line py-5">
            <Image src={src} alt="" width={96} height={72} className="h-18 w-24 shrink-0 rounded-xl object-cover" />
            <p className="min-w-0 text-[15px] leading-relaxed text-muted">
              <a href={c.source} target="_blank" rel="noopener noreferrer" className="font-semibold break-words text-navy-950 underline underline-offset-4">
                {c.title}
              </a>
              <br />
              {c.author},{" "}
              {c.licenseUrl ? (
                <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {c.license}
                </a>
              ) : (
                c.license
              )}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
