import { NextResponse } from "next/server";
import { CONTACT } from "@/config/contact";
import { CV_MAX_BYTES, checkApplication, parseLink } from "@/lib/careers";
import { sendJobApplication } from "@/lib/email/job-application";

const fail = (message: string, status: number) => NextResponse.json({ ok: false, message }, { status });
const byEmail = `Escríbenos a ${CONTACT.email}.`;

/* Freno a los envíos en cadena: la cuota de correo es la misma que avisa de los clientes. */
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

const clientIp = (request: Request) =>
  request.headers.get("x-nf-client-connection-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";

function tooMany(ip: string) {
  if (!ip) return false;
  const since = Date.now() - WINDOW_MS;
  for (const [key, times] of recent) if (!(times[times.length - 1] >= since)) recent.delete(key);
  const times = (recent.get(ip) ?? []).filter((t) => t >= since);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, Date.now()]);
  return false;
}

/** Candidaturas de «Trabaja con nosotros»: se validan y se envían por correo; no se guardan en la base. */
export async function POST(request: Request) {
  // Un formulario con fichero no pasa por el control previo de CORS: otra web podría enviarlo.
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail("Origen no permitido", 403);
  // Un PDF que no cabe se rechaza antes de leerlo entero.
  if (Number(request.headers.get("content-length")) > CV_MAX_BYTES + 100_000) {
    return fail(`El currículum pesa demasiado. ${byEmail}`, 413);
  }
  const form = await request.formData().catch(() => null);
  if (!form) return fail("Formato inválido", 400);

  const line = (name: string, max: number) => String(form.get(name) ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  // Trampa para bots. Se contesta con un error: si la rellenó un gestor de contraseñas, la persona se entera.
  if (line("website", 10)) return fail(`No se ha podido enviar. ${byEmail}`, 400);

  const file = form.get("cv");
  const cv = file instanceof File && file.name ? file : null; // sin elegir, llega sin nombre
  const input = {
    name: line("name", 120),
    email: line("email", 254).toLowerCase(),
    link: line("link", 500),
    message: String(form.get("message") ?? "").replace(/\r\n?/g, "\n").trim(),
    cv,
    privacyRead: form.has("privacyRead"),
  };
  const errors = checkApplication(input);
  if (Object.keys(errors).length > 0) return NextResponse.json({ ok: false, message: "Revisa los datos.", errors }, { status: 400 });

  const content = cv ? Buffer.from(await cv.arrayBuffer()) : null;
  // La extensión la pone quien envía: el contenido dice si de verdad es un PDF.
  if (content && !content.subarray(0, 1024).includes("%PDF-")) {
    return NextResponse.json({ ok: false, message: "El currículum no es un PDF válido.", errors: { cv: "No es un PDF válido" } }, { status: 400 });
  }

  const ip = clientIp(request);
  if (tooMany(ip)) return fail(`Demasiados envíos seguidos. ${byEmail}`, 429);

  const sent = await sendJobApplication({
    name: input.name,
    email: input.email,
    link: input.link ? parseLink(input.link) : null,
    message: input.message,
    cv: content && { filename: `CV ${input.name}.pdf`.normalize("NFC").replace(/[^\p{L}\p{M}\p{N} .-]/gu, ""), contentBase64: content.toString("base64") },
  }).catch((error: unknown) => {
    console.error("[careers] No se pudo enviar la candidatura:", error instanceof Error ? error.message : String(error));
    return false;
  });

  if (sent) return NextResponse.json({ ok: true });
  recent.get(ip)?.pop(); // si falla el correo, el intento no gasta cupo
  return fail(`No se ha podido enviar. Inténtalo de nuevo o escríbenos a ${CONTACT.email}.`, 502);
}
