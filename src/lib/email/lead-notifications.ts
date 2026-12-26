import { Resend } from "resend";
import { absoluteUrl } from "@/lib/urls";

export type LeadNotificationSource = "contact" | "free_audit" | "academy";

export type LeadNotificationPayload = {
  source: LeadNotificationSource;
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  budget?: string | null;
  objective?: string | null;
  /** true si no consta que el lead se guardara en el CRM (fallo o plazo agotado): este email puede ser la única copia. */
  storageFailed?: boolean;
};

type CustomerEmailOptions = {
  attachment?: {
    filename: string;
    contentBase64: string;
  } | null;
};

export function escapeHtml(value?: string | null) {
  return (value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeEmail(value?: string | null) {
  return value?.trim().toLowerCase() || "";
}

function splitRecipients(value?: string | null) {
  return (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export async function sendViaResend(
  resend: Resend,
  payload: Parameters<typeof resend.emails.send>[0],
  /** `signal` no está en los tipos de Resend, pero su cliente pasa las opciones tal cual a `fetch`. */
  options?: NonNullable<Parameters<typeof resend.emails.send>[1]> & { signal?: AbortSignal }
) {
  const result = await resend.emails.send(payload, options);

  if (result.error) {
    throw new Error(result.error.message || "Resend no pudo enviar el correo.");
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[email] resend accepted", {
      id: result.data?.id ?? null,
      to: payload.to,
      subject: payload.subject,
    });
  }

  return result;
}

export function getSenderAddress() {
  return process.env.CONTACT_FROM ?? "Qubelia <onboarding@resend.dev>";
}

function getInternalRecipients() {
  const configured =
    process.env.LEAD_NOTIFICATION_TO ??
    process.env.CONTACT_TO ??
    process.env.ADMIN_EMAIL ??
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ??
    "";

  return splitRecipients(configured);
}

function getSupportEmail() {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hola@qubelia.es";
}

function getSupportPhone() {
  return process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+34 674 569 372";
}

function getCrmUrl() {
  const raw = process.env.QUBELIA_CRM_URL?.trim();
  return raw ? raw.replace(/\/+$/, "") : null;
}

function getLogoUrl() {
  return absoluteUrl("/brand/logo-qubelia-512-dark.png");
}

/** Lo que cambia en los correos según de dónde viene el contacto. */
const COPY: Record<LeadNotificationSource, { label: string; subject: string; title: string; intro: string }> = {
  contact: {
    label: "Formulario de contacto",
    subject: "Hemos recibido tu solicitud - Qubelia",
    title: "Hemos recibido tu solicitud",
    intro: "hemos recibido correctamente tu solicitud.",
  },
  free_audit: {
    label: "Análisis gratuito",
    subject: "Hemos recibido tu análisis gratuito - Qubelia",
    title: "Hemos recibido tu análisis",
    intro: "hemos recibido correctamente tu análisis gratuito.",
  },
  academy: {
    label: "Academia, aviso de apertura",
    subject: "Te avisaremos cuando abra el curso - Qubelia",
    title: "Te avisaremos cuando abra el curso",
    intro: "hemos apuntado tu correo para escribirte cuando abra «Desarrollar con agentes de IA».",
  },
};

export function renderEmailShell(input: {
  eyebrow: string;
  title: string;
  intro: string;
  bodyHtml: string;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  footerHtml?: string | null;
}) {
  const logoUrl = getLogoUrl();
  const ctaHtml =
    input.ctaLabel && input.ctaHref
      ? `
        <tr>
          <td style="padding: 0 32px 8px;">
            <a href="${escapeHtml(input.ctaHref)}" style="display:inline-block;background:#101014;color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;padding:13px 22px;border-radius:2px;">
              ${escapeHtml(input.ctaLabel)}
            </a>
          </td>
        </tr>
      `
      : "";

  const footerHtml = input.footerHtml
    ? `<tr><td style="padding: 8px 32px 32px; color:#63666D; font-size:13px; line-height:1.6;">${input.footerHtml}</td></tr>`
    : "";

  return `
    <!doctype html>
    <html lang="es">
      <body style="margin:0;padding:0;background:#F5F6F8;color:#101014;font-family:Arial,Helvetica,sans-serif;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F6F8;padding:24px 12px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:680px;background:#ffffff;border:1px solid #E4E6EA;border-radius:4px;overflow:hidden;">
                <tr>
                  <td style="padding:28px 32px;background:#101014;">
                    <img src="${escapeHtml(logoUrl)}" alt="Qubelia" style="display:block;height:36px;width:auto;max-width:200px;" />
                    <div style="margin-top:16px;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(255,255,255,0.55);font-weight:600;">
                      ${escapeHtml(input.eyebrow)}
                    </div>
                    <div style="margin-top:10px;font-size:28px;line-height:1.2;font-weight:600;color:#ffffff;">
                      ${escapeHtml(input.title)}
                    </div>
                    <div style="margin-top:10px;font-size:15px;line-height:1.7;color:rgba(255,255,255,0.72);">
                      ${escapeHtml(input.intro)}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:28px 32px 20px;color:#3D4046;font-size:15px;line-height:1.7;">
                    ${input.bodyHtml}
                  </td>
                </tr>
                ${ctaHtml}
                ${footerHtml}
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

const ACADEMY_NOTE =
  "Solo pide que le escribamos cuando abra el curso. No le escribas por otra cosa y, cuando le avises, borra sus datos.";

function renderInternalLeadEmail(payload: LeadNotificationPayload) {
  const crmUrl = getCrmUrl();
  const academy = payload.source === "academy";
  const details = [
    ["Fuente", COPY[payload.source].label],
    ["Nombre", payload.name],
    ["Email", payload.email],
    ["Teléfono", payload.phone || "No facilitado"],
    ["Empresa", payload.company || "No facilitada"],
    ["Presupuesto", payload.budget || "Sin rango"],
    ["Objetivo", payload.objective || "Sin detalle adicional"],
  ];

  const rows = details
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #E4E6EA;font-size:13px;font-weight:600;color:#63666D;width:160px;">${escapeHtml(label)}</td>
          <td style="padding:10px 0;border-bottom:1px solid #E4E6EA;font-size:14px;color:#101014;">${escapeHtml(value)}</td>
        </tr>
      `
    )
    .join("");

  const storageWarningHtml = payload.storageFailed
    ? `
      <div style="margin:0 0 18px;padding:14px 16px;border:1px solid #E8C9CB;background:#F7E4E5;border-radius:2px;color:#B4232B;font-size:14px;font-weight:600;">
        ⚠ No consta que este lead se guardara en el CRM (la base de datos falló o tardó demasiado). Búscalo por su email y, si no está o le faltan datos, regístralo a mano: este correo puede ser la única copia.
      </div>
    `
    : "";

  return {
    subject: `${payload.storageFailed ? "⚠ " : ""}${academy ? "Academia" : "Nuevo lead"} - ${payload.name}`,
    text: [
      payload.storageFailed
        ? "AVISO: no consta que este lead se guardara en el CRM (la base de datos falló o tardó demasiado). Búscalo por su email y, si no está o le faltan datos, regístralo a mano: este correo puede ser la única copia."
        : "",
      academy ? ACADEMY_NOTE : "Nuevo lead recibido en Qubelia.",
      `Fuente: ${COPY[payload.source].label}`,
      `Nombre: ${payload.name}`,
      `Email: ${payload.email}`,
      `Teléfono: ${payload.phone || "No facilitado"}`,
      `Empresa: ${payload.company || "No facilitada"}`,
      `Presupuesto: ${payload.budget || "Sin rango"}`,
      `Objetivo: ${payload.objective || "Sin detalle adicional"}`,
      crmUrl ? `CRM: ${crmUrl}/admin/leads` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    html: renderEmailShell({
      eyebrow: academy ? "Academia" : "Nuevo lead",
      title: academy ? "Un aviso más para la academia" : "Ha entrado un nuevo lead",
      intro: academy
        ? ACADEMY_NOTE
        : "Se ha registrado una nueva solicitud comercial y ya está disponible para seguimiento.",
      bodyHtml: `
        ${storageWarningHtml}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${rows}
        </table>
      `,
      ctaLabel: crmUrl ? "Abrir CRM" : null,
      ctaHref: crmUrl ? `${crmUrl}/admin/leads` : null,
      footerHtml: academy
        ? null
        : "Recomendación operativa: revisar el lead, asignar owner y programar el primer contacto cuanto antes.",
    }),
  };
}

function renderCustomerLeadEmail(
  payload: LeadNotificationPayload,
  options?: CustomerEmailOptions
) {
  const supportEmail = getSupportEmail();
  const supportPhone = getSupportPhone();
  const siteUrl = absoluteUrl("/");
  const copy = COPY[payload.source];
  const intro = `Hola ${payload.name}, ${copy.intro}`;

  if (payload.source === "academy") {
    const use = "Solo usaremos tu correo para eso. Si cambias de idea, responde a este mensaje y borramos tus datos.";
    return {
      subject: copy.subject,
      text: [intro, use, `Contacto: ${supportEmail} | ${supportPhone}`, `Web: ${siteUrl}`].join("\n"),
      html: renderEmailShell({
        eyebrow: "Academia",
        title: copy.title,
        intro,
        bodyHtml: `<p style="margin:0;">${use}</p>`,
        ctaLabel: "Ver el temario",
        ctaHref: absoluteUrl("/academia"),
        footerHtml: "Recibes este correo porque nos has pedido el aviso en qubelia.es.",
      }),
    };
  }

  const attachmentLine =
    options?.attachment && payload.source === "free_audit"
      ? "<p style=\"margin:0 0 16px;\">Adjuntamos tu informe en PDF para que puedas revisarlo con calma.</p>"
      : "";

  const bodyHtml = `
    <p style="margin:0 0 16px;">Te respondemos en 24 horas laborables.</p>
    ${attachmentLine}
    <div style="margin:24px 0;padding:18px 20px;border:1px solid #E4E6EA;background:#F5F6F8;border-radius:2px;">
      <div style="font-size:12px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#2C4BC4;">Qué puedes esperar ahora</div>
      <ul style="margin:12px 0 0 18px;padding:0;color:#3D4046;">
        <li style="margin:0 0 8px;">Leemos lo que nos cuentas.</li>
        <li style="margin:0 0 8px;">Te escribimos o te llamamos para aclarar lo que falte.</li>
        <li style="margin:0;">Si encaja, hablamos 30 minutos, sin coste. Si no, te lo decimos.</li>
      </ul>
    </div>
    <p style="margin:0 0 8px;">Si quieres añadir algo, responde a este correo.</p>
    <p style="margin:0;"><strong>Email:</strong> ${escapeHtml(supportEmail)}<br /><strong>Teléfono:</strong> ${escapeHtml(supportPhone)}</p>
  `;

  return {
    subject: copy.subject,
    text: [
      intro,
      "Te respondemos en 24 horas laborables.",
      options?.attachment && payload.source === "free_audit"
        ? "Adjuntamos tu informe en PDF."
        : "",
      `Contacto: ${supportEmail} | ${supportPhone}`,
      `Web: ${siteUrl}`,
    ]
      .filter(Boolean)
      .join("\n"),
    html: renderEmailShell({
      eyebrow: "Solicitud recibida",
      title: copy.title,
      intro,
      bodyHtml,
      ctaLabel: "Visitar Qubelia",
      ctaHref: siteUrl,
      footerHtml:
        "Recibes este correo porque nos has dejado tus datos en qubelia.es.",
    }),
  };
}

export async function sendInternalLeadNotification(payload: LeadNotificationPayload) {
  const resend = getResendClient();
  const recipients = getInternalRecipients();
  if (!resend || recipients.length === 0) {
    console.warn(
      `[email] Notificación interna omitida: ${!resend ? "falta RESEND_API_KEY" : "sin destinatarios (LEAD_NOTIFICATION_TO/CONTACT_TO)"}`
    );
    return false;
  }

  const content = renderInternalLeadEmail(payload);

  const email = { ...content, from: getSenderAddress(), to: recipients };
  // Si la dirección tiene una errata, Resend rechaza el aviso entero: se repite sin ella, que ya va escrita en el texto.
  await sendViaResend(resend, { ...email, replyTo: normalizeEmail(payload.email) || undefined }).catch(() =>
    sendViaResend(resend, email)
  );

  return true;
}

export async function sendCustomerLeadAcknowledgement(
  payload: LeadNotificationPayload,
  options?: CustomerEmailOptions
) {
  const resend = getResendClient();
  const recipient = normalizeEmail(payload.email);
  if (!resend || !recipient) {
    console.warn(
      `[email] Acuse al cliente omitido: ${!resend ? "falta RESEND_API_KEY" : "email de cliente vacío"}`
    );
    return false;
  }

  const content = renderCustomerLeadEmail(payload, options);

  await sendViaResend(resend, {
    from: getSenderAddress(),
    to: [recipient],
    subject: content.subject,
    text: content.text,
    html: content.html,
    attachments: options?.attachment
      ? [
          {
            filename: options.attachment.filename,
            content: options.attachment.contentBase64,
          },
        ]
      : undefined,
    replyTo: getSupportEmail(),
  });

  return true;
}
