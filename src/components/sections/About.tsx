import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { BtnArrow } from "@/components/SectionHead";

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-relaxed text-navy-900">
          <Icon name="checkCircle" className="mt-0.5 size-5 text-flame-700" /> <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

type SplitProps = { title: string; image: { src: string; alt: string }; children: ReactNode; link?: { label: string; href: string }; flip?: boolean };

/** Photo beside copy. The photo is uncovered as it scrolls in, then drifts slightly. */
export function Split({ title, image, children, link, flip = false }: SplitProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-20">
      <Reveal variant="clip" className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand">
          <div data-parallax="8" className="absolute inset-x-0 -inset-y-[6%]">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </Reveal>
      <Reveal delay={100} className="min-w-0">
        <h2 className="h2 lg:text-5xl">{title}</h2>
        <div className="mt-5 space-y-5 text-[17px] leading-relaxed text-muted">{children}</div>
        {link && (
          <Link href={link.href} className="btn-navy mt-8">
            {link.label}
            <BtnArrow />
          </Link>
        )}
      </Reveal>
    </div>
  );
}
