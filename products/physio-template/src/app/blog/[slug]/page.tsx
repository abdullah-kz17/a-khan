import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BadgeCheck } from "lucide-react";
import { POSTS, getPost } from "@/content/posts";
import { getDoctor } from "@/content/clinic";
import { CONDITIONS } from "@/content/conditions";
import { SERVICES } from "@/content/services";
import { pageMeta } from "@/lib/seo";
import { articleSchema } from "@/lib/schema";
import { Breadcrumbs, ContentSections, CtaBand, FaqList, JsonLd, MedicalDisclaimer } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMeta({ title: post.metaTitle, description: post.metaDescription, path: `/blog/${post.slug}`, type: "article" });
}

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const author = getDoctor(post.authorSlug)!;
  const reviewer = getDoctor(post.reviewerSlug)!;
  const conditions = CONDITIONS.filter((c) => post.relatedConditions.includes(c.slug));
  const services = SERVICES.filter((s) => post.relatedServices.includes(s.slug));

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <Breadcrumbs items={[{ name: "Health Guides", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }]} />

      <article className="container-custom max-w-3xl py-12 md:py-16">
        <header>
          <h1 className="text-4xl leading-tight md:text-5xl">{post.title}</h1>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            <span>By <Link href={`/doctors/${author.slug}`} className="link">{author.name}</Link>, {author.credentials}</span>
            <span className="flex items-center gap-1"><BadgeCheck size={16} aria-hidden="true" className="text-brand-green" /> Medically reviewed by <Link href={`/doctors/${reviewer.slug}`} className="link">{reviewer.name}</Link></span>
            <span>Published <time dateTime={post.published}>{formatDate(post.published)}</time></span>
            {post.updated !== post.published && <span>Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></span>}
            <span>{post.readMinutes} min read</span>
          </div>
        </header>

        {post.image && (
          <div className="relative my-8 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image src={post.image} alt="" fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
          </div>
        )}

        <aside className="my-8 rounded-2xl border border-brand-green/20 bg-brand-green/5 p-6" aria-labelledby="takeaways">
          <h2 id="takeaways" className="text-xl">Key points</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-lg text-slate-700">
            {post.keyTakeaways.map((k) => <li key={k}>{k}</li>)}
          </ul>
        </aside>

        <div className="prose-clinic">
          <ContentSections sections={post.sections} />
        </div>

        <section className="mt-12">
          <h2 className="mb-6 text-2xl md:text-3xl">Questions</h2>
          <FaqList faqs={post.faqs} />
        </section>

        {(conditions.length > 0 || services.length > 0) && (
          <nav aria-label="Related pages" className="mt-12 rounded-2xl bg-brand-light p-6">
            <h2 className="text-xl">Related</h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {conditions.map((c) => <li key={c.slug}><Link href={`/conditions/${c.slug}`} className="link">{c.name}</Link></li>)}
              {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="link">{s.name}</Link></li>)}
            </ul>
          </nav>
        )}
        <MedicalDisclaimer />
      </article>
      <CtaBand />
    </>
  );
}
