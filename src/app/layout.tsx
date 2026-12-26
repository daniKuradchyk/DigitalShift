import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono, Newsreader } from "next/font/google";
import GoogleTagManagerLoader from "@/components/analytics/GoogleTagManagerLoader";
import LazyCookieBanner from "@/components/cookies/LazyCookieBanner";
import { CookieConsentProvider } from "@/components/cookies/CookieConsentProvider";
import { THEME_BOOT } from "@/components/experience/themes";
import JsonLd from "@/components/marketing/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { BASE_URL, SITE_NAME, openGraphImage, titleTemplate } from "@/lib/seo";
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
  ".xp-svc,.xp-svc__sticky{position:relative!important;height:auto!important}.xp-svc__list{margin-block:2rem!important}.xp-svc__list li{position:relative!important;width:auto!important;height:auto!important;overflow:visible!important;clip-path:none!important;white-space:normal!important;opacity:1!important}" +
  ".xp-nav[data-overlay]{position:relative!important}.xp-nav__menu,.xp-theme{display:none!important}";

const DESCRIPTION =
  "Empresa de software a medida en Sevilla: aplicaciones internas, CRM, integraciones y automatización. Alcance, plazo y precio cerrados antes de empezar.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: titleTemplate(),
  description: DESCRIPTION,
  icons: {
    icon: [
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: SITE_NAME,
    description: DESCRIPTION,
    url: BASE_URL,
    siteName: SITE_NAME,
    images: openGraphImage(),
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: DESCRIPTION,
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
  return (
    // data-theme lo corrige el script de <head> antes de pintar (elección guardada
    // o preferencia del sistema); por eso React no debe avisar si difiere.
    <html
      lang="es"
      data-theme="dia"
      data-scroll-behavior="smooth" // al cambiar de página se sube de golpe, sin recorrerla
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
        {/* En papel tampoco: si no, faltaría lo que aún no se ha recorrido. */}
        <style media="print">{NO_SCRIPT_CSS}</style>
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
          <JsonLd id="ld-empresa" data={[organizationJsonLd(), websiteJsonLd()]} />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
