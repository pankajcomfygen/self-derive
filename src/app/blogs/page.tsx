import { PageHero } from "@/components/PageHero";
import { PostCard } from "@/components/sections/Extras";
import { posts } from "@/data/blogs";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

const page = pages.blogs;
export const metadata = pageMetadata(page);

export default function BlogsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Travel Blog", href: page.path }]} title={page.h1} text="Useful reading before a drive from Dehradun Airport, Rishikesh or Dehradun." />
      <ul className="container-x section-y grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <li key={p.slug}>
            <PostCard post={p} heading="h2" />
          </li>
        ))}
      </ul>
    </>
  );
}
