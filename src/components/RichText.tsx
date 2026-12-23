type Part = { text: string; href?: string };

/** Renders JSON text segments; segments with an href become links. */
export function RichText({ parts, linkClassName = "font-semibold text-navy-700 underline underline-offset-4 hover:text-navy-900" }: { parts: Part[]; linkClassName?: string }) {
  return (
    <>
      {parts.map((p, i) =>
        p.href ? (
          <a key={i} href={p.href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
            {p.text}
          </a>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}
