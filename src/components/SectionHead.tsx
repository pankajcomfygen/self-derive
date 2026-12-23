import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";

/** Renders `text`, setting its last occurrence of `accent` in the serif-italic accent face. */
export function Headline({ text, accent, accentClassName = "" }: { text: string; accent?: string; accentClassName?: string }) {
  const at = accent ? text.lastIndexOf(accent) : -1;
  if (!accent || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className={`accent ${accentClassName}`}>{accent}</span>
      {text.slice(at + accent.length)}
    </>
  );
}

/** Arrow badge that sits at the end of a pill button and turns on hover. */
export function BtnArrow({ icon = "arrow" }: { icon?: string }) {
  return (
    <span className="btn-arrow" aria-hidden="true">
      <Icon name={icon} className="size-4" strokeWidth={2} />
    </span>
  );
}

type HeadProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  accent?: string;
  text?: string;
  /** Extra content placed opposite the heading on wide screens (filters, buttons, rating…). */
  aside?: ReactNode;
  dark?: boolean;
  /** Allow a longer measure for long headlines. */
  wide?: boolean;
  className?: string;
  titleClassName?: string;
};

/** Eyebrow + display headline (+ optional lead and aside) used to open every section. */
export function SectionHead({ id, eyebrow, title, accent, text, aside, dark = false, wide = false, className = "", titleClassName = "" }: HeadProps) {
  return (
    <div className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${className}`}>
      <Reveal className={wide ? "max-w-5xl" : "max-w-3xl"}>
        {eyebrow && <p className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</p>}
        <h2 id={id} className={`h2 ${eyebrow ? "mt-5" : ""} ${dark ? "text-white" : ""} ${titleClassName}`}>
          <Headline text={title} accent={accent} accentClassName={dark ? "text-flame-400" : ""} />
        </h2>
        {text && <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? "text-white/75" : "text-muted"}`}>{text}</p>}
      </Reveal>
      {aside && (
        <Reveal delay={120} className="lg:shrink-0">
          {aside}
        </Reveal>
      )}
    </div>
  );
}
