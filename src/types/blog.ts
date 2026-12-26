export interface PostTable {
  caption: string;
  head: string[];
  rows: string[][];
}

export interface PostSection {
  title: string;
  body: string[];
  /** Se pinta debajo de los párrafos del apartado. */
  table?: PostTable;
}

export interface PostSource {
  label: string;
  href: string;
}

export interface PostAuthor {
  name: string;
  url: string;
}

export interface PostFaq {
  q: string;
  a: string;
}

export interface PostCta {
  label: string;
  href: string;
  text: string;
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  h1: string;
  date: string;
  /** Solo cuando cambia el contenido: se enseña en la página y va al sitemap. */
  updated?: string;
  author: PostAuthor;
  tags: string[];
  intro: string;
  sections: PostSection[];
  faqs: PostFaq[];
  /** De dónde sale cada cifra ajena. */
  sources?: PostSource[];
  cta?: PostCta;
}

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  h1: string;
  date: string;
  updated?: string;
  author: PostAuthor;
  tags: string[];
}
