import Link from "next/link";
import Image from "next/image";
import { POSTS } from "@/content/posts";
import { getDoctor } from "@/content/clinic";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, CtaBand, PageHero } from "@/components/ui";

export const metadata = pageMeta({
  title: "Health Guides by Our Physiotherapists",
  description:
    "Practical guides on back pain, frozen shoulder, recovery times and choosing between physiotherapy and chiropractic, by DPT physiotherapists in Lahore.",
  path: "/blog",
});

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPage() {
  const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <PageHero eyebrow="Health guides" title="Guides from our physiotherapists" intro="Clear, practical advice written and medically reviewed by our DPT doctors." />
      <Breadcrumbs items={[{ name: "Health Guides", href: "/blog" }]} />
      <section className="section-padding">
        <div className="container-custom grid gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <article key={p.slug} className="card flex flex-col overflow-hidden p-0">
              {p.image && (
                <div className="relative aspect-[16/9]">
                  <Image src={p.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm text-slate-600">
                  <time dateTime={p.published}>{formatDate(p.published)}</time> · {p.readMinutes} min read · By {getDoctor(p.authorSlug)?.name}
                </p>
                <h2 className="mt-2 text-2xl">
                  <Link href={`/blog/${p.slug}`} className="hover:text-brand-green">{p.title}</Link>
                </h2>
                <p className="mt-3 flex-1 leading-relaxed text-slate-600">{p.excerpt}</p>
                <Link href={`/blog/${p.slug}`} className="link mt-4" aria-label={`Read: ${p.title}`}>Read guide</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
