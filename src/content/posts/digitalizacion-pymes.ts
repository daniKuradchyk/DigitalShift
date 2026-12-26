import type { Post } from "@/types/blog";
import { euros, priceBetween, thousands, weeksRange } from "../prices";
import { QUBELIA } from "./author";

export const digitalizacion: Post = {
  slug: "digitalizacion-pymes-espana-guia-2026",
  title: "Ayudas a la digitalización de pymes en Sevilla",
  description:
    "Qué ayudas siguen abiertas para digitalizar una pyme en Sevilla, cuánto pagan, qué pasa con Kit Digital en 2027 y por dónde empezar sin ayuda.",
  h1: "Ayudas a la digitalización de pymes en Sevilla, abiertas y cerradas",
  date: "2026-04-07",
  updated: "2026-12-26",
  author: QUBELIA,
  tags: ["Ayudas", "Digitalización", "Pymes"],
  intro:
    "A 26 de diciembre de 2026 siguen abiertas dos subvenciones de la Junta de Andalucía que pueden pagar un programa informático. LEADER es para proyectos en 88 municipios de la provincia de Sevilla, sin la capital. La otra es para sociedades de cinco años como máximo que abran un establecimiento. Fuera de esos dos casos no hemos encontrado otra subvención abierta para digitalizar una pyme. Kit Digital y Pyme Digital están cerrados.",
  sections: [
    {
      title: "Qué ayudas siguen abiertas y cuáles han cerrado",
      body: [
        "Una ayuda abierta puede cerrar antes de tiempo. La de la Junta para el crecimiento de pymes duraba hasta el 30 de diciembre de 2027 y cerró el 8 de julio de 2026, porque las solicitudes superaban el presupuesto. Antes de preparar los papeles, comprueba que la tuya sigue abierta.",
      ],
      table: {
        caption: "Comprobado en webs y boletines oficiales el 26 de diciembre de 2026",
        head: ["Ayuda", "Estado", "Plazo", "Cuánto paga"],
        rows: [
          [
            "LEADER (Junta de Andalucía)",
            "Abierta",
            "Hasta el 31 de diciembre de 2028 o fin del crédito",
            `65\u00a0%, hasta ${euros(200000)}`,
          ],
          [
            "Puesta en marcha de pequeñas empresas (Junta de Andalucía)",
            "Abierta",
            "Hasta el 30 de diciembre de 2027 o fin del crédito",
            `Del 55 al 75\u00a0%, hasta ${euros(1000000)}`,
          ],
          [
            "ICO Crecimiento Exportadores (ICO)",
            "Abierta",
            "Hasta el 31 de diciembre de 2028 o fin de los fondos",
            `Es un préstamo: desde ${euros(50000)}, hasta el 80\u00a0% de la inversión y con el interés rebajado`,
          ],
          [
            "Modernización digital (Ayuntamiento de Alcalá de Guadaíra)",
            "Cerrada",
            "Del 14 de septiembre al 13 de octubre de 2026",
            `Hasta el 70\u00a0%, máximo ${euros(3000)}; industria 4.0, hasta el 60\u00a0%, máximo ${euros(25000)}`,
          ],
          [
            "Pyme Digital (Cámara de Sevilla)",
            "Cerrada",
            "Del 26 de febrero al 4 de marzo de 2026",
            "85\u00a0%, hasta 6.366,50\u00a0€",
          ],
          [
            "Kit Digital (Red.es)",
            "Cerrada",
            "Último cierre, el 31 de octubre de 2025",
            `De 3.000 a ${euros(29000)}, según la plantilla`,
          ],
          [
            "Modernización digital (Ayuntamiento de Sevilla)",
            "Cerrada",
            "Cerró en octubre de 2025",
            `80\u00a0%, hasta ${euros(5000)}`,
          ],
          [
            "Comercio y artesanía (Junta de Andalucía)",
            "Cerrada",
            "Del 6 de mayo al 5 de junio de 2025",
            `100\u00a0%, hasta ${euros(40000)} con un solo establecimiento`,
          ],
        ],
      },
    },
    {
      title: "Qué paga LEADER y a quién deja fuera",
      body: [
        `LEADER paga el 65\u00a0% del gasto, hasta ${euros(200000)} por proyecto. Pueden pedirla pymes, autónomos y comunidades de bienes con un proyecto en alguno de los 88 municipios que cubre en la provincia. Entran, por ejemplo, Utrera, Écija, Carmona, Osuna y La Rinconada.`,
        "No entran la capital ni otros 17 municipios de su alrededor, como Dos Hermanas, Alcalá de Guadaíra, Mairena del Aljarafe, Tomares o Camas. Una empresa de la capital con un centro de trabajo en La Rinconada puede pedirla para ese centro.",
        `LEADER cubre comprar, diseñar o desarrollar programas informáticos, dentro de un proyecto que modernice la empresa. Las cuotas de uso, seis meses como máximo. No paga compras sueltas ni ayudas de menos de ${euros(3000)}. El sector agrario tiene sus propias líneas.`,
        "El proyecto necesita 60 puntos de 100 y cada comarca pone sus criterios. En la de La Rinconada, la innovación da 5 puntos. Responder a las necesidades de la zona da hasta 20, y el tamaño de la empresa, otros 20 como máximo. Un proyecto que solo sea un programa puede no llegar.",
        `LEADER se concede por orden de llegada mientras quede dinero. Cada comarca de Sevilla salió en 2026 con entre ${thousands(519785)} y ${euros(732279)} para la línea en la que entran estas empresas, lo justo para dos o tres ayudas de ${euros(200000)}. Pregunta cuánto queda al grupo de desarrollo rural de tu comarca, que es quien la tramita.`,
        "En LEADER pagas primero y, por lo general, cobras al terminar. Hay un anticipo de hasta el 50\u00a0% si presentas un aval. Solo cuenta lo que contrates después de presentar la solicitud.",
      ],
    },
    {
      title: "Qué paga la ayuda de puesta en marcha y a quién deja fuera",
      body: [
        "Esta ayuda la da Andalucía TRADE, la agencia de la Junta para las empresas. Paga del 55 al 75\u00a0% de la inversión, hasta un millón de euros. Cubre equipos informáticos y programas, salvo sistemas operativos y ofimática. Admite facturas de los seis meses anteriores a la solicitud.",
        `Es para sociedades registradas hace cinco años como máximo que todavía no hayan repartido beneficios. Tienen que abrir un establecimiento en Andalucía, que puede estar en la capital, e invertir más de ${euros(30000)}. También necesitan un capital de al menos el 15\u00a0% de la inversión, o fondos propios por esa cantidad si ya han cerrado tres ejercicios.`,
        "Los autónomos no entran. Solo valen las actividades de una lista cerrada, sobre todo industria e informática. Quedan fuera el comercio, la hostelería, el transporte, las asesorías y casi toda la construcción.",
        `El plazo acaba el 30 de diciembre de 2027 o cuando se agoten los ${euros(7500000)} previstos para toda Andalucía.`,
      ],
    },
    {
      title: "Qué préstamos da el ICO",
      body: [
        `ICO Crecimiento Exportadores es un préstamo. Empieza en ${euros(50000)}, financia hasta el 80\u00a0% de la inversión, programas incluidos, y rebaja el interés hasta un punto. Lo que pidas para programas se devuelve entero: el ICO solo puede perdonar parte de otros gastos, como las ferias. Vale también para empresas de la capital.`,
        "Es para sociedades con cuatro años o más que importan o exportan más del 5\u00a0% de lo que facturan. También entran algunas proveedoras de sectores expuestos a los aranceles. Pide las cuentas de los dos últimos años auditadas o revisadas, o un aval. Los autónomos no entran.",
        `Si ni importas ni exportas, está ICO Crecimiento, que también da directamente el ICO. Es para pymes con cuatro años o más a las que les cuesta conseguir financiación. Pide las cuentas de los dos últimos años auditadas o revisadas, o un aval. Empieza en ${euros(50000)} y llega al 80\u00a0% de la inversión, programas incluidos. Se puede pedir hasta el 31 de diciembre de 2027.`,
      ],
    },
    {
      title: "Kit Digital y Pyme Digital en 2027: en qué punto están",
      body: [
        "Las convocatorias de Kit Digital han terminado. Las últimas cerraron el 31 de octubre de 2025.",
        "Red.es prepara Kit Digital II, con 200 millones de euros previstos de inicio. Por ahora solo ha abierto una consulta, hasta el 1 de febrero de 2027. El documento aclara que no es una convocatoria y no da fecha para pedir la ayuda.",
        `Pyme Digital, de la Cámara de Sevilla, pagó en 2026 el 85\u00a0% de un gasto de hasta ${euros(7490)}, es decir, 6.366,50\u00a0€ como máximo. Pedía facturar al menos ${euros(100000)} y repartió 54 plazas por sorteo. El software a medida solo entraba como excepción.`,
        "El plazo de Pyme Digital duró una semana o menos en 2024, 2025 y 2026. La página del programa no anuncia fechas para 2027.",
      ],
    },
    {
      title: "Por dónde empezar a digitalizar tu empresa",
      body: [
        "Empieza por un solo proceso, aquel en el que alguien teclea el mismo dato dos veces. Apunta durante dos semanas las horas que se van ahí y calcula cuánto cuestan al año.",
        "Antes de encargar un programa a medida, busca uno ya hecho que resuelva el proceso que has elegido. La Oficina Digitalización Pyme de la Cámara de Sevilla asesora gratis y te prepara un plan.",
        "Si vas a pedir LEADER, presenta la solicitud antes de contratar.",
        "La factura electrónica entre empresas será obligatoria, haya ayuda o no. Empieza el 6 de octubre de 2027 si en 2025 facturaste más de 8 millones de euros, y el 6 de octubre de 2028 para el resto.",
      ],
    },
    {
      title: "Cuándo contratar a Qubelia y cuándo no",
      body: [
        "No contrates a Qubelia si un programa ya hecho cubre el 90\u00a0% de lo que necesitas, si el problema está sin definir o si nadie de tu empresa puede dedicarle un rato cada quince días.",
        `Qubelia encaja cuando ningún programa resuelve tu proceso o cuando los que usas no comparten datos. Automatizar un proceso o conectar dos programas cuesta ${priceBetween("automatizacion-integraciones")}, con la primera entrega en ${weeksRange("automatizacion-integraciones")}. Un primer módulo de software a medida cuesta ${priceBetween("software-a-medida")}, con la primera entrega en ${weeksRange("software-a-medida")}.`,
        "Haz las cuentas sin la ayuda. Si solo salen con subvención, espera o empieza por algo más pequeño.",
      ],
    },
  ],
  faqs: [
    {
      q: "¿Habrá Kit Digital en 2027?",
      a: "Red.es prepara una segunda edición, Kit Digital II, pero a 26 de diciembre de 2026 no hay convocatoria ni fecha para pedirla: solo una consulta abierta hasta el 1 de febrero de 2027. La primera edición está cerrada: las últimas convocatorias terminaron el 31 de octubre de 2025.",
    },
    {
      q: "¿Hay ayudas para digitalizar a un autónomo en Sevilla?",
      a: "LEADER admite autónomos con un proyecto en alguno de los 88 municipios que cubre en la provincia de Sevilla. La ayuda de puesta en marcha de la Junta y el préstamo ICO Crecimiento Exportadores son solo para sociedades. Para un préstamo, pregunta en tu banco por la línea ICO Empresas y Emprendedores: admite autónomos y financia proyectos de digitalización. La publicada es la de 2026: confirma que sigue abierta.",
    },
    {
      q: "¿Hay ayudas que paguen software a medida?",
      a: "LEADER puede pagar software a medida si forma parte de un proyecto en uno de los 88 municipios de Sevilla que cubre. Pyme Digital lo trataba como una excepción y la ayuda del Ayuntamiento de Sevilla de 2025 lo excluía.",
    },
    {
      q: "¿Espero a que salga una ayuda o empiezo ya?",
      a: "Empieza ya si el proyecto compensa sin subvención, porque ninguna ayuda está garantizada. Si vas a pedir LEADER, presenta antes la solicitud, porque no paga lo contratado con anterioridad. La ayuda de puesta en marcha sí admite facturas de los seis meses anteriores.",
    },
  ],
  sources: [
    {
      label: "Junta de Andalucía, ayudas LEADER para promotores: plazo y trámites",
      href: "https://www.juntadeandalucia.es/organismos/agriculturapescaaguaydesarrollorural/areas/desarrollo-rural/tramitacion-ayudas-dr-2023-2027/paginas/ayudas-leader-intervencion-7119-2-promotores.html",
    },
    {
      label: "Junta de Andalucía, grupos de desarrollo rural de Sevilla, con sus municipios",
      href: "https://www.juntadeandalucia.es/organismos/agriculturapescaaguaydesarrollorural/areas/desarrollo-rural/tramitacion-ayudas-dr-2023-2027/paginas/ayudas-leader-intervencion-7119-2-promotores-sevilla.html",
    },
    {
      label: "Bases de LEADER: Orden de 3 de febrero de 2026 (BOJA)",
      href: "https://www.juntadeandalucia.es/eboja/2026/29/BOJA26-029-00163-1654-01_00332877.pdf",
    },
    {
      label: "Convocatoria de LEADER: Resolución de 13 de abril de 2026 (BOJA)",
      href: "https://www.juntadeandalucia.es/eboja/2026/76/BOJA26-076-00061-5258-01_00336495.pdf",
    },
    {
      label: "Criterios de LEADER en la Gran Vega de Sevilla, la comarca de La Rinconada (PDF)",
      href: "https://www.juntadeandalucia.es/sites/default/files/inline-files/2026/04/Listado%20de%20criterios%20SE60.pdf",
    },
    {
      label: "Presupuesto de LEADER en el Aljarafe-Doñana, el más bajo de Sevilla (PDF)",
      href: "https://www.juntadeandalucia.es/sites/default/files/inline-files/2026/04/Tipolog%C3%ADas%20e%20importes%20SE10.pdf",
    },
    {
      label: "Presupuesto de LEADER en el Bajo Guadalquivir, el más alto de Sevilla (PDF)",
      href: "https://www.juntadeandalucia.es/sites/default/files/inline-files/2026/04/Tipolog%C3%ADas%20e%20importes%20SE20.pdf",
    },
    {
      label: "Andalucía TRADE, incentivos para el desarrollo industrial",
      href: "https://www.andaluciatrade.es/financiacion-empresarial/incentivos-para-las-empresas/incentivos-para-desarrollo-industrial/",
    },
    {
      label: "Bases de la ayuda de puesta en marcha: Decreto 114/2024 (BOJA)",
      href: "https://www.juntadeandalucia.es/eboja/2024/120/BOJA24-120-00092-46837-01_00303787.pdf",
    },
    {
      label: "Convocatoria de la ayuda de puesta en marcha (BOJA)",
      href: "https://www.juntadeandalucia.es/eboja/2024/130/BOJA24-130-00011-47565-01_00304515.pdf",
    },
    {
      label: "Cierre de la ayuda al crecimiento de pymes, 8 de julio de 2026 (BOJA)",
      href: "https://www.juntadeandalucia.es/boja/2026/130/BOJA26-130-00002-9138-01_00340371.pdf",
    },
    {
      label: "ICO Crecimiento Exportadores",
      href: "https://www.ico.es/web/ico-online/ico-crecimiento-exportadores",
    },
    { label: "ICO Crecimiento: condiciones", href: "https://www.ico.es/ico-crecimiento" },
    {
      label: "ICO Empresas y Emprendedores: condiciones",
      href: "https://www.ico.es/ico-empresas-y-emprendedores",
    },
    { label: "Acelera Pyme (Red.es), Kit Digital", href: "https://www.acelerapyme.gob.es/kit-digital" },
    {
      label: "Red.es, convocatorias finalizadas",
      href: "https://sede.red.gob.es/es/convocatorias-y-ayudas?field_fecha_fin_plazo_value=2&items_per_page=50",
    },
    {
      label: "Importes de Kit Digital: Orden TDF/435/2024 (BOE)",
      href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2024-9523",
    },
    {
      label: "Red.es, consulta sobre Kit Digital II (PDF)",
      href: "https://sede.red.gob.es/RestExterno/rest/documentoservice/obtenerBinarioDocumento/MTk3OTA3MQ==",
    },
    {
      label: "Cámara de Sevilla, Pyme Digital 2026",
      href: "https://camaradesevilla.com/programas/innovacion-y-transformacion-digital/pymes-digital/",
    },
    {
      label: "Cámara de Sevilla, convocatoria de Pyme Digital 2026 (PDF)",
      href: "https://camaradesevilla.com/wp-content/uploads/2026/02/Convocatoria-Pyme-Digital-2026_Sorteo.pdf",
    },
    {
      label: "Cámara de Sevilla, gastos que cubría Pyme Digital 2026 (PDF)",
      href: "https://camaradesevilla.com/wp-content/uploads/2026/02/2026_Anexo-II.-Tipologia-y-Justificacion-de-Gastos-elegibles-Fase-de-Ayudas-1.pdf",
    },
    {
      label: "Cámara de Sevilla, Pyme Digital 2025",
      href: "https://camaradesevilla.com/programas/innovacion-y-transformacion-digital/pymes-digital-2025/",
    },
    {
      label: "Cámara de Sevilla, Pyme Digital 2024",
      href: "https://camaradesevilla.com/programas/innovacion-y-transformacion-digital/pymes-digital-2024/",
    },
    {
      label: "Cámara de Sevilla, Oficina Digitalización Pyme",
      href: "https://camaradesevilla.com/oficinadigitalizacionpyme/",
    },
    {
      label: "Ayuntamiento de Alcalá de Guadaíra, modernización digital 2026",
      href: "https://www.alcaladeguadaira.es/servicios-municipales/desarrollo-economico-economia-e-industria/subvenciones-modernizacion-digital-y-mejora-de-la-competitividad-de-las-pymes",
    },
    {
      label: "Ayuntamiento de Sevilla, convocatoria de modernización digital 2025 (Base de Datos Nacional de Subvenciones)",
      href: "https://www.infosubvenciones.es/bdnstrans/GE/es/convocatoria/857312",
    },
    {
      label: "Ayuntamiento de Sevilla, extracto de esa convocatoria (BOP de Sevilla)",
      href: "https://bopsevilla.dipusevilla.es/export/sites/bop/.galleries/Documentos-Anuncios-en-PDF/firmado-1758495776305-final-4223ec6f-1.pdf",
    },
    {
      label: "Bases de la ayuda al comercio y la artesanía (BOJA)",
      href: "https://www.juntadeandalucia.es/boja/2024/197/3",
    },
    {
      label: "Convocatoria de la ayuda al comercio y la artesanía, 2025 (BOJA)",
      href: "https://www.juntadeandalucia.es/eboja/2025/83/BOJA25-083-00002-6134-01_00319735.pdf",
    },
    {
      label: "Agencia Tributaria, inicio de la factura electrónica entre empresas",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/preguntas-frecuentes/15-inicio-aplicacion-efectiva.html",
    },
  ],
  cta: {
    text: "Cuéntanos qué proceso quieres digitalizar. Si te basta con un programa ya hecho, te lo diremos.",
    label: "Software a medida en Sevilla: precios y plazos",
    href: "/area/sevilla",
  },
};
