type CaseStudy = {
  id: string;
  client: string;
  headline: string;
  challenge: string;
  metric: string;
  metricLabel: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "santander",
    client: "Banco Santander",
    headline: "Software interno y trazabilidad operativa",
    challenge:
      "Centralizar validaciones, estados y visibilidad sobre procesos bancarios con alta exigencia de control.",
    metric: "100%",
    metricLabel: "auditoría trazada",
  },
  {
    id: "unicaja",
    client: "Unicaja Banco",
    headline: "Automatización de informes y cierres",
    challenge:
      "Reducir tareas repetitivas de consolidación, validación y cierre con datos más fiables y menos fricción.",
    metric: "-70%",
    metricLabel: "tiempo de cierre",
  },
  {
    id: "accenture",
    client: "Accenture",
    headline: "Sistema interno para coordinar entregas",
    challenge:
      "Coordinar equipos, estándares de entrega y visibilidad interna sobre la operativa diaria.",
    metric: "x3",
    metricLabel: "velocidad de entrega",
  },
  {
    id: "lfstudio",
    client: "LF Studio",
    headline: "Estructura comercial conectada a negocio",
    challenge:
      "Ordenar presencia digital, entrada de solicitudes y seguimiento comercial con una base web más seria.",
    metric: "+220%",
    metricLabel: "tráfico orgánico",
  },
];
