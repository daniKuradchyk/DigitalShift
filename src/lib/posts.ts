import { QUBELIA } from "@/content/posts/author";
import { cuantoCuesta } from "@/content/posts/cuanto-cuesta-software-a-medida";
import { digitalizacion } from "@/content/posts/digitalizacion-pymes";
import { facturaElectronica } from "@/content/posts/factura-electronica-verifactu-fechas";
import { proveedorDesaparece } from "@/content/posts/proveedor-software-desaparece";
import { euros, priceBetween, priceRange, weeksRange } from "@/content/prices";
import type { Post, PostMeta } from "@/types/blog";

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}

export function estimateReadingTime(post: Post): string {
  const wordsPerMinute = 200;
  const text = [
    post.intro,
    ...post.sections.flatMap((s) => [
      s.title,
      ...s.body,
      ...(s.table ? [s.table.caption, ...s.table.head, ...s.table.rows.flat()] : []),
    ]),
    ...post.faqs.flatMap((f) => [f.q, f.a]),
  ].join(" ");
  const wordCount = text.split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min`;
}

export const posts: Post[] = [
  cuantoCuesta,
  facturaElectronica,
  proveedorDesaparece,
  digitalizacion,
  {
    slug: "agentes-ia-pymes-guia-automatizacion-2026",
    title: "Agentes de IA para pymes: qué hacen y cuándo no hacen falta",
    description:
      "Qué es un agente de IA, qué tareas encajan en una pyme, qué límites ponerle según la AEPD y cuándo basta con una regla o una integración.",
    h1: "Agentes de IA para pymes: qué hacen y cuándo no hacen falta",
    date: "2026-04-03",
    updated: "2026-12-26",
    author: QUBELIA,
    tags: ["IA", "Automatización"],
    intro:
      "Un agente de IA es un programa que recibe un objetivo, consulta tus sistemas y da varios pasos por su cuenta. Sirve cuando la tarea pide leer y decidir. Cuando el paso es siempre el mismo, basta con una regla o con conectar dos programas. Esta guía explica cómo distinguir un caso del otro y qué límites ponerle antes de darle acceso a nada.",
    sections: [
      {
        title: "Qué es un agente y en qué se diferencia de una regla",
        body: [
          "Una regla hace siempre lo mismo. Si entra un pedido, crea la factura. Si el pedido llega con otro formato, se para.",
          "Un asistente contesta a lo que le preguntas. Un agente, además, actúa: abre el correo, busca el pedido, prepara la respuesta y puede enviarla.",
          "La Agencia Española de Protección de Datos (AEPD) explica la diferencia con los errores. Si el asistente solo contesta, el fallo se queda en una mala respuesta. Si actúa, puede acabar en un correo enviado o en una compra hecha en tu nombre.",
        ],
      },
      {
        title: "Qué tareas encajan en una pyme",
        body: [
          "Encajan las tareas que se repiten mucho, piden leer y decidir algo, y se revisan en poco tiempo. Estas tres suelen cumplirlo.",
          "Correo de entrada. El agente clasifica lo que llega, reconoce de qué cliente es y prepara un borrador. Una persona lo lee y lo envía.",
          "Documentos. Saca los datos de facturas o albaranes con formatos distintos, los compara con el pedido y aparta los que no cuadran.",
          "Consultas internas. Busca en manuales, contratos o pedidos y contesta con el enlace al documento del que sale la respuesta.",
        ],
      },
      {
        title: "Cuándo te basta con algo más sencillo",
        body: [
          "Antes de pensar en un agente, mira si tu caso está en las tres primeras filas. Una solución sencilla se entiende mejor y da menos trabajo de mantener.",
        ],
        table: {
          caption: "Qué suele bastar en cada caso",
          head: ["Lo que pasa hoy", "Lo que suele bastar"],
          rows: [
            ["El paso es siempre el mismo", "Una regla o una automatización"],
            ["Alguien copia datos de un programa a otro", "Una conexión entre los dos"],
            ["Quien decide no tiene los datos delante", "Una pantalla que los reúna"],
            ["Hay que leer y decidir muchas veces al día", "Un agente, con una persona que revise"],
          ],
        },
      },
      {
        title: "Qué límites ponerle antes de empezar",
        body: [
          "La AEPD publicó el 27 de octubre de 2026 un decálogo para las personas que usan estos asistentes. Propone aclarar cinco cosas: qué puede ver, qué puede recordar, qué puede hacer en tu nombre, adónde envía los datos y si afecta a otras personas.",
          "También recomienda darle solo los permisos imprescindibles y que pida confirmación antes de enviar, compartir, pagar o contratar.",
          "Si el agente lee correos, facturas o contratos, trata datos de personas. Tu empresa responde de ellos y necesita un contrato con quien presta el servicio (artículo 28 del Reglamento General de Protección de Datos).",
          "Un correo, una web o un documento pueden llevar instrucciones ocultas para engañar al agente. Según la AEPD, ninguna medida elimina ese riesgo del todo. Lo que más protege es limitar lo que el agente puede hacer si lo engañan.",
          "Si el agente habla con tus clientes, tiene que quedar claro que es una IA, salvo que sea evidente. Lo exige el artículo 50 del Reglamento europeo de IA, que se aplica desde el 2 de agosto de 2026.",
        ],
      },
      {
        title: "Cómo empezar sin arriesgar",
        body: [
          "Elige una sola tarea y mide cuántas horas se lleva hoy.",
          "Durante las primeras semanas, el agente prepara y una persona aprueba.",
          "Apunta cuántas veces hay que corregirlo. Con ese dato decides si le das más permisos, si lo dejas como está o si lo quitas.",
          "Deja claro desde el primer día quién puede pararlo y cómo se le quitan los accesos.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta un agente de IA para una pyme?",
        a: `Depende de los programas a los que tenga que conectarse. En Qubelia, automatizar un proceso cuesta ${priceBetween("automatizacion-integraciones")} y la primera entrega llega en ${weeksRange("automatizacion-integraciones")}. Cuenta también con el uso del modelo de IA, que se paga según el volumen.`,
      },
      {
        q: "¿Necesito un equipo técnico para mantenerlo?",
        a: "Para el día a día, no. Hace falta una persona que revise lo que hace y sepa a quién avisar. Cuando cambie uno de los programas conectados, alguien técnico tendrá que adaptar la conexión.",
      },
      {
        q: "¿Qué pasa si el agente se equivoca?",
        a: "Alguna vez se equivocará. Por eso conviene que lo que no se puede deshacer, como pagar o enviar, espere a que una persona lo confirme. Cada acción debe quedar registrada para poder revisarla.",
      },
    ],
    sources: [
      {
        label: "AEPD: decálogo para delegar tareas en asistentes y agentes de IA, 27 de octubre de 2026",
        href: "https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-publica-un-decalogo-para-delegar-tareas-en-asistentes",
      },
      {
        label: "AEPD: inteligencia artificial agéntica desde la perspectiva de protección de datos, febrero de 2026",
        href: "https://www.aepd.es/guias/orientaciones-ia-agentica.pdf",
      },
      {
        label: "Reglamento (UE) 2024/1689 de inteligencia artificial, artículos 50 y 113",
        href: "https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:02024R1689-20260727",
      },
    ],
    cta: {
      text: "Cuéntanos qué tarea se repite más en tu empresa. Si basta con algo más sencillo que un agente, te lo diremos.",
      label: "Servicio de automatización e integraciones",
      href: "/servicios/automatizacion-integraciones",
    },
  },
  {
    slug: "ecosistemas-software-conectados-erp-crm-pymes",
    title: "Datos repartidos en varios programas: cómo conectarlos",
    description:
      "Cómo reconocer los silos de datos, qué dato conectar primero, cuánto cuesta y cuánto tarda. Para empresas con ERP, CRM y hojas de Excel.",
    h1: "Datos repartidos en varios programas: cómo conectarlos",
    date: "2026-04-03",
    updated: "2026-12-26",
    author: QUBELIA,
    tags: ["Integraciones", "ERP", "CRM"],
    intro:
      "El comercial da de alta al cliente en el CRM, el programa de ventas. Administración lo vuelve a escribir en el ERP, el de pedidos y facturas. Dirección pide el dato por correo para montar un Excel. Cada programa hace bien su parte y falta que compartan la información. Esta guía ayuda a ver dónde se pierde el tiempo y qué conviene conectar primero.",
    sections: [
      {
        title: "Cómo se nota que tus programas no se hablan",
        body: [
          "Suele notarse en cuatro cosas.",
          "Alguien copia a mano el mismo dato en dos sitios.",
          "El mismo cliente aparece con dos nombres o con dos direcciones.",
          "Para saber cómo va un pedido hay que preguntar a otra persona.",
          "El informe del mes sale de juntar varios Excel, y cada departamento da una cifra distinta.",
          "A eso se le llama silos de datos: cada programa guarda lo suyo y no lo comparte.",
          "Si te reconoces en alguna de las cuatro, apunta durante dos semanas las horas que se van en copiar y comprobar. Esa cifra te dirá si merece la pena arreglarlo.",
        ],
      },
      {
        title: "Conectar en vez de cambiar",
        body: [
          "Cambiar todos los programas por uno solo obliga a mover los datos y a que todo el mundo aprenda de nuevo. Conectarlos deja a cada persona con la herramienta que ya conoce.",
          "La conexión se hace por la API, que es la puerta por la que otros programas leen y escriben. Si un programa no la tiene, hay que estudiar si se puede leer su base de datos.",
          "Un ejemplo. El comercial marca una venta como ganada. El cliente se crea en el ERP, se prepara el borrador de la factura y quien lleva el proyecto recibe un aviso. Nadie ha copiado nada.",
        ],
      },
      {
        title: "Qué conectar primero",
        body: [
          "Empieza por el dato que más veces se copia a mano. Suele ser el cliente o el pedido.",
          "Decide qué programa manda en cada dato. Si el cliente se corrige en el CRM, el ERP recibe el cambio y no lo toca.",
          "Limpia los duplicados antes de conectar. Si no, acabarán repetidos en los dos programas.",
          "Deja los informes para el final. Un cuadro de mando con datos que no cuadran lleva a decisiones equivocadas.",
        ],
      },
      {
        title: "Partes de trabajo fuera de la oficina",
        body: [
          "Si los técnicos rellenan el parte en papel, alguien tiene que pasarlo después al ordenador. Con una aplicación en el móvil, el parte firmado llega directamente al ERP.",
          "La aplicación debe funcionar sin cobertura y enviar los datos al recuperarla. En un sótano o en una nave no siempre hay señal.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Tengo que cambiar mi ERP para conectarlo?",
        a: "No, si funciona. Antes de dar un precio hay que mirar si tiene API, si tu plan la incluye y qué datos deja leer y escribir. Con un programa antiguo, esa revisión marca hasta dónde se puede llegar.",
      },
      {
        q: "¿Cuánto cuesta conectar dos programas y cuánto tarda?",
        a: `En Qubelia cuesta ${priceBetween("automatizacion-integraciones")}. La primera conexión entre dos sistemas lleva ${weeksRange("automatizacion-integraciones")}. Si los datos van en los dos sentidos, de 4 a 8. El importe exacto se cierra antes de empezar.`,
      },
      {
        q: "¿Qué datos deben viajar de un programa a otro?",
        a: "Solo los que el otro programa necesita. Cada conexión debe tener su propio usuario, con los permisos justos. Así se puede cortar una sin parar las demás.",
      },
    ],
    cta: {
      text: "Cuéntanos qué programas usas y qué dato se copia a mano entre ellos.",
      label: "Servicio de automatización e integraciones",
      href: "/servicios/automatizacion-integraciones",
    },
  },
  {
    slug: "seguridad-zero-trust-desarrollo-software-medida",
    title: "Seguridad en un software a medida: qué pedir por escrito",
    description:
      "Qué medidas pedir a quien te hace un programa, cómo comprobarlas sin saber programar, qué es Zero Trust y qué obliga el RGPD si guarda datos de personas.",
    h1: "Seguridad en un software a medida: qué pedir por escrito",
    date: "2026-04-03",
    updated: "2026-12-26",
    author: QUBELIA,
    tags: ["Software a medida", "Seguridad"],
    intro:
      "La seguridad de un programa a medida se decide en el alcance y en el contrato. No hace falta saber programar para pedirla ni para comprobar que está. Esta guía reúne qué medidas pedir, cómo probarlas y qué obliga la ley cuando el programa guarda datos de personas.",
    sections: [
      {
        title: "Qué pedir y cómo comprobarlo",
        body: [
          "Escribe estas medidas en el alcance, al lado de las funciones del programa. Así se presupuestan y se pueden comprobar en una demostración.",
          "OWASP, una fundación dedicada a la seguridad del software, publica una lista con los diez riesgos más críticos de las aplicaciones web. En la de 2025, el primero es el control de acceso: personas que ven o cambian datos que no les tocan.",
        ],
        table: {
          caption: "Seis medidas que puedes pedir en el alcance",
          head: ["Qué pedir", "Cómo comprobarlo"],
          rows: [
            ["Doble verificación para quien administra", "Intenta entrar solo con la contraseña. No debe dejarte."],
            ["Permisos por persona o por puesto", "Pide una cuenta de prueba y mira qué ve y qué no."],
            ["Registro de quién entra y qué cambia", "Haz un cambio y búscalo en el registro."],
            ["Copias de seguridad", "Pide que recuperen una copia delante de ti."],
            ["Claves guardadas fuera del código", "Pide a otro técnico que mire el repositorio."],
            ["Componentes al día", "Pide la lista y la fecha de la última actualización."],
          ],
        },
      },
      {
        title: "Qué es la confianza cero (Zero Trust)",
        body: [
          "«Confianza cero», o Zero Trust, es una forma de diseñar la seguridad. La describe una guía de 2020 del NIST, el instituto de estándares de Estados Unidos. Parte de una idea: estar dentro de la red de la empresa no basta para fiarse de una persona ni de un equipo.",
          "Llevado a un programa, se traduce en tres cosas. Cada acceso se comprueba. Cada persona ve solo lo que necesita para su trabajo. Y el diseño cuenta con que algún día se filtrará una contraseña.",
        ],
      },
      {
        title: "Qué obliga la ley si hay datos personales",
        body: [
          "Si el programa guarda datos de personas, como clientes o empleados, se aplica el Reglamento General de Protección de Datos (RGPD). Tu empresa sigue siendo la responsable de esos datos, aunque el programa lo haya hecho otra.",
          "Si el proveedor trata esos datos por ti, por ejemplo porque lleva el servidor, hace falta un contrato que diga qué puede hacer con ellos. Lo pide el artículo 28.",
          "El artículo 32 pide medidas acordes al riesgo. Cita, entre otras, cifrar los datos, poder recuperarlos después de un incidente y comprobar cada cierto tiempo que las medidas funcionan.",
          "Si hay una brecha, el artículo 33 pide avisar a la autoridad en las 72 horas siguientes a conocerla, siempre que sea posible. La excepción es que sea improbable que haya riesgo para las personas. El proveedor tiene que avisarte a ti sin demora.",
        ],
      },
      {
        title: "Qué no puede prometerte nadie",
        body: [
          "Nadie puede garantizar que un programa no tendrá fallos. Desconfía de frases como «protección total» o «cumplimiento garantizado».",
          "Sí puedes pedir un plan por escrito: quién vigila, en cuánto tiempo responde, cómo se recupera el servicio y quién avisa a los afectados.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿La seguridad encarece el proyecto?",
        a: "Añade trabajo: permisos, registros, copias y pruebas. Conviene incluirlo desde el principio. Los permisos afectan a casi todas las pantallas, y añadirlos después obliga a rehacerlas.",
      },
      {
        q: "¿Qué hago si mi programa ya es antiguo?",
        a: "Empieza por lo que no obliga a reescribirlo: doble verificación para entrar, una cuenta por persona, copias probadas y cerrar el acceso desde internet si no hace falta.",
      },
      {
        q: "¿Basta con tener un cortafuegos?",
        a: "No. El cortafuegos protege la entrada a la red. Si alguien entra con la contraseña de un empleado, lo que limita el daño son los permisos de esa cuenta y el registro de lo que hace.",
      },
    ],
    sources: [
      {
        label: "OWASP Top 10:2025, riesgos más críticos de las aplicaciones web",
        href: "https://top10.owasp.org/2025/",
      },
      {
        label: "NIST SP 800-207, Zero Trust Architecture, agosto de 2020",
        href: "https://csrc.nist.gov/pubs/sp/800/207/final",
      },
      {
        label: "Reglamento General de Protección de Datos, artículos 28, 32 y 33 (BOE)",
        href: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807",
      },
    ],
    cta: {
      text: "Cuéntanos qué datos va a guardar tu programa y quién tiene que verlos.",
      label: "Servicio de software a medida",
      href: "/servicios/software-a-medida",
    },
  },
  {
    slug: "roi-automatizacion-procesos-b2b-guia-completa",
    title: "Cómo calcular el ROI de automatizar un proceso",
    description:
      "La cuenta paso a paso, con un ejemplo: horas que recuperas, errores que evitas, mantenimiento y plazo para recuperar la inversión.",
    h1: "Cómo calcular el ROI de automatizar un proceso",
    date: "2026-04-03",
    updated: "2026-12-26",
    author: QUBELIA,
    tags: ["Automatización", "ROI"],
    intro:
      "El ROI, o retorno de la inversión, compara lo que ganas con lo que gastas. Para calcularlo necesitas unos pocos datos de tu empresa: las horas que se lleva el proceso, lo que cuesta cada hora, los errores que provoca y el precio del proyecto. Aquí tienes la cuenta con un ejemplo, y también lo que se queda fuera de ella.",
    sections: [
      {
        title: "Los datos que necesitas",
        body: [
          "Horas al mes. Pide a quien hace la tarea que apunte el tiempo durante dos semanas. De memoria es fácil equivocarse.",
          "Coste de la hora. Usa lo que le cuesta a la empresa, con cotizaciones, y no el sueldo neto.",
          "Errores. Cuenta cuántos hay al mes y cuánto cuesta arreglar uno: tiempo, portes y descuentos.",
          "Parte que se automatiza. Los casos raros suelen seguir a mano. Cuenta solo las horas que desaparecen.",
          "Proyecto y mantenimiento. El primero se paga una vez. El segundo, cada año.",
        ],
      },
      {
        title: "Primero, el ahorro de un año",
        body: [
          "Una empresa pasa a mano los pedidos al ERP y quiere dejar de hacerlo. Las cifras son inventadas: cámbialas por las tuyas.",
        ],
        table: {
          caption: "Ejemplo: lo que se ahorra al automatizar los pedidos",
          head: ["Concepto", "Cuenta", "Al año"],
          rows: [
            ["Horas recuperadas", `40 horas × ${euros(22)} × 12 meses`, euros(10560)],
            ["Errores evitados", `5 errores × ${euros(40)} × 12 meses`, euros(2400)],
            ["Mantenimiento", "Se resta", `−${euros(1800)}`],
            ["Ahorro neto", "El total", euros(11160)],
          ],
        },
      },
      {
        title: "Después, el plazo y el ROI",
        body: [
          `Supón que el proyecto cuesta ${euros(12000)}. Divídelo entre los ${euros(11160)} de ahorro al año y sale algo más de uno: recuperas la inversión en unos 13 meses.`,
          `Para el ROI a tres años, suma el ahorro de los tres: ${euros(33480)}. Resta el proyecto y quedan ${euros(21480)}. Divide esa cantidad entre los ${euros(12000)} del proyecto. El resultado es un ROI del 179\u00a0%.`,
          "Repite la cuenta con la mitad de horas y de errores. Si aun así te compensa, el proyecto aguanta que las cosas salgan peor de lo previsto.",
        ],
      },
      {
        title: "Lo que la cuenta no recoge",
        body: [
          "Cobrar antes. Si la factura sale el mismo día, el cobro puede adelantarse. Depende de los plazos que tengas pactados.",
          "Crecer con la misma administración. Más pedidos no obligan a copiar más datos.",
          "Depender menos de una persona. Los pasos quedan en el programa y no solo en la cabeza de quien los hacía.",
          "Apunta todo esto aparte. Si el proyecto solo sale a cuenta sumándolo, espera.",
        ],
      },
      {
        title: "Cuándo no compensa automatizar",
        body: [
          "Automatizar no compensa si el proceso se repite pocas veces al mes.",
          "Tampoco compensa si el proceso cambia cada poco y nadie ha decidido todavía cómo debería ser.",
          "Si un programa ya hecho lo resuelve por una cuota pequeña, empieza por ese programa.",
          "Piensa también en qué se usarán las horas que se ahorran. Si no se van a dedicar a otra cosa, el ahorro se queda en el papel.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Qué ROI es bueno para un proyecto de automatización?",
        a: "No hay un porcentaje que valga para todas las empresas. Compáralo con lo que harías con ese dinero si no automatizas y con el tiempo que puedes esperar a recuperarlo.",
      },
      {
        q: "¿Hay que incluir el mantenimiento?",
        a: "Sí. Los programas conectados cambian y la automatización hay que adaptarla. Si no cuentas ese gasto cada año, el resultado sale mejor de lo que es.",
      },
      {
        q: "¿Cuánto cuesta automatizar un proceso?",
        a: `En Qubelia, ${priceBetween("automatizacion-integraciones")}, con la primera entrega en ${weeksRange("automatizacion-integraciones")}. El importe exacto se cierra antes de empezar.`,
      },
    ],
    cta: {
      text: "Haz la cuenta con tus cifras en la calculadora. Si te sale rentable, cuéntanos el proceso.",
      label: "Calculadora de ROI de automatización",
      href: "/labs/roi-automatizacion",
    },
  },
  {
    slug: "software-medida-vs-saas-guia-pymes",
    title: "Software a medida o SaaS: cuándo compensa cada uno",
    description:
      "Cuándo basta con un programa ya hecho, cuándo compensa uno a medida, cómo combinarlos y qué se paga en cada caso. Con precios y plazos.",
    h1: "Software a medida o SaaS: cuándo compensa cada uno",
    date: "2026-03-15",
    updated: "2026-12-26",
    author: QUBELIA,
    tags: ["Software a medida", "SaaS"],
    intro:
      "Un SaaS es un programa ya hecho que usas por una cuota, como el de contabilidad o el de nóminas. Uno a medida se construye para tu empresa. Para las tareas comunes basta con el primero. El segundo compensa cuando tu forma de trabajar no cabe en ningún programa del mercado.",
    sections: [
      {
        title: "Cuándo basta con un programa ya hecho",
        body: [
          "Un programa ya hecho basta para las tareas que se hacen igual en casi todas las empresas: contabilidad, nóminas, correo o firma de documentos.",
          "También basta si cubre el 90\u00a0% de lo que necesitas y puedes vivir sin el resto.",
          "Si lo necesitas ya, es lo más rápido: te das de alta y empiezas.",
          "Antes de contratarlo, mira cuatro cosas: el precio por usuario, lo que sube al cambiar de plan, cómo sacas tus datos si te vas y si se conecta con tus otros programas.",
        ],
      },
      {
        title: "Cuándo compensa uno a medida",
        body: [
          "Un programa a medida compensa si el proceso es propio de tu empresa y ninguno del mercado lo recoge sin apaños.",
          "También compensa si pagas varios programas y, aun así, alguien pasa datos de uno a otro con un Excel.",
          "Y compensa cuando adaptar el programa ya hecho cuesta más que construir la parte que falta.",
        ],
      },
      {
        title: "Cómo combinar los dos",
        body: [
          "También puedes dejar los programas que funcionan y construir solo la pieza que falta, conectada con ellos. Cuesta menos que una plataforma completa y nadie cambia de herramienta.",
        ],
      },
      {
        title: "Cómo comparar el coste",
        body: [
          "Compara los dos a tres años, con el mismo número de usuarios y las mismas conexiones con otros programas. El primer año, lo normal es que el programa a medida salga más caro.",
        ],
        table: {
          caption: "Qué se paga en cada caso",
          head: ["Momento", "Programa ya hecho", "A medida"],
          rows: [
            ["Al empezar", "Alta, configuración y formación", "El desarrollo"],
            ["Cada mes", "La cuota, normalmente por usuario", "Servidor y mantenimiento"],
            ["Si crece la plantilla", "Sube la cuota", "No se paga por usuario"],
            ["Si quieres un cambio", "Decide el fabricante", "Se presupuesta y se hace"],
            ["Si te vas", "Te llevas los datos que deje exportar", "El código y los datos son tuyos"],
          ],
        },
      },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta la opción a medida?",
        a: `En Qubelia, un primer módulo cuesta ${priceBetween("software-a-medida")} y la primera entrega llega en ${weeksRange("software-a-medida")}. El importe exacto se cierra antes de empezar.`,
      },
      {
        q: "¿Es más caro que un SaaS?",
        a: "Al principio, sí. Con los años depende de cuántos usuarios tengas, de lo que suba la cuota y de lo que cueste el mantenimiento. Haz la cuenta con tus números antes de decidir.",
      },
      {
        q: "¿Puedo empezar con un programa ya hecho y cambiar después?",
        a: "Sí, y muchas veces es lo más sensato, porque te enseña qué necesitas de verdad. Comprueba antes que puedes exportar todos tus datos.",
      },
    ],
    cta: {
      text: "Cuéntanos qué programas usas y qué se queda fuera de ellos. Si con uno ya hecho te basta, te lo diremos.",
      label: "Software a medida en Sevilla: precios y plazos",
      href: "/area/sevilla",
    },
  },
  {
    slug: "integraciones-erp-crm-pymes",
    title: "Integrar ERP y CRM en una pyme: pasos, plazo y precio",
    description:
      "Qué decidir antes de conectar tu ERP y tu CRM, las tres fases con su plazo, cuánto cuesta y cuándo te basta con Zapier o Make.",
    h1: "Integrar ERP y CRM en una pyme: pasos, plazo y precio",
    date: "2026-03-05",
    updated: "2026-12-26",
    author: QUBELIA,
    tags: ["Integraciones", "ERP", "CRM"],
    intro:
      "El comercial mira el CRM, donde están los clientes. Administración mira el ERP, donde están los pedidos y las facturas. Cuando no coinciden, nadie sabe qué dato es el bueno. Los dos programas se pueden conectar por pasos, y el primero es pequeño: un solo dato, en un solo sentido. Aquí tienes qué decidir antes, cuánto tarda cada fase y cuánto cuesta.",
    sections: [
      {
        title: "Qué decidir antes de conectar nada",
        body: [
          "Decide qué programa manda en cada dato. Por ejemplo, el cliente se corrige en el CRM, y el pedido y la factura, en el ERP.",
          "Escribe qué significa cada campo. Si «abierto» quiere decir una cosa en cada programa, hay que apuntar la equivalencia.",
          "Comprueba qué deja hacer cada programa. Mira si tiene API, que es la puerta por la que otros programas leen y escriben, y si tu plan la incluye.",
          "Elige quién recibe el aviso cuando algo falle. Una conexión sin avisos puede pasar días parada sin que nadie lo note.",
        ],
      },
      {
        title: "Tres fases, de menos a más",
        body: ["Termina una fase y úsala unas semanas antes de empezar la siguiente. Puedes parar en cualquiera de las tres."],
        table: {
          caption: "Fases para integrar un ERP y un CRM",
          head: ["Fase", "Qué se hace", "Plazo"],
          rows: [
            [
              "1. Primer conector",
              "Un dato, en un solo sentido: el cliente nuevo del CRM aparece en el ERP",
              weeksRange("automatizacion-integraciones"),
            ],
            ["2. Los dos sentidos", "Los cambios van y vienen, con una regla para cuando no coinciden", "4–8 semanas"],
            ["3. Automatizar", "Avisos de stock, facturas en borrador e informes sobre datos ya conectados", "Después"],
          ],
        },
      },
      {
        title: "Por dónde empezar",
        body: [
          "Empieza por el dato que hoy se copia más veces a mano. Suele ser uno de estos tres.",
          "Clientes: el cliente nuevo del CRM se crea solo en el ERP.",
          "Pedidos: una venta ganada prepara el borrador de la factura.",
          "Stock: el comercial ve en el CRM lo que queda antes de prometer una fecha.",
        ],
      },
      {
        title: "Cuándo te basta con Zapier o Make",
        body: [
          "Zapier y Make conectan programas conocidos sin programar. Si es un solo flujo y es sencillo, empieza por ahí: sale más barato.",
          "Suelen quedarse cortos cuando hay muchas reglas, cuando los datos van en los dos sentidos o cuando tu ERP no está entre sus conexiones.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta integrar un ERP y un CRM?",
        a: `En Qubelia, conectar dos sistemas cuesta ${priceBetween("automatizacion-integraciones")}. Depende de cuántos datos viajen, en qué sentido y de lo que permita cada programa. El importe exacto se cierra antes de empezar.`,
      },
      {
        q: "¿Cuánto se tarda?",
        a: `La primera conexión entre dos sistemas lleva ${weeksRange("automatizacion-integraciones")}. Si los datos van en los dos sentidos, de 4 a 8.`,
      },
      {
        q: "¿Cómo evito que la integración se rompa?",
        a: "Pide avisos cuando algo falle, un registro de cada envío y una persona responsable. El riesgo habitual es que un proveedor cambie su programa y nadie revise la conexión.",
      },
    ],
    cta: {
      text: "Cuéntanos qué ERP y qué CRM usas. Te decimos hasta dónde se pueden conectar.",
      label: "Servicio de automatización e integraciones",
      href: "/servicios/automatizacion-integraciones",
    },
  },
  {
    slug: "desarrollo-web-a-medida-vs-wordpress-cuando-dar-el-salto",
    title: "Web a medida o WordPress: cuándo compensa cada una",
    description:
      "Cuándo es suficiente WordPress, cuándo compensa una web a medida, cuánto cuesta, cuánto tarda y qué mirar en velocidad y seguridad.",
    h1: "Web a medida o WordPress: cuándo compensa cada una",
    date: "2026-04-06",
    updated: "2026-12-26",
    author: QUBELIA,
    tags: ["Web a medida", "WordPress"],
    intro:
      "WordPress mueve el 37,6\u00a0% de las webs (W3Techs, 26 de diciembre de 2026) y para muchas empresas es suficiente. Una web a medida compensa cuando la web hace parte del trabajo: recoge pedidos, enseña datos de tu programa de gestión o da acceso a tus clientes. Esta guía ayuda a saber en qué lado estás.",
    sections: [
      {
        title: "Cuándo WordPress es suficiente",
        body: [
          "WordPress es suficiente si necesitas una web informativa, un blog o una tienda pequeña.",
          "También lo es si quieres cambiar los textos sin depender de nadie y te sirve un diseño estándar.",
          "Y si tus clientes te llegan por otra vía, basta con que la web explique qué haces.",
          "Aun así, reserva dinero para el alojamiento, los complementos de pago y alguien que lo mantenga al día.",
        ],
      },
      {
        title: "Cuándo compensa una web a medida",
        body: [
          "Una web a medida compensa si tiene que leer o escribir en tu ERP, en tu CRM o en tu catálogo.",
          "También compensa si necesitas algo propio: un configurador, un área de clientes o un presupuesto en línea.",
          "Si has sumado un complemento tras otro y cada actualización rompe algo, compara lo que gastas en arreglos con lo que costaría rehacer la web.",
          "Haz la misma cuenta si carga despacio en el móvil y ya has probado los arreglos habituales.",
        ],
      },
      {
        title: "Velocidad: tres medidas que puedes mirar",
        body: [
          "Google publica tres medidas, cada una con su umbral. Una página va bien si los cumple en al menos el 75\u00a0% de las visitas. Puedes medir la tuya gratis con PageSpeed Insights, la herramienta de Google.",
          "Un WordPress bien hecho los cumple y una web a medida mal hecha, no. Elijas lo que elijas, pide los tres datos por escrito.",
        ],
        table: {
          caption: "Umbrales de Google para una página",
          head: ["Medida", "Qué mira", "Umbral"],
          rows: [
            ["LCP", "Cuánto tarda en verse lo principal", "2,5 segundos o menos"],
            ["INP", "Cuánto tarda en responder a un toque", "200 milisegundos o menos"],
            ["CLS", "Cuánto se mueve el contenido mientras carga", "0,1 o menos"],
          ],
        },
      },
      {
        title: "Seguridad: alguien tiene que actualizar",
        body: [
          "En 2025 se encontraron 11.334 vulnerabilidades nuevas en el ecosistema de WordPress, según Patchstack, que vende seguridad para WordPress. El 91\u00a0% estaba en los complementos. En el núcleo solo hubo seis.",
          "Si usas WordPress, instala pocos complementos y encarga a alguien que los actualice.",
          "Una web a medida también usa piezas de otros. También hay que mantenerla al día.",
        ],
      },
      {
        title: "Cuánto cuesta y cuánto tarda",
        body: [
          `En Qubelia, una web a medida completa cuesta ${priceBetween("web-a-medida")} y la primera entrega llega en ${weeksRange("web-a-medida")}. El importe exacto se cierra antes de empezar.`,
          "Para comparar, pide a cada proveedor el coste de tres años: construcción, alojamiento, licencias, actualizaciones y cambios.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Puedo dejar WordPress sin perder posiciones en Google?",
        a: "Puede haber altibajos durante unas semanas. Google recomienda redirigir cada dirección antigua a la nueva que le corresponde, con una redirección permanente, y mantenerla al menos un año. Si conservas las mismas direcciones, hay menos que mover.",
      },
      {
        q: "¿Podré cambiar los textos yo?",
        a: "Sí, si lo pides desde el principio. El panel para editar textos e imágenes es una parte más del alcance.",
      },
      {
        q: "¿Quién mantiene una web a medida?",
        a: "Quien tú decidas. En Qubelia, el código, los accesos y la documentación son tuyos desde el primer día, así que puede seguir con ella otro proveedor.",
      },
    ],
    sources: [
      {
        label: "W3Techs: uso de WordPress en la web, 26 de diciembre de 2026",
        href: "https://w3techs.com/technologies/details/cm-wordpress",
      },
      {
        label: "Patchstack: estado de la seguridad de WordPress en 2026, con datos de 2025",
        href: "https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/",
      },
      {
        label: "Google: métricas web esenciales y sus umbrales",
        href: "https://web.dev/articles/vitals?hl=es",
      },
      { label: "Google: PageSpeed Insights, para medir una página", href: "https://pagespeed.web.dev/" },
      {
        label: "Google: cómo trasladar un sitio con cambios de URL",
        href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=es",
      },
    ],
    cta: {
      text: "Cuéntanos qué hace hoy tu web y qué te gustaría que hiciera. Si con WordPress te basta, te lo diremos.",
      label: "Servicio de web a medida",
      href: "/servicios/web-a-medida",
    },
  },
  {
    slug: "como-elegir-empresa-desarrollo-software-espana",
    title: "Cómo elegir una empresa de software a medida: qué preguntar",
    description:
      "Qué pedir por escrito, cinco preguntas para cualquier proveedor, señales de aviso y cuándo es mejor un programa ya hecho.",
    h1: "Cómo elegir una empresa de software a medida: qué preguntar",
    date: "2026-04-08",
    updated: "2026-12-26",
    author: QUBELIA,
    tags: ["Software a medida", "Proveedores"],
    intro:
      "Para elegir bien a quién encargar un programa no hace falta saber de software. Pide por escrito lo importante, haz las mismas preguntas a todos y compara lo que contestan. Esta guía sirve para cualquier proveedor, también para nosotros.",
    sections: [
      {
        title: "Qué pedir por escrito",
        body: [
          "Antes de pedir presupuesto, resume en una página qué problema tienes, a quién afecta y qué programas usas. Si todos reciben lo mismo, las propuestas se podrán comparar.",
          "El código merece una línea propia en el contrato. En España, los derechos de un programa son de quien lo crea, o de su empresa si lo hace un empleado. Para que pasen a la tuya hay que cederlos por escrito. Si el contrato no dice el tiempo ni el territorio, la cesión dura cinco años y vale solo en el país donde se hace. Consulta el texto con un abogado.",
        ],
        table: {
          caption: "Qué debe decir la propuesta o el contrato",
          head: ["Punto", "Qué debe quedar escrito"],
          rows: [
            ["Alcance", "Qué se construye y qué se queda fuera"],
            ["Precio", "El importe y lo que se paga aparte"],
            ["Plazo", "Cuándo llega la primera entrega y cada cuánto hay demostración"],
            ["Cambios", "Cómo se presupuesta lo que surja a mitad de proyecto"],
            ["Código", "Que los derechos pasan a tu empresa, por cuánto tiempo y para qué países"],
            ["Cuentas", "Que el repositorio, el dominio y los servidores están a tu nombre"],
            ["Salida", "Qué te entregan si dejáis de trabajar juntos"],
          ],
        },
      },
      {
        title: "Cinco preguntas para cualquier proveedor",
        body: [
          "Haz las mismas preguntas a todos los proveedores y apunta lo que contesta cada uno.",
          "Háznoslas también a nosotros. En Qubelia, el alcance, el plazo y el precio se cierran antes de empezar. Hay una demostración cada quince días. El código, los datos, los accesos y la documentación son tuyos desde el primer día.",
        ],
        table: {
          caption: "Qué preguntar y qué respuesta buscas",
          head: ["Pregunta", "Una buena respuesta"],
          rows: [
            ["¿Quién escribe el código?", "Un nombre, y poder hablar con esa persona antes de firmar"],
            [
              "¿A nombre de quién están el repositorio, el dominio y los servidores?",
              "A nombre de tu empresa, desde el primer día",
            ],
            ["¿Qué se paga aparte?", "Una lista con importes: servidores, licencias, mantenimiento y cambios"],
            ["¿Qué veré funcionando en las primeras semanas?", "Una fecha concreta y demostraciones cada quince días"],
            ["¿Qué pasa si lo dejáis?", "Otro equipo puede seguir, porque ya tienes el código, los accesos y la documentación"],
          ],
        },
      },
      {
        title: "Autónomo, estudio pequeño o empresa grande",
        body: [
          "Autónomo o estudio pequeño: hablas con quien programa y sueles pagar menos estructura. El riesgo es depender de una persona. Se reduce si el repositorio, los accesos y la documentación están a tu nombre desde el primer día.",
          "Empresa grande: compensa si necesitas varios equipos a la vez, guardias de 24 horas o certificaciones que te exige tu cliente.",
          "En los dos casos, pide algo que puedas comprobar: una referencia, una demostración o código. Si no hay nada, empieza por un módulo pequeño.",
        ],
      },
      {
        title: "Señales de aviso",
        body: [
          "Desconfía de quien te da un precio cerrado sin haber preguntado cómo trabajas.",
          "Es mala señal que en la primera reunión se hable de tecnología y casi nada de tu problema.",
          "También lo es que no vayas a ver nada funcionando hasta el final.",
          "No aceptes que el repositorio o el dominio se queden a nombre del proveedor «por comodidad».",
          "Ten cuidado con quien dice que sí a todo. Un proveedor de fiar también te cuenta qué no hace.",
        ],
      },
      {
        title: "Cuándo es mejor un programa ya hecho",
        body: [
          "Elige un programa ya hecho si cubre el 90\u00a0% de lo que necesitas. Lo tendrás antes y te costará menos.",
          "Si el proceso todavía no está claro, espera. Primero se ordena y luego se programa.",
          "Espera también si nadie de tu empresa puede dedicar un rato cada quince días a revisar lo que se construye.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Qué precio puedo esperar?",
        a: `En Qubelia, un primer módulo cuesta ${priceBetween("software-a-medida")}. Un CRM o una intranet, por fases, ${priceBetween("crm-intranet-a-medida")}. Con cualquier proveedor, pregunta también qué se paga aparte.`,
      },
      {
        q: "¿Cuánto tarda un proyecto?",
        a: `En Qubelia, la primera entrega llega en ${weeksRange("software-a-medida")} y un proyecto completo dura de tres a seis meses. Si alguien te promete mucho menos, pregunta qué se queda fuera.`,
      },
      {
        q: "¿Conviene que el proveedor esté cerca?",
        a: "Ayuda al principio, porque puede ver en persona cómo trabajas. El resto del proyecto se puede llevar a distancia, con demostraciones por videollamada.",
      },
    ],
    sources: [
      {
        label: "Ley de Propiedad Intelectual, artículos 43, 45 y 97 (BOE)",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930",
      },
    ],
    cta: {
      text: "Cuéntanos qué problema tienes y haznos las cinco preguntas. Luego compara.",
      label: "Software a medida en Sevilla: precios y plazos",
      href: "/area/sevilla",
    },
  },
  {
    slug: "crm-a-medida-vs-hubspot-salesforce-pymes",
    title: "CRM a medida, HubSpot o Salesforce: cómo decidir",
    description:
      "Cuándo basta con HubSpot o Salesforce, cuándo compensa un CRM a medida, cómo se paga cada opción y qué comprobar antes de elegir.",
    h1: "CRM a medida, HubSpot o Salesforce: cómo decidir",
    date: "2026-04-09",
    updated: "2026-12-26",
    author: QUBELIA,
    tags: ["CRM", "Software a medida"],
    intro:
      "Un CRM es el programa donde tu empresa guarda los clientes, las conversaciones y las ventas. HubSpot y Salesforce ya están hechos y muchas empresas no necesitan más. Uno a medida compensa en menos casos, y conviene saber cuáles antes de gastar. Nosotros hacemos CRM a medida: tenlo en cuenta al leer.",
    sections: [
      {
        title: "Cuándo basta con HubSpot",
        body: [
          "HubSpot encaja si es tu primer CRM, el equipo es pequeño y vendes de una forma parecida a la de otras empresas.",
          "Tiene una versión gratuita para dos usuarios. Pruébala unas semanas antes de pagar nada.",
          "Mira en qué plan están las funciones que necesitas. La cuota va por usuario y sube con el plan.",
        ],
      },
      {
        title: "Cuándo encaja Salesforce",
        body: [
          "Salesforce encaja si necesitas muchas opciones, tienes varios departamentos trabajando sobre los mismos datos y alguien puede dedicarse a configurarlo.",
          "A la licencia hay que sumarle la puesta en marcha. Pide ese presupuesto aparte antes de comparar.",
        ],
      },
      {
        title: "Cuándo compensa un CRM a medida",
        body: [
          "Un CRM a medida compensa si tu venta tiene pasos que ninguno del mercado recoge sin apaños: presupuestos técnicos, visitas, aprobaciones, obras o instalaciones.",
          "También compensa si pagas muchas licencias y usas una parte pequeña de cada una.",
          "A cambio, hay que invertir más al principio, tarda más en llegar y el mantenimiento corre de tu cuenta.",
        ],
      },
      {
        title: "Cómo se paga cada opción",
        body: [
          "Haz la cuenta a tres años con tu número de usuarios. Suma en las tres opciones la puesta en marcha, las conexiones con otros programas y el mantenimiento.",
        ],
        table: {
          caption: "Qué se paga y precio publicado, a 26 de diciembre de 2026",
          head: ["Opción", "Qué se paga", "Precio publicado"],
          rows: [
            ["HubSpot", "Una cuota por usuario, según el plan", "Versión gratuita para dos usuarios, y planes de pago"],
            ["Salesforce", "Una cuota por usuario, según el plan", `Versión gratuita para dos usuarios; de pago, desde ${euros(25)} por usuario y mes`],
            ["A medida, con Qubelia", "El desarrollo, por fases", priceRange("crm-intranet-a-medida")],
          ],
        },
      },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta y cuánto tarda un CRM a medida?",
        a: `En Qubelia, un CRM a medida cuesta ${priceBetween("crm-intranet-a-medida")}, por fases. La primera entrega llega en ${weeksRange("crm-intranet-a-medida")}. El importe exacto se cierra antes de empezar.`,
      },
      {
        q: "¿Puedo pasar mis datos de HubSpot o Salesforce a otro CRM?",
        a: "Haz una exportación de prueba antes de decidir. Comprueba que salen también las notas, los correos y los archivos adjuntos, que suelen dar más trabajo que los contactos.",
      },
      {
        q: "¿Puedo empezar con un CRM ya hecho y cambiar después?",
        a: "Sí. Unos meses con un CRM ya hecho te enseñan qué usa de verdad tu equipo. Esa lista sirve de punto de partida si al final necesitas uno a medida.",
      },
      {
        q: "¿Un CRM a medida sirve para enviar campañas de correo?",
        a: "Puede, pero rehacer una herramienta de envíos sale caro. Lo razonable es conectar el CRM con una que ya exista.",
      },
    ],
    sources: [
      { label: "HubSpot: CRM gratuito", href: "https://www.hubspot.es/products/crm" },
      { label: "Salesforce: precios de ventas en España", href: "https://www.salesforce.com/es/sales/pricing/" },
      { label: "Salesforce: CRM gratuito, hasta dos usuarios", href: "https://www.salesforce.com/es/crm/free-crm/" },
    ],
    cta: {
      text: "Cuéntanos cómo vendes y qué programas usas. Si con un CRM ya hecho te basta, te lo diremos.",
      label: "Servicio de CRM e intranet a medida",
      href: "/servicios/crm-intranet-a-medida",
    },
  },
];

export const postsMeta: PostMeta[] = posts.map(toMeta);

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getPostsWithReadingTime() {
  return posts
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((post) => ({
      ...post,
      readingTime: estimateReadingTime(post),
    }));
}

export function getRelatedPosts(slug: string, limit = 3): PostMeta[] {
  const current = posts.find((p) => p.slug === slug);
  const filtered = posts.filter((p) => p.slug !== slug);

  if (!current) return filtered.slice(0, limit).map(toMeta);

  // Score by shared tags for better relevance
  const scored = filtered
    .map((p) => ({
      post: p,
      score: p.tags.filter((t) => current.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date));

  return scored.slice(0, limit).map((s) => toMeta(s.post));
}

function toMeta({ slug, title, description, h1, date, updated, author, tags }: Post): PostMeta {
  return { slug, title, description, h1, date, updated, author, tags };
}
