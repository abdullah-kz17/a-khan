import { Breadcrumbs } from "@/components/ui";

/** Simple, readable layout for legal pages. */
export default function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <Breadcrumbs items={[{ name: title, href: path }]} />
      <article className="container-custom max-w-3xl py-12 md:py-16">
        <h1 className="text-4xl md:text-5xl">{title}</h1>
        <p className="mt-3 text-slate-600">Last updated: {updated}</p>
        <div className="prose-clinic mt-8">{children}</div>
      </article>
    </>
  );
}
