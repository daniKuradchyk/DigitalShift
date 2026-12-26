/**
 * Reglas de una candidatura. Las usan el formulario y la API, para que los dos
 * pidan lo mismo y digan lo mismo.
 */

export const CV_MAX_MB = 4;
/** Netlify corta las peticiones de más de 6 MB y las pasa en base64, que ocupa un tercio más. */
export const CV_MAX_BYTES = CV_MAX_MB * 1024 * 1024;
export const MESSAGE_MAX = 3000;

export type ApplicationField = "name" | "email" | "link" | "cv" | "message" | "privacyRead";
export type ApplicationErrors = Partial<Record<ApplicationField, string>>;

type CvFile = { name: string; type: string; size: number };

export type ApplicationInput = {
  name: string;
  email: string;
  link: string;
  message: string;
  cv: CvFile | null;
  privacyRead: boolean;
};

/** La regla del navegador para un campo de correo, y además un punto en el dominio. */
const EMAIL = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)+$/i;

/** Admite «github.com/ana» sin el https:// delante. Devuelve null si no es una dirección web, o si son dos. */
export function parseLink(value: string): string | null {
  if (/\s/.test(value)) return null;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`);
    const web = url.protocol === "https:" || url.protocol === "http:";
    return web && url.hostname.includes(".") && !url.username ? url.href : null;
  } catch {
    return null;
  }
}

export function checkCv(file: CvFile): string | undefined {
  if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) return "Tiene que ser un PDF";
  if (file.size === 0) return "Está vacío. Vuelve a elegirlo";
  if (file.size > CV_MAX_BYTES) return `Pesa demasiado: el máximo son ${CV_MAX_MB} MB`;
}

export function checkApplication(input: ApplicationInput): ApplicationErrors {
  const errors: ApplicationErrors = {};
  if (!input.name) errors.name = "Obligatorio";
  if (!input.email) errors.email = "Obligatorio";
  else if (!EMAIL.test(input.email)) errors.email = "Correo no válido";
  if (input.link && !parseLink(input.link)) errors.link = /\s/.test(input.link) ? "Pon un solo enlace" : "Enlace no válido";
  const cv = input.cv && checkCv(input.cv);
  if (cv) errors.cv = cv;
  if (!input.message) errors.message = "Obligatorio";
  else if (input.message.length > MESSAGE_MAX) {
    errors.message = `Máximo ${MESSAGE_MAX} caracteres: sobran ${input.message.length - MESSAGE_MAX}`;
  }
  if (!input.privacyRead) errors.privacyRead = "Marca que has leído la información sobre protección de datos.";
  return errors;
}
