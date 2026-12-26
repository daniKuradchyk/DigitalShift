import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono, Newsreader } from "next/font/google";
import GoogleTagManagerLoader from "@/components/analytics/GoogleTagManagerLoader";
import LazyCookieBanner from "@/components/cookies/LazyCookieBanner";
import { CookieConsentProvider } from "@/components/cookies/CookieConsentProvider";
import { THEME_BOOT } from "@/components/experience/themes";
import { CONTACT } from "@/config/contact";
import { organizationJsonLd, professionalServiceJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { BASE_URL, SITE_NAME, SITE_TAGLINE, openGraphImage, titleTemplate } from "@/lib/seo";
import "./globals.css";
import "./experience.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
  preload: true,
});

// Rótulos, cifras de figura y etiquetas.
const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
  preload: false,
});

// Titulares del tema Día (por defecto: se precarga).
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-newsreader",
  preload: true,
});

// Titulares del tema Noche. Variable en anchura: se usa al 114 %.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
  preload: false,
});

const NO_SCRIPT_CSS =
  ".xp-rise__w>span,.xp-fade{transform:none!important;opacity:1!important;animation:none!important}" +
  ".xp-mani__text span,.xp-method__steps li{opacity:1!important}" +
  ".xp-faq__a{grid-template-rows:1fr!important;visibility:visible!important}" +
  ".xp-cta__bg{clip-path:none!important}" +
  ".xp-half,.xp-half__in{min-height:0!important}.xp-half{padding-top:0!important}.xp-half__in{padding-block:5rem!important}.xp-name{height:auto!important}" +
  ".xp-nav__menu,.xp-theme{display:none!important}";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: titleTemplate(),
  description:
    "Ingeniería de software, web, automatización y sistemas internos a medida para empresas B2B españolas. Con IA cuando aporta, sin IA cuando no.",
  icons: {
    icon: [
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: SITE_NAME,
    description:
      "Ingeniería B2B en España. Software, web, automatización y sistemas internos a medida — con IA cuando aporta, sin IA cuando no.",
    url: BASE_URL,
    siteName: SITE_NAME,
    images: openGraphImage(),
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description:
      "Ingeniería B2B en España. Software, web, automatización y sistemas internos a medida — con IA cuando aporta, sin IA cuando no.",
    images: openGraphImage(),
  },
  alternates: { canonical: BASE_URL },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const socialLinks = [
    "https://www.linkedin.com/company/qubelia",
    "https://www.instagram.com/qubelia.tech",
    "https://github.com/daniKuradchyk",
  ];
  const org = organizationJsonLd({
    name: SITE_NAME,
    url: BASE_URL,
    logoUrl: `${BASE_URL}/brand/logo-qubelia-512.png`,
    sameAs: socialLinks,
  });
  const professionalService = professionalServiceJsonLd({
    name: SITE_NAME,
    url: BASE_URL,
    logoUrl: `${BASE_URL}/brand/logo-qubelia-512.png`,
    telephone: CONTACT.phone,
    address: {
      addressLocality: CONTACT.city,
      addressRegion: "Andalucía",
      addressCountry: CONTACT.country,
    },
    sameAs: socialLinks,
  });
  const site = websiteJsonLd({
    name: SITE_NAME,
    description: SITE_TAGLINE,
    url: BASE_URL,
  });

  return (
    // data-theme lo corrige el script de <head> antes de pintar (elección guardada
    // o preferencia del sistema); por eso React no debe avisar si difiere.
    <html
      lang="es"
      data-theme="dia"
      className={`${geist.variable} ${geistMono.variable} ${newsreader.variable} ${archivo.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        {/* El script de abajo lo corrige si el tema es Noche: por eso no se compara al hidratar. */}
        <meta name="theme-color" content="#f1f2f5" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        {/* Sin JavaScript no hay revelados ni acordeones: todo se enseña tal cual. */}
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <CookieConsentProvider>
          <GoogleTagManagerLoader />
          <a
            href="#contenido"
            className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 bg-page px-3 py-2 text-sm font-medium text-ink shadow"
          >
            Saltar al contenido
          </a>
          {children}
          <LazyCookieBanner />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalService) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(site) }} />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
