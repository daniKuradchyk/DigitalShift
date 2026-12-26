# Análisis gratuito (Qubelia Labs)

Cuestionario de 10 pasos con puntuación determinista, informe en pantalla y descarga en PDF. El PDF por correo es opcional.

## Flujo

- UI: `src/app/labs/analisis-gratis/page.tsx` + `AuditWizard.tsx`
- Lógica: `src/lib/labs/audit.ts`
- API: `POST /api/labs/analisis-gratis/submit`
- PDF: `@react-pdf/renderer`

## Qué guarda ahora

1. Inserta el informe completo en `free_audit_submissions`
2. Si el usuario deja email/datos de contacto, crea o actualiza un lead en `leads` para que aparezca en la intranet
3. Envía el PDF por email si `LABS_AUDIT_EMAIL_ENABLED=true`. La página lee la misma variable: sin ella no ofrece el envío y el último paso pasa a ser una petición de contacto. Al cambiarla hay que volver a desplegar, porque la página se genera de antemano

El aviso interno sale siempre que haya email de contacto, también si esa persona ya estaba en `leads`.

Si la base de datos falla, o sus consultas no terminan en 5 segundos en total, y hay email de contacto, el aviso interno sale igualmente y advierte de que el lead puede no estar en el CRM. Solo devuelve error si no se ha guardado el informe y tampoco sale ese aviso.

## Variables de entorno

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `LABS_AUDIT_EMAIL_ENABLED`
- `RESEND_API_KEY`
- `CONTACT_FROM`
- `LEAD_NOTIFICATION_TO`

## SQL (Supabase)

```sql
create table if not exists public.free_audit_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  vertical text not null,
  goal text not null,
  answers jsonb not null,
  scores jsonb not null,
  report jsonb not null,
  company_name text,
  contact_name text,
  email text,
  website text,
  phone text,
  consent boolean default false,
  source text default 'labs',
  user_agent text
);

alter table public.free_audit_submissions enable row level security;

create policy "no_public_select" on public.free_audit_submissions
  for select
  using (false);
```

## Requisito CRM

La tabla `leads` debe existir en el mismo proyecto Supabase. El submit del análisis gratuito la usa para reflejar el contacto dentro de la intranet con fuente `analisis-gratis`.
