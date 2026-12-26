import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";
import FaqList from "@/components/marketing/FaqList";
import JsonLd from "@/components/marketing/JsonLd";
import Button from "@/components/common/Button";
import Container from "@/components/common/Container";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import { canonical, titleTemplate } from "@/lib/seo";
import { ORGANIZATION_ID, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { estimateReadingTime, formatDate, getPost, getRelatedPosts, posts } from "@/lib/posts";
import type { PostSection, PostTable } from "@/types/blog";

type Params = { slug: string };

export const revalidate = 86400;

export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = canonical(`/blog/${post.slug}`);

  return {
    // Con títulos largos omitimos el sufijo "| Qubelia" para no pasar de ~60 caracteres en SERP.
    title: post.title.length > 52 ? post.title : titleTemplate(post.title),
    description: post.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      authors: [post.author.name],
      tags: post.tags,
      publishedTime: post.date,
      modifiedTime: post.updated,
      // Sin `images`: Next usa el archivo opengraph-image.tsx de esta ruta, que genera
      // una tarjeta social propia por artículo. Si se fija aquí, se sobreescribe.
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

/** Ancla de cada apartado: sin tildes, nunca vacía y nunca repetida. */
function sectionIds(sections: PostSection[]) {
  const used = new Set<string>();
  return sections.map(({ title }) => {
    const base =
      title
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "apartado";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  });
}

/**
 * Si no cabe, se desplaza la tabla y no la página. El título se queda a la vista.
 * En móvil, con tres columnas o más, cada fila se apila y cada dato lleva su rótulo delante. Los `role` están para que
 * siga siendo una tabla para quien la oye: al cambiar `display`, el navegador deja de tratarla como tal.
 */
function SectionTable({ caption, head, rows }: PostTable) {
  const stack = (classes: string) => (head.length > 2 ? classes : "");

  return (
    <div role="region" aria-label={caption} tabIndex={0} className="mt-8 overflow-x-auto">
      <table
        role="table"
        className={`w-full border-collapse text-left text-[15px] leading-snug tabular-nums lining-nums ${stack("max-sm:block")}`}
      >
        <caption className={`pb-3 text-left text-sm text-mute ${stack("max-sm:block")}`}>
          <span className="sticky left-0 block w-fit max-w-[calc(100vw-2rem)]">{caption}</span>
        </caption>
        <thead role="rowgroup" className={stack("max-sm:sr-only")}>
          <tr role="row" className="border-t border-line-strong align-bottom text-xs text-mute">
            {head.map((cell) => (
              <th key={cell} role="columnheader" scope="col" className="min-w-20 py-3 pr-5 font-medium last:pr-0 sm:min-w-32 md:min-w-40">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className={stack("max-sm:block")}>
          {rows.map(([name, ...cells]) => (
            <tr
              key={name}
              role="row"
              className={`border-t border-line align-baseline first:border-line-strong ${stack("max-sm:block max-sm:py-4")}`}
            >
              <th
                role="rowheader"
                scope="row"
                className={`py-3.5 pr-5 font-medium text-ink ${stack("max-sm:block max-sm:p-0")}`}
              >
                {name}
              </th>
              {cells.map((cell, index) => (
                <td
                  key={index}
                  role="cell"
                  data-label={head[index + 1]}
                  className={`py-3.5 pr-5 text-soft last:pr-0 ${stack(
                    "max-sm:mt-2 max-sm:grid max-sm:grid-cols-[2fr_3fr] max-sm:gap-x-4 max-sm:p-0 max-sm:before:text-xs max-sm:before:leading-[1.7] max-sm:before:text-mute max-sm:before:content-[attr(data-label)]"
                  )}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = canonical(`/blog/${post.slug}`);
  const related = getRelatedPosts(post.slug, 3);
  const ids = sectionIds(post.sections);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.h1,
    description: post.description,
    mainEntityOfPage: url,
    url,
    image: [`${url}/opengraph-image`],
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "es",
    keywords: post.tags.join(", "),
  };

  const breadcrumbLd = breadcrumbJsonLd([
    { name: "Inicio", url: canonical("/") },
    { name: "Blog", url: canonical("/blog") },
    { name: post.h1, url },
  ]);

  return (
    <>
      <JsonLd id="ld-article" data={articleLd} />
      <JsonLd id="ld-article-breadcrumbs" data={breadcrumbLd} />
      <JsonLd id="ld-article-faqs" data={faqJsonLd(post.faqs)} />
      <Header />
      <main id="contenido" className="min-h-screen">
        {/* ── Cabecera del artículo ──────────────────────────────── */}
        <div className="border-b border-line bg-page">
          <Container className="pt-14 pb-14 sm:pt-16 sm:pb-16">
            <Breadcrumbs
              items={[
                { label: "Inicio", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: post.h1 },
              ]}
            />

            <div className="max-w-4xl">
              <ul className="mb-6 flex flex-wrap gap-x-4 gap-y-1">
                {post.tags.map((tag: string) => (
                  <li key={tag} className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                    {tag}
                  </li>
                ))}
              </ul>

              <h1 className="text-h1">{post.h1}</h1>

              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-soft">{post.intro}</p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-mute">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.updated ? (
                  <span>
                    Revisado el <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </span>
                ) : null}
                <span>{estimateReadingTime(post)} de lectura</span>
                <a
                  href={post.author.url}
                  className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
                >
                  {post.author.name}
                </a>
              </div>
            </div>
          </Container>
        </div>

        {/* ── Cuerpo ─────────────────────────────────────────────── */}
        <Container className="py-14 sm:py-16">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-14">
            <article className="min-w-0 max-w-prose">
              {/* Índice para pantallas pequeñas (en escritorio vive en el aside) */}
              <nav aria-label="Tabla de contenidos" className="mb-12 border-y border-line py-7 lg:hidden">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">
                  Contenidos
                </p>
                <ol className="mt-5 space-y-3">
                  {post.sections.map((section, index) => (
                    <li key={ids[index]} className="flex items-start gap-3">
                      <span className="flex-none pt-px text-xs font-medium tabular-nums text-faint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <a
                        href={`#${ids[index]}`}
                        className="text-sm leading-snug text-soft transition-colors hover:text-brand"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="divide-y divide-line">
                {post.sections.map((section, index) => (
                  <section
                    key={ids[index]}
                    id={ids[index]}
                    className="scroll-mt-24 py-10 first:pt-0"
                  >
                    <div className="mb-5 flex items-baseline gap-4">
                      <span aria-hidden className="flex-none select-none text-2xl font-light leading-none tabular-nums text-faint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-h3">{section.title}</h2>
                    </div>
                    <div className="space-y-4">
                      {section.body.map((item, itemIndex) => (
                        <p key={itemIndex} className="text-[16px] leading-relaxed text-soft">
                          {item}
                        </p>
                      ))}
                    </div>
                    {section.table ? <SectionTable {...section.table} /> : null}
                  </section>
                ))}
              </div>

              <section className="border-t border-line pt-10">
                <h2 className="mb-7 text-h3">Preguntas frecuentes</h2>
                <FaqList items={post.faqs} />
              </section>

              {post.sources ? (
                <section className="mt-14">
                  <h2 className="text-h3">Fuentes</h2>
                  <ul className="mt-6 space-y-2.5 text-sm leading-snug">
                    {post.sources.map((source) => (
                      <li key={source.href}>
                        <a
                          href={source.href}
                          rel="noopener"
                          className="text-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
                        >
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <div className="mt-14 border border-line bg-surface p-6 sm:p-8">
                <p className="section-tag">Próximo paso</p>
                <p className="mt-5 text-[15px] leading-relaxed text-soft">
                  {post.cta ? `${post.cta.text} ` : null}
                  La primera conversación son 30 minutos, sin coste. Respondemos en 24 horas laborables.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Button as="a" href="/#contacto" size="sm">
                    Pedir diagnóstico
                  </Button>
                  {post.cta ? (
                    <Link
                      href={post.cta.href}
                      className="text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-brand"
                    >
                      {post.cta.label}
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>

            {/* ── Barra lateral ────────────────────────────────────── */}
            <aside className="space-y-10 lg:sticky lg:top-24 lg:border-l lg:border-line lg:pl-8">
              <nav aria-label="En este artículo" className="hidden lg:block">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">
                  En este artículo
                </p>
                <ol className="mt-5 space-y-3">
                  {post.sections.map((section, index) => (
                    <li key={ids[index]} className="flex items-start gap-2.5">
                      <span className="flex-none pt-px text-[11px] font-medium tabular-nums text-faint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <a
                        href={`#${ids[index]}`}
                        className="text-xs leading-snug text-soft transition-colors hover:text-brand"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="hidden border-t border-line pt-7 lg:block">
                <p className="text-sm font-semibold text-ink">Cuéntanos qué proceso te frena</p>
                <p className="mt-2 text-xs leading-relaxed text-mute">
                  30 minutos, sin coste. Respuesta en 24 horas laborables.
                </p>
                <Link
                  href="/#contacto"
                  className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-brand"
                >
                  <span className="border-b border-line-strong transition-colors group-hover:border-brand">
                    Pedir diagnóstico
                  </span>
                  <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </Link>
              </div>

              {related.length > 0 ? (
                <div className="border-t border-line pt-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">
                    También te puede interesar
                  </p>
                  <ul className="mt-4 divide-y divide-line">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link href={`/blog/${item.slug}`} className="group block py-3.5">
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-mute">
                            {item.tags.slice(0, 1).join("")}
                          </span>
                          <span className="mt-1.5 block text-xs font-medium leading-snug text-ink transition-colors group-hover:text-brand">
                            {item.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
