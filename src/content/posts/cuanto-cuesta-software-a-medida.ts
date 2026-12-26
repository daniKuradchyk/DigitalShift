import { canonical } from "@/lib/seo";
import type { Post } from "@/types/blog";
import { FULL_PROJECT_FROM, PRICES, euros, priceBetween, priceRange, weeksRange } from "../prices";
import { QUBELIA } from "./author";

export const cuantoCuesta: Post = {
  slug: "cuanto-cuesta-software-a-medida",
  title: "Cuánto cuesta un software a medida y qué incluye",
  description: `Un primer módulo de software a medida cuesta ${priceBetween("software-a-medida")}. Qué sube el precio, qué incluye y cuándo sale más barato un programa ya hecho.`,
  h1: "Cuánto cuesta un software a medida y qué incluye",
  date: "2026-12-26",
  author: QUBELIA,
  tags: ["Software a medida", "Precios"],
  intro: `Un primer módulo de software a medida cuesta en Qubelia ${priceBetween("software-a-medida")}, y la primera entrega llega en ${weeksRange("software-a-medida")}. Un proyecto completo, conectado con otros programas, parte de ${euros(FULL_PROJECT_FROM)} y dura de tres a seis meses. El precio incluye el estudio del proceso, el programa con las conexiones acordadas, la puesta en marcha y la documentación.`,
  sections: [
    {
      title: "Precio y plazo de cada encargo",
      body: [
        "Un módulo es una parte del programa que ya se usa por sí sola, como la entrada de pedidos o las órdenes de trabajo. Empezar por un módulo te deja probarlo con tu equipo antes de encargar el resto.",
      ],
      table: {
        caption: "Precios y plazos publicados por Qubelia",
        head: ["Encargo", "Precio", "Primera entrega"],
        rows: [
          ["Primer módulo de software a medida", priceRange("software-a-medida"), weeksRange("software-a-medida")],
          [
            "Proyecto completo, conectado con otros programas",
            `Desde ${euros(FULL_PROJECT_FROM)}`,
            `${weeksRange("software-a-medida")}; de tres a seis meses en total`,
          ],
          [
            "Automatizar un proceso o conectar dos programas",
            priceRange("automatizacion-integraciones"),
            weeksRange("automatizacion-integraciones"),
          ],
          ["Web a medida", priceRange("web-a-medida"), weeksRange("web-a-medida")],
          [
            "CRM (gestión de clientes) o intranet",
            priceRange("crm-intranet-a-medida"),
            weeksRange("crm-intranet-a-medida"),
          ],
        ],
      },
    },
    {
      title: "Qué da la calculadora para cuatro proyectos",
      body: [
        `La calculadora de Qubelia da ${euros(19440)} para una herramienta interna, ${euros(26560)} para un portal de clientes y ${euros(28960)} para un programa de gestión de procesos. Son estimaciones automáticas. El precio de un proyecto se cierra antes de empezar, cuando ya está decidido qué se construye.`,
        `Las cifras salen con los valores de partida de la calculadora: complejidad media, de 50 a 500 usuarios, diseño e infraestructura estándar, pruebas completas y ninguna conexión con otros programas. La hora se calcula a ${euros(80)}. Al trabajo se le suma un 10\u00a0% de gestión y, al conjunto, un 12\u00a0% para imprevistos. No cuenta servidores, licencias ni mantenimiento.`,
        `La calculadora estima todo el desarrollo, no solo un primer módulo. Cada conexión con otro programa suma. Con una conexión bien documentada, la herramienta interna pasa de 19.440 a ${euros(23200)}.`,
      ],
      table: {
        caption: "Estimaciones de la calculadora a 26 de diciembre de 2026, con sus valores de partida",
        head: ["Tipo de proyecto", "Horas", "Estimación", "De optimista a conservador"],
        rows: [
          ["Herramienta interna", "243", euros(19440), `14.560–${euros(25280)}`],
          ["Panel de datos", "257", euros(20560), `15.440–${euros(26720)}`],
          ["Portal de clientes", "332", euros(26560), `19.920–${euros(34560)}`],
          ["Gestión de procesos", "362", euros(28960), `21.760–${euros(37680)}`],
        ],
      },
    },
    {
      title: "Qué sube y qué baja el precio",
      body: [
        "El precio de un software a medida sube con cada programa que hay que conectar, con un diseño muy elaborado y con reglas complicadas, como descuentos por cliente o varias aprobaciones. En la calculadora de Qubelia, conectar un programa mal documentado, sin instrucciones técnicas claras, suma casi el doble que conectar uno bien documentado.",
        `El precio de un software a medida baja si empiezas por un solo proceso y dejas para después las conexiones que puedan esperar. Con reglas sencillas y un diseño sin personalizar, una herramienta interna pasa en la calculadora de 19.440 a ${euros(15600)}.`,
        `Hasta 500 usuarios, el número de personas pesa poco en el precio de un software a medida. En la calculadora, pasar de 50–500 usuarios a menos de 50 solo resta ${euros(720)} a esa herramienta interna.`,
      ],
      table: {
        caption: `Cambios sobre una herramienta interna de ${euros(19440)}, de uno en uno, según la calculadora`,
        head: ["Cambio", "Efecto en la estimación"],
        rows: [
          ["Conectar un programa mal documentado", `Sube ${euros(7120)}`],
          ["Diseño muy elaborado, con estudio de usuarios y animaciones", `Sube ${euros(6160)}`],
          ["Reglas complicadas (descuentos por cliente, varias aprobaciones)", `Sube ${euros(4960)}`],
          ["Conectar un programa bien documentado", `Sube ${euros(3760)}`],
          ["Diseño funcional, sin personalizar", `Baja ${euros(1200)}`],
          ["Reglas sencillas", `Baja ${euros(2880)}`],
        ],
      },
    },
    {
      title: "Qué incluye el precio y qué tienes que preguntar",
      body: [
        "El precio de un software a medida en Qubelia incluye el estudio del proceso, el programa con las conexiones acordadas, la puesta en marcha y la documentación. El código, los datos y los accesos son de tu empresa desde el primer día, así que puedes seguir con otro proveedor.",
        "Antes de firmar, pide a cualquier proveedor, también a Qubelia, que el presupuesto aclare tres cosas: mantenimiento, servidores y licencias, y cambios de alcance.",
        "Mantenimiento: pregunta cuánto cuesta al año, qué cubre y en cuánto tiempo responden si algo falla. En Qubelia se contrata aparte.",
        "Servidores y licencias: pregunta quién los paga, cuánto cuestan al mes y a nombre de quién están.",
        "Cambios de alcance: pregunta cómo se calcula lo que pidas a mitad de proyecto y quién lo aprueba antes de hacerlo.",
      ],
    },
    {
      title: "Cómo comparar dos presupuestos",
      body: [
        "Para comparar dos presupuestos de software, da la misma lista de funciones a los dos proveedores. Después suma lo que pagarías a cada uno en tres años: desarrollo, mantenimiento, servidores y licencias.",
        "Pide a los dos proveedores las horas previstas y lo que queda fuera del precio. En la calculadora de Qubelia, diseñar y programar una herramienta interna ocupa alrededor de la mitad de las 243 horas. El resto son pruebas, infraestructura, gestión e imprevistos. Un presupuesto que solo cuente el diseño y la programación parecerá la mitad de caro.",
        "Comprueba de quién será el código. La Ley de Propiedad Intelectual exige que la cesión de los derechos vaya por escrito (artículo 45). Si el contrato no dice por cuánto tiempo, la ley la limita a cinco años (artículo 43).",
      ],
    },
    {
      title: "Cuándo sale más barato un programa ya hecho",
      body: [
        "Un programa ya hecho sale más barato cuando lo usan pocas personas. Y cuando cubre el 90\u00a0% de lo que necesitas, no merece la pena hacer uno a medida: es el criterio de Qubelia. Para la contabilidad, las nóminas o un CRM básico, empieza por un programa ya hecho.",
        `Para saber cuánto cuesta un programa por suscripción en tres años, multiplica la cuota mensual por las personas que lo usan y por 36 meses. Con una cuota de ejemplo de ${euros(40)} al mes por persona, tres personas cuestan ${euros(4320)}, menos que los ${euros(PRICES["software-a-medida"].from)} del primer módulo a medida más barato. Diez personas cuestan ${euros(14400)}, y ahí ya tiene sentido comparar con un programa a medida y su mantenimiento.`,
        "No compensa contratar a Qubelia si tu proceso todavía no está definido o si nadie de tu empresa puede revisar lo que se va construyendo. En los dos casos acabarías pagando cambios sobre lo ya hecho.",
      ],
    },
  ],
  faqs: [
    {
      q: "¿Cuánto cuesta un software a medida en Sevilla?",
      a: `En Qubelia, que tiene su base en Sevilla, un primer módulo de software a medida cuesta ${priceBetween("software-a-medida")}. La primera conversación dura 30 minutos, no cuesta nada y puede ser en tu empresa.`,
    },
    {
      q: "¿Cuánto cuesta la hora de desarrollo?",
      a: `La calculadora de Qubelia usa ${euros(80)} por hora como tarifa de referencia. Sirve para estimar: en un proyecto, el precio se cierra antes de empezar.`,
    },
    {
      q: "¿Cuándo sabré el precio exacto?",
      a: "El precio exacto se cierra antes de empezar el proyecto, junto con el alcance y el plazo. Para llegar a él estudiamos primero tu proceso. Todo empieza con una conversación de 30 minutos que no cuesta nada.",
    },
    {
      q: "¿Cuánto cuesta un CRM a medida?",
      a: `Un CRM o una intranet a medida cuesta en Qubelia ${priceBetween("crm-intranet-a-medida")}, por fases. La primera entrega llega en ${weeksRange("crm-intranet-a-medida")}. Si un CRM ya hecho y bien configurado cubre el 90\u00a0% de lo que necesitas, quédate con él.`,
    },
  ],
  sources: [
    {
      label: "Ley de Propiedad Intelectual, artículo 43: duración y territorio de la cesión (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a43",
    },
    {
      label: "Ley de Propiedad Intelectual, artículo 45: cesión por escrito (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a45",
    },
    {
      label: "Qubelia, calculadora de coste de software a medida",
      href: canonical("/labs/calculadora-coste-software"),
    },
    { label: "Qubelia, software a medida: precio, plazo y qué incluye", href: canonical("/servicios/software-a-medida") },
    { label: "Qubelia, servicios con sus precios y plazos", href: canonical("/servicios") },
  ],
  cta: {
    text: "La calculadora de coste te da horas y euros según el tipo de proyecto, los usuarios y los programas que haya que conectar. Es gratis y no pide registro.",
    label: "Calculadora de coste de software",
    href: "/labs/calculadora-coste-software",
  },
};
