import { createHash } from "node:crypto";
import { CONTACT } from "@/config/contact";
import {
  escapeHtml,
  getResendClient,
  getSenderAddress,
  renderEmailShell,
  sendViaResend,
} from "./lead-notifications";

export type JobApplication = {
  name: string;
  email: string;
  link: string | null;
  message: string;
  cv: { filename: string; contentBase64: string } | null;
};

/** Da para subir el PDF más grande y deja contestar antes de que Netlify corte la petición (40 s). */
const SEND_TIMEOUT_MS = 20_000;

/**
 * Manda la candidatura al buzón de Qubelia y a ninguno más: así hay un solo sitio donde borrarla.
 * Es la única copia. No se guarda en la base, así que si devuelve `false` o falla, quien la envía
 * tiene que saberlo.
 */
export async function sendJobApplication(application: JobApplication) {
  const resend = getResendClient();
  if (!resend) {
    console.error("[careers] Candidatura sin enviar: falta RESEND_API_KEY");
    return false;
  }

  const { name, email, link, message, cv } = application;
  const details: Array<[string, string]> = [
    ["Nombre", name],
    ["Email", email],
    ["Enlace", link ?? "No facilitado"],
    ["Currículum", cv ? "Adjunto en PDF" : "No adjunta"],
    ["Privacidad", "Marcó que había leído la información"],
  ];
  const reminder = `Contesta a este correo para escribir a ${name}.${cv ? " El PDF viene de fuera: ábrelo en el navegador." : ""} Si la descartas, borra este mensaje${cv ? " y su PDF" : ""}, también de la papelera, y guarda aparte, sin usarlo, solo lo que la ley obliga a bloquear (nombre, fecha y motivo). Si puede encajar más adelante, haz lo mismo como tarde a los doce meses: es lo que dice la política de privacidad.`;
  const rows = details
    .map(([label, value]) => {
      const text = escapeHtml(value);
      return `
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #E4E6EA;font-size:13px;font-weight:600;color:#63666D;width:120px;">${label}</td>
          <td style="padding:10px 0;border-bottom:1px solid #E4E6EA;font-size:14px;color:#101014;word-break:break-word;">${label === "Enlace" && link ? `<a href="${text}" style="color:#2C4BC4;">${text}</a>` : text}</td>
        </tr>`;
    })
    .join("");

  await sendViaResend(
    resend,
    {
      from: getSenderAddress(),
      to: CONTACT.email,
      replyTo: email,
      subject: `Candidatura - ${name}`,
      text: [...details.map(([label, value]) => `${label}: ${value}`), "", message, "", reminder].join("\n"),
      html: renderEmailShell({
        eyebrow: "Trabaja con nosotros",
        title: "Ha llegado una candidatura",
        intro: `${name} quiere trabajar en Qubelia.`,
        bodyHtml: `
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${rows}</table>
          <p style="margin:24px 0 0;color:#101014;white-space:pre-line;word-break:break-word;">${escapeHtml(message)}</p>`,
        footerHtml: escapeHtml(reminder),
      }),
      attachments: cv
        ? [{ filename: cv.filename, content: cv.contentBase64, contentType: "application/pdf" }]
        : undefined,
    },
    {
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
      // Si se cae la conexión y se reenvía la misma candidatura, Resend no manda otro correo.
      idempotencyKey: createHash("sha256").update(JSON.stringify(application)).digest("hex"),
    }
  );
  return true;
}
