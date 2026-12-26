import type { Metadata } from "next";
import StaticPageFrame from "@/components/marketing/StaticPageFrame";
import { CONTACT } from "@/config/contact";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata, canonical } from "@/lib/seo";

export const revalidate = 86400;

export const metadata: Metadata = buildMetadata({
  title: "Política de privacidad de Qubelia",
  description: "Tratamiento de datos personales, bases jurídicas, plazos de conservación y ejercicio de derechos ARCO en Qubelia conforme al RGPD y la LOPDGDD.",
  path: "/legal/privacidad",
});

const cardClass = "py-8 first:pt-0 last:pb-0";

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Inicio", url: canonical("/") },
  { name: "Política de privacidad", url: canonical("/legal/privacidad") },
]);

export default function Privacidad() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    <StaticPageFrame
      breadcrumbs={[
        { label: "Inicio", href: "/" },
        { label: "Legal", href: "/legal/privacidad" },
        { label: "Privacidad" },
      ]}
      eyebrow="Privacidad"
      title="Política de privacidad"
      description="Esta política explica qué datos personales tratamos, con qué fines, cuál es la base jurídica de cada tratamiento y cómo puedes ejercer tus derechos."
      aside={
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mute">Responsable</p>
          <div className="mt-4 space-y-2 text-sm leading-relaxed text-soft">
            <p>Daniil Kuradchik Pekarskaya · Qubelia</p>
            <p>{CONTACT.email}</p>
            <p>{CONTACT.phone}</p>
            <p>Atención en materia de privacidad desde Sevilla, España.</p>
          </div>
        </>
      }
    >
      <div className="divide-y divide-line">
        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">1. Responsable del tratamiento</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            El responsable del tratamiento es Daniil Kuradchik Pekarskaya, que opera como Qubelia, con domicilio en {CONTACT.address}. Para cualquier cuestión relacionada con datos personales puedes escribir a {CONTACT.email}.
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">2. Datos, finalidades y bases jurídicas</h2>
          <div className="mt-4 space-y-5 text-sm leading-relaxed text-soft">
            <div>
              <h3 className="font-semibold text-ink">Formulario de contacto y solicitudes</h3>
              <p className="mt-2">
                Tratamos tu nombre, tu correo, lo que nos cuentas en el mensaje y, si los indicas, tu teléfono, tu empresa, tu presupuesto y tu plazo para responder consultas y gestionar posibles relaciones precontractuales. La base jurídica es el consentimiento y, en su caso, la aplicación de medidas precontractuales.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ink">Aviso de apertura de la academia</h3>
              <p className="mt-2">
                Si nos pides que te avisemos cuando abra un curso, tratamos tu nombre y tu correo solo para eso. La base jurídica es tu consentimiento, que puedes retirar cuando quieras escribiendo a {CONTACT.email}.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ink">Análisis gratuito</h3>
              <p className="mt-2">
                Al ver el resultado guardamos tus respuestas, la puntuación, el informe y qué navegador usas. Tu nombre, tu correo, tu empresa, tu web y tu teléfono solo los guardamos si nos los dejas, y los usamos para responderte. La base jurídica es el consentimiento y, en su caso, la aplicación de medidas precontractuales.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ink">Avisos de error en la calculadora de IRPF</h3>
              <p className="mt-2">
                Guardamos lo que nos cuentas, la página y qué navegador usas. Tu nombre y tu correo, solo si nos los dejas, y los usamos para contestarte. La base jurídica es el consentimiento.
              </p>
              <p className="mt-2">
                Para frenar los envíos en cadena, este formulario y el análisis gratuito usan también tu dirección IP, por nuestro interés legítimo en evitar abusos. No la guardamos con lo que envías.
              </p>
            </div>
            <div id="candidaturas" className="scroll-mt-28">
              <h3 className="font-semibold text-ink">Candidaturas</h3>
              <p className="mt-2">
                Si nos envías una candidatura, tratamos tu nombre, tu correo, tu mensaje y, si los añades, un enlace y tu currículum. Los usamos para valorar si encajas en Qubelia y, si es así, escribirte. La base jurídica es la aplicación de medidas precontractuales a petición tuya.
              </p>
              <p className="mt-2">
                Si creemos que puedes encajar más adelante, guardamos la candidatura hasta el plazo máximo del apartado 3. En ese caso, la base jurídica es nuestro interés legítimo en poder escribirte si surge algo para ti.
              </p>
              <p className="mt-2">
                Sin los campos obligatorios no podemos valorarla. La lee una persona: no hay decisiones automatizadas ni perfiles. No incluyas datos que no hacen falta, como el DNI, una foto o información sobre tu salud.
              </p>
              <p className="mt-2">
                Para frenar los envíos en cadena usamos también tu dirección IP, por nuestro interés legítimo en evitar abusos. No la guardamos con la candidatura.
              </p>
              <p className="mt-2 text-ink">
                Puedes oponerte en cualquier momento a que guardemos tu candidatura. Escríbenos a {CONTACT.email} y la borraremos.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ink">Gestión de clientes y facturación</h3>
              <p className="mt-2">
                Tratamos datos identificativos, de contacto y de facturación necesarios para prestar el servicio, emitir facturas y cumplir obligaciones fiscales y contables. La base jurídica es la ejecución del contrato y el cumplimiento de obligaciones legales.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ink">Analítica y mejora del sitio</h3>
              <p className="mt-2">
                Si aceptas las cookies de analítica, medimos el uso del sitio con Google Analytics. Google recibe esos datos. El detalle está en la política de cookies.
              </p>
            </div>
          </div>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">3. Plazos de conservación</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-soft">
            <li>Consultas, solicitudes, análisis gratuitos y avisos de error: mientras se tramitan y durante el plazo necesario para atender posibles responsabilidades.</li>
            <li>Avisos de la academia: hasta que te avisemos o nos pidas que borremos tus datos. El servicio que envía el correo conserva su propia copia hasta 30 días.</li>
            <li>Candidaturas: las que descartamos, las borramos. Las que pueden encajar más adelante, las guardamos doce meses como máximo desde que las recibimos. El servicio que envía el correo conserva su propia copia hasta 30 días. Solo queda bloqueado lo que exija la ley.</li>
            <li>Datos de clientes y facturación: durante la relación contractual y los plazos legales exigibles.</li>
            <li>Analítica o marketing: hasta la retirada del consentimiento o la expiración del plazo configurado para la herramienta correspondiente.</li>
          </ul>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">4. Destinatarios y encargados</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Los datos solo se comunican a administraciones públicas, entidades financieras o proveedores necesarios para la prestación del servicio cuando exista base legal o contractual para ello. En esos casos, Qubelia formaliza los encargos de tratamiento exigidos por la normativa aplicable.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Lo que envías por los formularios pasa por nuestros encargados del tratamiento: Netlify (alojamiento de la web), Supabase (base de datos, en Irlanda), Resend (envío del correo) y Hostinger (buzón de correo). Los avisos de contacto, de análisis gratuito y de la academia llegan también a un buzón de Gmail, de Google. Las candidaturas no se guardan en la base de datos: nos llegan por correo electrónico y no las cedemos a nadie más, salvo obligación legal.
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">5. Transferencias internacionales</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Si se utilizan proveedores ubicados fuera del Espacio Económico Europeo, se adoptarán las garantías adecuadas previstas por el RGPD, como cláusulas contractuales tipo o mecanismos equivalentes.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Netlify y Resend tratan en Estados Unidos lo que nos envías por los formularios, y Google puede tratar allí los avisos que llegan a Gmail. Las tres empresas están adheridas al Marco de Privacidad de Datos UE-EE. UU., que la Comisión Europea considera adecuado, y sus contratos prevén además cláusulas contractuales tipo. Puedes pedirnos una copia de esas garantías en {CONTACT.email}.
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">6. Derechos de las personas interesadas</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación, portabilidad y retirada del consentimiento escribiendo a {CONTACT.email}. Si consideras que el tratamiento no es correcto, puedes presentar reclamación ante la Agencia Española de Protección de Datos.
          </p>
        </section>

        <section className={cardClass}>
          <h2 className="text-xl font-semibold tracking-tight text-ink">7. Seguridad y actualizaciones</h2>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            Qubelia aplica medidas técnicas y organizativas razonables para proteger la confidencialidad, integridad y disponibilidad de los datos personales. Esta política puede actualizarse si cambian la normativa o los tratamientos realizados.
          </p>
        </section>
      </div>
    </StaticPageFrame>
    </>
  );
}
