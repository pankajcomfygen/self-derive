import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, type Crumb } from "@/lib/seo";

export function Breadcrumbs({ crumbs, dark = false }: { crumbs: Crumb[]; dark?: boolean }) {
  const all = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb">
      <JsonLd data={breadcrumbLd(all)} />
      <ol className={`flex flex-wrap items-center gap-x-2 text-sm ${dark ? "text-white/75" : "text-muted"}`}>
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page" className={dark ? "text-white" : "text-navy-950"}>
                {c.label}
              </span>
            ) : (
              <Link href={c.href} className="inline-flex min-h-8 items-center underline-offset-4 hover:underline">
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type Props = { crumbs: Crumb[]; title: string; text: string; image?: { src: string; alt: string; position?: string }; children?: ReactNode };

/** Inner-page hero with breadcrumbs, the page's single H1, a lead and calls to action. */
export function PageHero({ crumbs, title, text, image, children }: Props) {
  return (
    <section className="pt-3 sm:pt-4">
      <div className={`panel relative isolate overflow-hidden bg-navy-950 text-white ${image ? "" : "pb-2"}`}>
        {image && (
          <div className="absolute inset-0 -z-10">
            <div data-parallax="8" className="absolute inset-x-0 -inset-y-[5%]">
              <Image src={image.src} alt={image.alt} fill sizes="100vw" preload fetchPriority="high" className="object-cover" style={{ objectPosition: image.position }} />
            </div>
            <div className="absolute inset-0 bg-navy-950/70 md:bg-transparent md:bg-[linear-gradient(90deg,rgb(12_26_38/0.94)_0%,rgb(12_26_38/0.72)_48%,rgb(12_26_38/0.15)_85%)]" />
          </div>
        )}
        <div className={`container-x pt-8 sm:pt-10 ${image ? "pb-16 sm:pb-20 lg:pb-24" : "pb-12 sm:pb-16"}`}>
          <Breadcrumbs crumbs={crumbs} dark />
          <h1 className="mt-10 max-w-4xl font-display text-[clamp(2.4rem,10vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:mt-14 sm:text-6xl lg:text-7xl">
            <span className="line-mask" style={{ "--line-delay": "60ms" } as CSSProperties}>
              <span>{title}</span>
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{text}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
