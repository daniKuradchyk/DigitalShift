/** Datos de contacto que publica la web. */

export const CONTACT = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hola@qubelia.es",
  phone: "+34 674 569 372",
  phoneHref: "tel:+34674569372",
  address: "Sevilla, España",
  city: "Sevilla",
  country: "ES",
  linkedin: "https://www.linkedin.com/company/qubelia",
  instagram: "https://www.instagram.com/qubelia.tech",
} as const;
