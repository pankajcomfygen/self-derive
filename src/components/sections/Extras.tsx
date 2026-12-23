import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { BtnArrow, SectionHead } from "@/components/SectionHead";
import { formatDate, posts, type Post } from "@/data/blogs";
import type { Faq as FaqItem } from "@/data/faqs";
import { telHref, waHref } from "@/lib/site";

export function PostCard({ post, heading: Heading = "h3" }: { post: Post; heading?: "h2" | "h3" }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sand">
        <Image src={post.image} alt={post.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw" className="object-cover transition-transform duration-700 ease-snappy group-hover:scale-105" />
      </div>
      <Heading className="mt-5 font-display text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-balance text-navy-950">
        <Link href={`/blogs/${post.slug}`} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">
          {post.title}
        </Link>
      </Heading>
      <p className="mt-2 leading-relaxed text-muted">{post.excerpt}</p>
      <time dateTime={post.date} className="mt-3 block text-sm text-muted">
        {formatDate(post.date)}
      </time>
    </article>
  );
}

export function Blogs() {
  return (
    <section aria-labelledby="blogs-title" className="section-y">
      <div className="container-x">
        <SectionHead
          id="blogs-title"
          title="Before you hit the road"
          text="Short, practical guides for driving yourself around Uttarakhand."
          aside={
            <Link href="/blogs" className="btn-outline">
              Read the travel blog
              <BtnArrow />
            </Link>
          }
        />
        <ul data-stagger className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FaqList({ items, name }: { items: FaqItem[]; name: string }) {
  return (
    <div className="border-t border-line">
      {items.map((f, i) => (
        <details key={f.q} name={name} open={i === 0} className="group border-b border-line">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-lg leading-snug font-semibold tracking-[-0.02em] text-navy-950 sm:text-xl">{f.q}</h3>
            <span className="icon-btn size-10 bg-white text-navy-950 ring-1 ring-line group-open:rotate-45 group-open:bg-navy-950 group-open:text-white">
              <Icon name="plus" className="size-4" strokeWidth={2.2} />
            </span>
          </summary>
          <p className="pb-7 leading-relaxed text-muted sm:pr-16">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Faq({ title, items }: { title: string; items: FaqItem[] }) {
  return (
    <section aria-labelledby="faq-title" className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="faq-title" className="h2 lg:text-5xl">{title}</h2>
          <p className="lead mt-5">Need something specific? Ask us directly.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={waHref()} target="_blank" rel="noopener noreferrer" className="btn-wa">
              <Icon name="whatsapp" className="size-[18px]" /> WhatsApp
            </a>
            <a href={telHref} className="btn-outline">
              <Icon name="phone" className="size-4" /> Call
            </a>
          </div>
          <Link href="/faqs" className="mt-6 inline-flex min-h-11 items-center font-semibold text-navy-950 underline underline-offset-4">
            All car rental FAQs
          </Link>
        </Reveal>
        <FaqList items={items} name="faq" />
      </div>
    </section>
  );
}
