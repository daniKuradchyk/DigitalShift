import type { QuickInput } from "./engine";

export const HOURLY_RATE = 80; // €/h
export const PM_PCT = 0.10;
export const CONTINGENCY_PCT = 0.12;

export const PROJECT_TYPES: Record<string, { label: string; baseHours: number; description: string }> = {
  "herramienta-interna":  { label: "Herramienta interna",         baseHours: 120, description: "Panel de gestión para equipos internos" },
  "portal-clientes":      { label: "Portal de clientes",                        baseHours: 180, description: "Acceso seguro para clientes con datos propios" },
  "dashboard-operativo":  { label: "Panel de datos",               baseHours: 130, description: "Métricas e indicadores en tiempo real" },
  "gestion-procesos":     { label: "Gestión de procesos",            baseHours: 200, description: "Flujos de trabajo, aprobaciones y tareas automáticas" },
  "marketplace":          { label: "Marketplace (varios vendedores)",                               baseHours: 360, description: "Plataforma con múltiples vendedores y compradores" },
  "plataforma-saas":      { label: "Programa por suscripción (SaaS)",                           baseHours: 420, description: "Un producto para muchas empresas, por suscripción" },
  "app-web-corporativa":  { label: "Aplicación web a medida",             baseHours: 200, description: "Aplicación con reglas de negocio complejas" },
  "ecommerce-custom":     { label: "Tienda online a medida",        baseHours: 280, description: "Tienda online con personalizaciones avanzadas" },
  "app-movil":            { label: "App para iPhone y Android",                 baseHours: 320, description: "Aplicación nativa o híbrida multiplataforma" },
  "api-backend":          { label: "Conexión entre programas",              baseHours: 100, description: "Conecta unos programas con otros" },
  "plataforma-ia":        { label: "Plataforma con IA",        baseHours: 280, description: "Modelos de IA y automatización avanzada" },
};

export type ModuleLevel = "none" | "basic" | "medium" | "advanced";

export interface ModuleDef {
  id: string;
  label: string;
  section: string;
  hours: Record<ModuleLevel, number>;
  description?: string;
}

export const MODULES: ModuleDef[] = [
  // Auth & Usuarios
  { id: "auth-basic",       label: "Entrada con correo y contraseña",   section: "Acceso",  hours: { none: 0, basic: 16, medium: 28, advanced: 48  }, description: "Alta, entrada y recuperar la contraseña" },
  { id: "auth-social",      label: "Entrada con Google u otra cuenta",      section: "Acceso",  hours: { none: 0, basic: 12, medium: 20, advanced: 32  } },
  { id: "auth-2fa",         label: "Autenticación de dos factores",        section: "Acceso",  hours: { none: 0, basic: 16, medium: 24, advanced: 36  } },
  { id: "rbac",             label: "Roles y permisos",              section: "Acceso",  hours: { none: 0, basic: 20, medium: 40, advanced: 72  }, description: "Qué puede ver y hacer cada persona" },

  // Datos y CRUD
  { id: "crud-basic",       label: "Fichas: crear, ver, cambiar y borrar",             section: "Datos",          hours: { none: 0, basic: 24, medium: 48, advanced: 88  } },
  { id: "search-filter",    label: "Búsqueda y filtros",                   section: "Datos",          hours: { none: 0, basic: 16, medium: 32, advanced: 56  } },
  { id: "import-export",    label: "Importación / exportación",            section: "Datos",          hours: { none: 0, basic: 16, medium: 28, advanced: 48  }, description: "CSV, Excel, JSON" },
  { id: "file-upload",      label: "Gestión de archivos",                  section: "Datos",          hours: { none: 0, basic: 12, medium: 24, advanced: 40  } },

  // Lógica de negocio
  { id: "workflow",         label: "Flujos de trabajo / aprobaciones",     section: "Lógica",         hours: { none: 0, basic: 32, medium: 64, advanced: 120 } },
  { id: "notifications",    label: "Avisos por correo, móvil o SMS",  section: "Lógica",         hours: { none: 0, basic: 16, medium: 32, advanced: 56  } },
  { id: "scheduling",       label: "Planificación / calendario / citas",   section: "Lógica",         hours: { none: 0, basic: 24, medium: 48, advanced: 80  } },
  { id: "billing",          label: "Facturación y pagos",                  section: "Lógica",         hours: { none: 0, basic: 32, medium: 64, advanced: 100 }, description: "Stripe, Redsys, suscripciones" },
  { id: "reporting",        label: "Informes y exportación a PDF",         section: "Lógica",         hours: { none: 0, basic: 20, medium: 40, advanced: 64  } },

  // Dashboards & UI
  { id: "charts",           label: "Gráficos e indicadores (KPIs)",        section: "Pantallas",    hours: { none: 0, basic: 16, medium: 32, advanced: 56  } },
  { id: "maps",             label: "Mapas y geolocalización",              section: "Pantallas",    hours: { none: 0, basic: 20, medium: 40, advanced: 64  } },
  { id: "realtime",         label: "Datos que cambian solos en pantalla",       section: "Pantallas",    hours: { none: 0, basic: 24, medium: 40, advanced: 64  }, description: "Lo que cambia otra persona se ve al momento" },
  { id: "drag-drop",        label: "Arrastrar y soltar, editores visuales",       section: "Pantallas",    hours: { none: 0, basic: 20, medium: 40, advanced: 72  } },

  // Integraciones externas
  { id: "erp-crm",          label: "Conector ERP / CRM",                   section: "Integraciones", hours: { none: 0, basic: 32, medium: 60, advanced: 100 }, description: "SAP, Salesforce, HubSpot, Odoo…" },
  { id: "payment-gateway",  label: "Pasarela de pago",                     section: "Integraciones", hours: { none: 0, basic: 20, medium: 36, advanced: 56  } },
  { id: "email-service",    label: "Correos automáticos",      section: "Integraciones", hours: { none: 0, basic: 8,  medium: 16, advanced: 28  } },
  { id: "third-party-api",  label: "Conexión con otro programa",           section: "Integraciones", hours: { none: 0, basic: 20, medium: 40, advanced: 64  } },

  // IA y automatización
  { id: "llm-chat",         label: "Asistente que responde con IA",          section: "IA",            hours: { none: 0, basic: 32, medium: 64, advanced: 120 } },
  { id: "doc-processing",   label: "Sacar datos de documentos", section: "IA",            hours: { none: 0, basic: 24, medium: 56, advanced: 100 } },
  { id: "ml-model",         label: "Modelo de predicción / clasificación", section: "IA",            hours: { none: 0, basic: 40, medium: 80, advanced: 160 } },

  // Mobile
  { id: "mobile-ios",       label: "App iOS nativa",                       section: "Móvil",        hours: { none: 0, basic: 80, medium: 160, advanced: 280 } },
  { id: "mobile-android",   label: "App Android nativa",                   section: "Móvil",        hours: { none: 0, basic: 80, medium: 160, advanced: 280 } },
  { id: "push-notifications",label: "Avisos en el móvil",            section: "Móvil",        hours: { none: 0, basic: 16, medium: 28, advanced: 44  } },

  // Admin y soporte
  { id: "admin-panel",      label: "Panel de administración",              section: "Administración",         hours: { none: 0, basic: 32, medium: 56, advanced: 96  } },
  { id: "audit-log",        label: "Historial: quién hizo qué y cuándo",      section: "Administración",         hours: { none: 0, basic: 16, medium: 28, advanced: 48  } },
  { id: "multi-tenant",     label: "Varias empresas en el mismo programa",    section: "Administración",         hours: { none: 0, basic: 40, medium: 80, advanced: 140 } },
  { id: "i18n",             label: "Varios idiomas",          section: "Administración",         hours: { none: 0, basic: 16, medium: 28, advanced: 44  } },
];

export const COMPLEXITY_MULTIPLIERS: Record<string, { label: string; mult: number; description: string }> = {
  simple:  { label: "Simple",   mult: 0.80, description: "Pocas reglas y pasos seguidos" },
  medium:  { label: "Media",    mult: 1.00, description: "Algunas reglas y excepciones" },
  high:    { label: "Compleja", mult: 1.35, description: "Muchas reglas, como descuentos por cliente o varias aprobaciones" },
};

export const USERS_SCALE_MULTIPLIERS: Record<string, { label: string; mult: number }> = {
  tiny:    { label: "Menos de 50 usuarios",     mult: 1.00 },
  small:   { label: "De 50 a 500 usuarios",   mult: 1.05 },
  medium:  { label: "De 500 a 5.000 usuarios",   mult: 1.12 },
  large:   { label: "Más de 5.000 usuarios",     mult: 1.25 },
};

export const DESIGN_LEVELS: Record<string, { label: string; frontendMult: number; extraHours: number; description: string }> = {
  basic:    { label: "Funcional",     frontendMult: 0.80, extraHours: 0,  description: "Pantallas claras, sin diseño propio" },
  standard: { label: "Estándar",      frontendMult: 1.00, extraHours: 0,  description: "Diseño cuidado con sistema de componentes" },
  premium:  { label: "Muy elaborado",  frontendMult: 1.30, extraHours: 56, description: "Investigación con usuarios, animaciones y sistema de diseño" },
};

export const QA_LEVELS: Record<string, { label: string; pct: number; description: string }> = {
  basic:     { label: "Básico",              pct: 0.08, description: "Pruebas a mano en lo más delicado" },
  thorough:  { label: "Completo",            pct: 0.15, description: "Pruebas a mano y automáticas de cada pieza" },
  automated: { label: "Automatizado",        pct: 0.22, description: "Pruebas automáticas de cada pieza y de sus conexiones" },
  full:      { label: "De principio a fin",  pct: 0.28, description: "Pruebas automáticas de principio a fin" },
};

export const INFRA_LEVELS: Record<string, { label: string; extraHours: number; description: string }> = {
  basic:    { label: "Básica",    extraHours: 24,  description: "Un servidor gestionado y publicación sencilla" },
  standard: { label: "Estándar", extraHours: 52,  description: "Publicación automática, con un entorno para probar y otro real" },
  advanced: { label: "Avanzada", extraHours: 88,  description: "Alta disponibilidad y servidores en varias regiones" },
};

export interface SecurityOption {
  id: string;
  label: string;
  hours: number;
}

export const SECURITY_OPTIONS: SecurityOption[] = [
  { id: "pen-testing",    label: "Prueba de intrusión básica",             hours: 28 },
  { id: "sso",            label: "Entrada con la cuenta de la empresa (SSO)",                    hours: 24 },
  { id: "gdpr-full",      label: "Protección de datos (RGPD)",          hours: 20 },
  { id: "e2e-encryption", label: "Cifrado extremo a extremo",     hours: 24 },
  { id: "audit-security", label: "Auditoría de seguridad",        hours: 18 },
  { id: "mfa-advanced",   label: "Entrada con llave de seguridad o huella",hours: 22 },
  { id: "waf",            label: "Protección contra ataques web",         hours: 18 },
];

export const SCENARIOS = {
  low:  { label: "Optimista",    mult: 0.75 },
  mid:  { label: "Realista",     mult: 1.00 },
  high: { label: "Conservador",  mult: 1.30 },
} as const;

export type ScenarioKey = keyof typeof SCENARIOS;

/** Valores de partida. page.tsx los cuenta con palabras debajo de la tabla: si cambian aquí, cambia también esa nota. */
export const DEFAULT_QUICK: QuickInput = {
  projectType:      "herramienta-interna",
  complexity:       "medium",
  usersScale:       "small",
  designLevel:      "standard",
  qaLevel:          "thorough",
  infraLevel:       "standard",
  integrations:     0,
  hasDocumentation: true,
};
