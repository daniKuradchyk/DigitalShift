import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { CONTACT } from "@/config/contact";
import { fetchWithDbTimeout } from "@/lib/db-timeout";
import {
  sendCustomerLeadAcknowledgement,
  sendInternalLeadNotification,
} from "@/lib/email/lead-notifications";
import { isEmail } from "@/lib/utils";

type Payload = {
  name: string;
  email: string;
  phone?: string;
  objective: string;
  company?: string;
  budget?: string;
  website?: string;
  privacyAccepted?: boolean;
  topic?: string;
};

function isPhone(value: string) {
  return value.replace(/\D/g, "").length >= 7;
}

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRole) throw new Error("Missing Supabase env");
  return createClient(url, serviceRole, {
    auth: { persistSession: false },
    global: { fetch: fetchWithDbTimeout() },
  });
}

export async function POST(request: Request) {
  const data = (await request.json().catch(() => null)) as Payload | null;
  if (!data) {
    return NextResponse.json({ ok: false, message: "Formato inválido" }, { status: 400 });
  }

  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = data.name?.trim();
  const email = data.email?.trim().toLowerCase();
  const phone = data.phone?.trim() || null;
  const academy = data.topic === "academy";
  const objective = academy ? "Avisar cuando abra el curso de la academia." : data.objective?.trim();
  const company = data.company?.trim() || null;
  const budget = data.budget?.trim() || null;
  const privacyAccepted = data.privacyAccepted === true;

  if (!name || !email || !objective) {
    return NextResponse.json({ ok: false, message: "Faltan campos obligatorios" }, { status: 400 });
  }
  if ([name, email, phone, company, budget].some((v) => v && v.length > 200) || objective.length > 10000) {
    return NextResponse.json({ ok: false, message: "Texto demasiado largo" }, { status: 400 });
  }
  if (!isEmail(email)) {
    return NextResponse.json({ ok: false, message: "Email inválido" }, { status: 400 });
  }
  if (phone && !isPhone(phone)) {
    return NextResponse.json({ ok: false, message: "Teléfono inválido" }, { status: 400 });
  }
  if (!privacyAccepted) {
    return NextResponse.json(
      { ok: false, message: "Debes aceptar la política de privacidad" },
      { status: 400 }
    );
  }

  let stored = true;
  try {
    const supabase = getSupabase();
    const { error } = await supabase.from("leads").insert([
      {
        nombre: name,
        email,
        telefono: phone,
        empresa: company,
        presupuesto: budget,
        mensaje: objective,
        estado: "nuevo",
        score: "medio",
        fuente: academy ? "academia" : "web",
      },
    ]);

    if (error) throw error;
  } catch (error: unknown) {
    // Los errores de Supabase (PostgrestError) no son instancias de Error:
    // serializamos para no perder code/message/details en el log.
    const message =
      error instanceof Error ? error.message : JSON.stringify(error, Object.getOwnPropertyNames(Object(error)));
    console.error("[contact] Supabase error:", message);
    stored = false;
  }

  const emailPayload = {
    source: academy ? ("academy" as const) : ("contact" as const),
    name,
    email,
    phone,
    company,
    budget,
    objective,
    storageFailed: !stored,
  };

  // Aunque el CRM falle (p. ej. base de datos pausada), intentamos el aviso
  // interno igualmente: el email pasa a ser la única copia del lead.
  const emailResults = await Promise.allSettled([
    sendInternalLeadNotification(emailPayload),
    sendCustomerLeadAcknowledgement(emailPayload),
  ]);

  for (const result of emailResults) {
    if (result.status === "rejected") {
      const message = result.reason instanceof Error ? result.reason.message : String(result.reason);
      console.error("[contact] Lead email error:", message);
    }
  }

  const internalEmailSent = emailResults[0].status === "fulfilled" && emailResults[0].value === true;

  // Solo devolvemos error si el lead se ha perdido de verdad: ni CRM ni email.
  if (!stored && !internalEmailSent) {
    return NextResponse.json(
      { ok: false, message: `No se ha podido guardar. Inténtalo de nuevo o escríbenos a ${CONTACT.email}.` },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
