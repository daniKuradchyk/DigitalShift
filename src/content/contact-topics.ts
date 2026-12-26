// Aparte del formulario porque también lo lee el panel, que se pinta en el servidor.
/** Para qué se escribe. La academia solo pide nombre y correo. */
export const TOPICS = {
  project: {
    label: "Contacto",
    title: "O escríbenos aquí",
    send: "Pedir diagnóstico",
    sent: "Gracias. Te respondemos en 24 horas laborables.",
    purpose: "atender tu consulta",
  },
  academy: {
    label: "Aviso de apertura de la academia",
    title: "Tu nombre y tu correo",
    send: "Avisadme",
    sent: "Apuntado. Te escribimos cuando abra.",
    purpose: "avisarte cuando abra el curso",
  },
} as const;
export type Topic = keyof typeof TOPICS;
