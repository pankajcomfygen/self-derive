import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookButton } from "@/components/BookButton";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageHero";
import { BtnArrow } from "@/components/SectionHead";
import { Bullets } from "@/components/sections/About";
import { formatDate, postBySlug, posts } from "@/data/blogs";
import { pageMetadata } from "@/lib/seo";
import { brand, siteUrl } from "@/lib/site";

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  if (!post) notFound();
  return pageMetadata({ path: `/blogs/${post.slug}`, title: post.title, description: post.description, type: "article" });
}

export default async function PostPage({ params }: PageProps<"/blogs/[slug]">) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${siteUrl}${post.image}`,
    datePublished: post.date,
    author: { "@type": "Organization", name: brand.name, url: `${siteUrl}/` },
    publisher: { "@id": `${siteUrl}/#business` },
    mainEntityOfPage: `${siteUrl}/blogs/${post.slug}`,
  };

  return (
    <article className="container-x pt-8 pb-20 sm:pt-12 sm:pb-28">
      <JsonLd data={articleLd} />
      <Breadcrumbs crumbs={[{ label: "Travel Blog", href: "/blogs" }, { label: post.title, href: `/blogs/${post.slug}` }]} />
      <header className="mt-10 max-w-4xl">
        <h1 className="h2">{post.title}</h1>
        <p className="mt-5 text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
      </header>
      <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand sm:aspect-[21/9]">
        <Image src={post.image} alt={post.alt} fill sizes="(min-width: 1376px) 1300px, 100vw" preload fetchPriority="high" className="object-cover" />
      </div>
      <div className="mx-auto mt-12 max-w-2xl">
        <p className="text-xl leading-relaxed text-navy-900">{post.intro}</p>
        {post.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="h3">{s.heading}</h2>
            <div className="mt-4 space-y-4 text-[17px] leading-[1.75] text-muted">
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.list && <Bullets items={s.list} />}
            </div>
          </section>
        ))}
        <aside className="mt-14 rounded-[1.75rem] bg-white p-7 ring-1 ring-line">
          <h2 className="h3">Planning this drive?</h2>
          <ul className="mt-4">
            {post.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="inline-flex min-h-11 items-center font-semibold text-navy-950 underline underline-offset-4">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
          <BookButton className="btn-flame mt-4">
            Enquire about a car
            <BtnArrow />
          </BookButton>
        </aside>
      </div>
    </article>
  );
}
