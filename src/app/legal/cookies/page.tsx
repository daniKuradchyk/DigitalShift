import type { Metadata } from "next";
import StaticPageFrame from "@/components/marketing/StaticPageFrame";
import { CONTACT } from "@/config/contact";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Política de cookies de Qubelia",
  description: "Qué guarda la web de Qubelia en tu navegador, qué cookies de analítica usa si las aceptas y cómo cambiar tu decisión.",
  path: "/legal/cookies",
});

const cardClass = "py-8 first:pt-0 last:pb-0";

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Inicio", url: canonical("/") },
  { name: "Política de cookies", url: canonical("/legal/cookies") },
]);

export default function Cookies() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    <StaticPageFrame
      breadcrumbs={[
        { label: "Inicio", href: "/" },
        { label: "Legal", href: "/legal/cookies" },
        { label: "Cookies" },
      ]}
      eyebrow="Cookies"
      title="Política de cookies"
      description="Aquí explicamos qué cookies se utilizan en el sitio, para qué sirven, cómo se recaba el consentimiento y cómo puedes revisar o cambiar tus preferencias."
      aside={
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">Gestión</p>
          <div className="mt-4 space-y-2 text-sm leading-relaxed text-soft">
            <p>Las cookies de analítica solo se activan con tu permiso.</p>
            <p>Contacto: {CONTACT.email}</p>
          </div>
        </>
      }
    >
      <div className="divide-y divide-line">
        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">1. Qué son las cookies</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Las cookies son pequeños archivos que se almacenan en tu dispositivo cuando visitas una página web. Permiten recordar preferencias, mantener sesiones y obtener información técnica sobre el uso del sitio.
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">2. Tipos de cookies utilizadas</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Sin tu permiso, la web no usa ninguna cookie. Las de analítica son de Google Analytics y solo se activan si las aceptas.
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">3. Lo que se guarda en tu navegador</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Tu decisión sobre las cookies y el tema, de día o de noche, se guardan en el almacenamiento de tu navegador. Solo recuerdan lo que has elegido, así que no requieren consentimiento previo.
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">4. Cookies de analítica</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Si las aceptas, cargamos Google Analytics con Google Tag Manager para saber cuántas visitas hay y qué páginas se leen. Google recibe esos datos. Usa dos cookies, _ga y _ga_CQ4PGTB0KS, que distinguen un navegador de otro y duran dos años como máximo. Para retirar el permiso y borrarlas, pulsa «Configurar cookies» al pie de cualquier página y elige «Rechazar».
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">5. Gestión del consentimiento</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Puedes aceptar, rechazar o reconfigurar las cookies no necesarias desde el banner y desde el enlace permanente de preferencias de cookies disponible en el sitio. La revocación del consentimiento no afecta a la licitud del tratamiento previo.
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">6. Configuración en el navegador</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            También puedes bloquear o eliminar cookies desde la configuración de tu navegador. Si borras los datos de la web, volverá a preguntarte.
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">7. Contacto y actualizaciones</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Esta política puede actualizarse para reflejar cambios funcionales, técnicos o normativos. Para cualquier duda relacionada con cookies o privacidad puedes escribir a {CONTACT.email}.
          </p>
        </section>
      </div>
    </StaticPageFrame>
    </>
  );
}
