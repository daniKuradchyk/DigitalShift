import { FULL_PROJECT_FROM, euros, priceBetween, weeksRange } from "./prices";

export type FaqItem = {
  id: string;
  q: string;
  a: string;
  category: string;
  /** Dónde se cuenta entero. */
  link?: { label: string; href: string };
};

export const faqItems: FaqItem[] = [
  {
    id: "coste",
    category: "Inversión",
    q: "¿Cuánto cuesta un software a medida?",
    a: `Un primer módulo cuesta ${priceBetween("software-a-medida")}. Un proyecto completo, conectado con tu ERP o tu CRM, parte de ${euros(FULL_PROJECT_FROM)}. El importe exacto depende de lo que haya que construir y conectar, y se cierra antes de empezar.`,
    link: { label: "Qué sube y qué baja el precio", href: "/blog/cuanto-cuesta-software-a-medida" },
  },
  {
    id: "plazos",
    category: "Plazos",
    q: "¿Cuánto tarda un proyecto?",
    a: `La primera entrega llega en ${weeksRange("software-a-medida")}. Un proyecto completo, con sus integraciones, dura de tres a seis meses. Cada quince días ves una demostración de lo que ya funciona. El plazo del tuyo se cierra antes de empezar.`,
  },
  {
    id: "cuando-medida",
    category: "Encaje",
    q: "¿Cuándo compensa hacerlo a medida y cuándo no?",
    a: "Compensa cuando ningún programa ya hecho encaja con tu forma de trabajar, o cuando adaptarlo cuesta más que construirlo. No compensa si un programa ya hecho cubre el 90 % de lo que necesitas. Te lo decimos en la primera conversación.",
  },
  {
    id: "integraciones",
    category: "Integraciones",
    q: "¿Se puede conectar con el ERP o el CRM que ya uso?",
    a: "Sí. Conectamos SAP, Holded, A3, Odoo, HubSpot, Salesforce y programas propios, por su API o por su base de datos. Si un programa no trae conexión preparada, la construimos. Antes de darte un precio te pedimos acceso técnico y te decimos hasta dónde llega.",
    link: { label: "Qué deja leer y escribir cada programa", href: "/servicios/automatizacion-integraciones#programas" },
  },
  {
    id: "proceso",
    category: "Proceso",
    q: "¿Cómo se trabaja con vosotros?",
    a: "En un software a medida, la primera semana estudiamos el proceso y la segunda cerramos el diseño y el alcance. Después hay una demostración y una revisión cada quince días. Hablas directamente con quien construye, por Slack o Teams, y entras en el repositorio desde el primer día.",
  },
  {
    id: "propiedad",
    category: "Propiedad",
    q: "¿De quién es el código?",
    a: "De tu empresa, desde el primer día. Te entregamos los repositorios, los accesos a todos los entornos y la documentación. Si algún día prefieres seguir con otro equipo, puedes hacerlo sin depender de nosotros.",
    link: { label: "Si tu proveedor de software cierra", href: "/blog/que-pasa-si-tu-proveedor-de-software-desaparece" },
  },
  {
    id: "post-lanzamiento",
    category: "Soporte",
    q: "¿Qué pasa después de ponerlo en marcha?",
    a: "Si contratas el mantenimiento, la respuesta a incidencias críticas queda fijada por contrato en 4 horas y las mejoras se planifican cada mes. También podemos formar a tu equipo técnico para que lo lleve sin nosotros.",
  },
  {
    id: "calidad",
    category: "Calidad",
    q: "¿Cómo cuidáis la calidad y la seguridad?",
    a: "Cada cambio se revisa y pasa pruebas automáticas antes de publicarse, y se despliega por etapas. En cada versión repasamos la lista básica de OWASP, la referencia en seguridad web. Los registros, las copias de seguridad y los permisos se montan desde el principio.",
  },
  {
    id: "ia-postura",
    category: "IA",
    q: "¿Sois una agencia de IA?",
    a: "No. Somos una empresa de software. Usamos IA cuando ahorra horas de verdad: clasificar documentos, sacar datos de facturas o preparar borradores. Si tu problema se resuelve mejor con una regla, una integración o una pantalla bien hecha, te proponemos eso.",
  },
  {
    id: "ia-cuando",
    category: "IA",
    q: "¿Cuándo compensa usar IA en un proyecto?",
    a: "Compensa cuando hay muchas tareas parecidas que piden algo de criterio, como clasificar correos. No compensa cuando una automatización clásica sale más barata, falla menos y es más fácil de mantener. Lo decidimos contigo antes de cerrar el alcance.",
  },
];
