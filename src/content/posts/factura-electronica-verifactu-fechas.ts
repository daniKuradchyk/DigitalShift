import type { Post } from "@/types/blog";
import { euros, priceBetween, weeksRange } from "../prices";
import { QUBELIA } from "./author";

export const facturaElectronica: Post = {
  slug: "factura-electronica-verifactu-fechas",
  title: "Fechas de la factura electrónica y VERI*FACTU para pymes",
  description:
    "Factura electrónica obligatoria desde el 6 de octubre de 2027 o de 2028, según lo que facturaste en 2025. VERI*FACTU, antes del 6 de octubre de 2028.",
  h1: "Factura electrónica y VERI*FACTU: las fechas y lo que cambia en tu programa",
  date: "2026-12-26",
  author: QUBELIA,
  tags: ["Factura electrónica", "Integraciones", "ERP"],
  intro:
    "La factura electrónica entre empresas será obligatoria desde el 6 de octubre de 2027 para quien facturó más de 8 millones de euros en 2025, y desde el 6 de octubre de 2028 para el resto. Los programas de facturación tienen que cumplir VERI*FACTU antes del 6 de octubre de 2028, salvo en las empresas que están en el SII (el envío de los libros de IVA a Hacienda). En Qubelia recomendamos conectar un programa ya adaptado antes que encargar uno a medida.",
  sections: [
    {
      title: "En qué se diferencian la factura electrónica y VERI*FACTU",
      body: [
        "La factura electrónica cambia cómo envías la factura a otra empresa. VERI*FACTU cambia cómo la registra tu programa. Son dos normas distintas y pueden afectarte las dos.",
        "La factura electrónica obligatoria es un fichero de datos que lee el programa de tu cliente. Se envía por una plataforma privada que cumpla los requisitos o por la solución pública y gratuita de la Agencia Tributaria. Como factura obligatoria no valen un PDF ni un correo electrónico.",
        "Quien recibe la factura debe comunicar a la Agencia Tributaria si la rechaza y cuándo la paga. Si usa una plataforma privada, también tiene que decir a quien se la envió si la acepta o la rechaza y cuándo la paga. Cada pago se comunica en cuatro días como máximo, sin contar sábados, domingos ni festivos nacionales.",
        "VERI*FACTU, o Verifactu, es el nombre corriente del reglamento de los programas de facturación, el Real Decreto 1007/2023. Cada factura, también el tique, lleva un código QR y deja un registro que no se puede cambiar sin que se note.",
      ],
    },
    {
      title: "Qué fecha le toca a cada empresa",
      body: [
        "Si tu empresa facturó 8 millones de euros o menos en 2025, emitirás factura electrónica a otras empresas desde el 6 de octubre de 2028. Tu programa de facturación tiene que cumplir VERI*FACTU antes de ese día, salvo que estés en el SII.",
        "Los proveedores que facturaron más de 8 millones de euros en 2025 te emitirán factura electrónica desde el 6 de octubre de 2027, aunque tú aún no estés obligado. Durante doce meses te darán también un PDF, salvo que aceptes solo la electrónica.",
        "El SII es obligatorio si facturas más de 6 millones de euros, si estás en el registro de devolución mensual del IVA o si formas parte de un grupo de IVA.",
        "La fecha de VERI*FACTU ha cambiado tres veces desde 2025. La vigente a 26 de diciembre de 2026 sale del Real Decreto-ley 43/2026, que el Congreso convalidó el 22 de diciembre.",
      ],
      table: {
        caption: "Fechas por tipo de empresa, según lo que facturó en 2025 a efectos del IVA",
        head: ["Tipo de empresa", "Factura electrónica", "VERI*FACTU", "Comunicar rechazos y pagos"],
        rows: [
          [
            "Más de 8 millones de euros en 2025",
            "6 de octubre de 2027",
            "No le afecta mientras esté en el SII",
            "6 de octubre de 2027",
          ],
          [
            "Sociedad con 8 millones de euros o menos",
            "6 de octubre de 2028",
            "Antes del 6 de octubre de 2028, salvo si está en el SII",
            "6 de octubre de 2028",
          ],
          [
            "Autónomo o comunidad de bienes con 8 millones de euros o menos",
            "6 de octubre de 2028",
            "Antes del 6 de octubre de 2028, salvo si está en el SII",
            "6 de octubre de 2029",
          ],
        ],
      },
    },
    {
      title: "A quién no afecta cada norma",
      body: [
        "La factura electrónica no es obligatoria si vendes a particulares, si das un tique sin los datos del cliente o si tu cliente está establecido fuera de España. Las facturas a la Administración siguen, en general, su propio sistema.",
        "VERI*FACTU no afecta a quien está en el SII ni a quien tiene el domicilio fiscal en el País Vasco o Navarra. Tampoco a quien hace todas sus facturas a mano o tiene una exención expresa. Eso sí, las facturas a mano dejarán de valer entre empresas cuando te obligue la factura electrónica.",
        "Una empresa de Sevilla sigue la norma estatal aunque venda a clientes de Bilbao.",
        "Si tu negocio está en recargo de equivalencia o en el régimen simplificado del IVA (módulos), en general no tienes que emitir factura a particulares. A una empresa, a un autónomo, a la Administración o a quien la necesite para Hacienda, sí. Y si estás en recargo de equivalencia y declaras el IRPF por estimación directa, como las farmacias, tienes que emitirla siempre. Las que hagas a empresas y autónomos serán electrónicas desde la fecha de la tabla que te toque. VERI*FACTU te afecta por todas las que emitas con un programa.",
        "Este artículo no es asesoramiento fiscal: confirma tu caso con tu gestoría.",
      ],
    },
    {
      title: "Qué tiene que hacer tu programa de facturación",
      body: [
        "Para cumplir VERI*FACTU, el programa tiene que guardar un registro de cada factura al emitirla, enlazado con el anterior, y avisar si alguien lo altera. También tiene que poner el código QR y poder enviar los registros a la Agencia Tributaria.",
        "Para la factura electrónica, el programa tiene que generar el fichero en uno de los cuatro formatos que admite la norma (UBL, CII, EDIFACT o Facturae). Lo envía por una plataforma privada que cumpla los requisitos o por la solución pública, que solo acepta UBL.",
        `El programa de facturación tiene que mostrar su declaración responsable, el escrito en el que el fabricante certifica que cumple VERI*FACTU. A partir del 6 de octubre de 2028, tener un programa de facturación sin esa declaración se sanciona con una multa fija de ${euros(50000)} por cada ejercicio, según el artículo 201 bis de la Ley General Tributaria.`,
      ],
    },
    {
      title: "Si facturas desde un ERP, un CRM o un Excel",
      body: [
        "Un ERP (el programa de gestión general) o un CRM (el de clientes y ventas) que emite facturas tiene que cumplir VERI*FACTU. Si alguien modificó a medida la parte que registra las facturas, esa modificación necesita su propia declaración responsable.",
        "Un CRM que solo guarda clientes y presupuestos queda fuera de VERI*FACTU. Si además genera proformas o borradores de factura, tienen que quedar guardados y vinculados a la factura final.",
        "Un Excel usado solo para escribir, imprimir y guardar facturas queda fuera de VERI*FACTU. Si genera los libros de IVA o la contabilidad, entra. Una factura hecha en Excel no vale como factura electrónica obligatoria.",
      ],
    },
    {
      title: "Qué conviene pedir ya a tu proveedor",
      body: [
        "Pide a tu proveedor la declaración responsable de la versión que usas y la fecha en que tendrá lista la factura electrónica. Los fabricantes deben ofrecer programas adaptados a VERI*FACTU desde el 29 de julio de 2025, salvo en contratos de mantenimiento plurianuales anteriores.",
        "Pregunta también por qué plataforma enviará y recibirá facturas, cómo se conecta con tu ERP o tu tienda y si podrás exportar los registros. Si tu programa ya no tiene mantenimiento, la responsabilidad de cambiarlo es tuya.",
      ],
    },
    {
      title: "Por qué recomendamos conectar en vez de encargar un programa de facturación",
      body: [
        "Un programa de facturación a medida tiene las mismas obligaciones que uno comercial, pero cada cambio de la norma lo paga solo tu empresa. Además, quien lo fabrica firma una declaración responsable por cada versión.",
        `En Qubelia hacemos software a medida con base en Sevilla y, aun así, para facturar recomendamos un programa ya adaptado, al que tu ERP o tu CRM le pasen los datos. Conectar dos sistemas cuesta con nosotros ${priceBetween("automatizacion-integraciones")}, y la primera entrega llega en ${weeksRange("automatizacion-integraciones")}.`,
        "No compensa contratar a Qubelia si haces pocas facturas al mes, si tu programa ya trae la conexión que necesitas o si te basta la aplicación gratuita de la Agencia Tributaria.",
      ],
    },
  ],
  faqs: [
    {
      q: "¿Puedo seguir enviando las facturas en PDF por correo?",
      a: "Puedes enviar facturas en PDF por correo a otras empresas de España hasta que te obligue la factura electrónica, si aceptan recibirlas así. A particulares y a clientes de fuera de España podrás seguir enviándoselas, también con su aceptación.",
    },
    {
      q: "¿VERI*FACTU obliga a enviar todas las facturas a Hacienda?",
      a: "No. Hay dos maneras de cumplir. En el modo que se llama VERI*FACTU, el programa envía cada registro a Hacienda en el momento. Cuando la norma ya obligue, quien empiece a usarlo tendrá que seguir al menos hasta que acabe el año. En el otro modo no se envía nada, pero el programa firma los registros y guarda un historial de uso. De las facturas electrónicas entre empresas, Hacienda sí recibe el original o una copia.",
    },
    {
      q: "¿Hay alguna opción gratuita?",
      a: "Sí. La Agencia Tributaria ya ofrece una aplicación gratuita que cumple VERI*FACTU y tendrá otra para la factura electrónica. La de VERI*FACTU no emite tiques ni te deja llevarte los registros a otro programa.",
    },
    {
      q: "¿Puedo conservar mi programa antiguo para consultar facturas?",
      a: "Sí, si puedes demostrar que ya no emite facturas. A partir del 6 de octubre de 2028, tener un programa sin adaptar que todavía pueda emitirlas es sancionable aunque no lo uses. La Agencia Tributaria aconseja exportar los registros en vez de conservar el programa.",
    },
  ],
  sources: [
    {
      label: "Agencia Tributaria, calendario de la factura electrónica",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/calendario-implantacion.html",
    },
    {
      label: "Agencia Tributaria, preguntas sobre el inicio de la factura electrónica: qué año cuenta y convivencia con el PDF",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/preguntas-frecuentes/15-inicio-aplicacion-efectiva.html",
    },
    {
      label: "Agencia Tributaria, quiénes están obligados a la factura electrónica y en qué operaciones",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/cuestiones-generales/quienes-estan-obligados-que-operaciones-incluyen.html",
    },
    {
      label: "Agencia Tributaria, preguntas sobre el ámbito de la factura electrónica: aspectos generales",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/preguntas-frecuentes/02-ambito-aplicacion-reglamento-facturacion-generales.html",
    },
    {
      label: "Agencia Tributaria, preguntas sobre el ámbito de la factura electrónica: empresas",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/preguntas-frecuentes/03-ambito-subjetivo-aplicacion.html",
    },
    {
      label: "Agencia Tributaria, preguntas sobre qué se comunica a quien envió la factura",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/preguntas-frecuentes/11-obligacion-informar-emisor-sobre-factura.html",
    },
    {
      label: "Agencia Tributaria, preguntas sobre el ámbito de la factura electrónica: operaciones",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/preguntas-frecuentes/04-ambito-objetivo-aplicacion.html",
    },
    {
      label: "Agencia Tributaria, preguntas sobre las plataformas y la solución pública",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/preguntas-frecuentes/06-sistema-espanol-factura-electronica.html",
    },
    {
      label: "Agencia Tributaria, preguntas sobre la factura electrónica obligatoria",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/preguntas-frecuentes/09-factura-electronica-obligatoria-cuestiones-generales.html",
    },
    {
      label: "Real Decreto 238/2026, de factura electrónica entre empresas y profesionales (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-7295",
    },
    {
      label: "Agencia Tributaria, nota sobre la ampliación del plazo de VERI*FACTU",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html",
    },
    {
      label: "Real Decreto-ley 43/2026, disposición final primera: nueva fecha de VERI*FACTU (BOE)",
      href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24701",
    },
    {
      label: "Convalidación del Real Decreto-ley 43/2026 (BOE)",
      href: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-27040",
    },
    {
      label: "Real Decreto 1007/2023, reglamento de los programas de facturación (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-2023-24840",
    },
    {
      label: "Orden HAC/1177/2024, especificaciones técnicas de VERI*FACTU (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-2024-22138",
    },
    {
      label: "Real Decreto 1619/2012, reglamento de facturación: código QR y aceptación del PDF (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696",
    },
    {
      label: "Agencia Tributaria, preguntas frecuentes sobre VERI*FACTU",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/preguntas-frecuentes.html",
    },
    {
      label: "Agencia Tributaria, a quién afecta VERI*FACTU: Excel, proformas y facturas a mano",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/preguntas-frecuentes/cuestiones-generales-ambitos-aplicacion.html",
    },
    {
      label: "Agencia Tributaria, conceptos y definiciones de VERI*FACTU",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/preguntas-frecuentes/cuestiones-generales-conceptos-definiciones.html",
    },
    {
      label: "Agencia Tributaria, declaración responsable de los programas de facturación",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/preguntas-frecuentes/certificacion-sistemas-informaticos-declaracion-responsable.html",
    },
    {
      label: "Ley General Tributaria, artículo 201 bis: sanciones (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186#a2-2",
    },
    {
      label: "Agencia Tributaria, quién está en el SII",
      href: "https://sede.agenciatributaria.gob.es/Sede/iva/suministro-inmediato-informacion/informacion-general.html",
    },
    {
      label: "Agencia Tributaria, aplicación gratuita de VERI*FACTU",
      href: "https://sede.agenciatributaria.gob.es/Sede/ayuda/consultas-informaticas/presentacion-declaraciones-ayuda-tecnica/aplicacion-gratuita-verifactu-aeat/acceso-identificacion.html",
    },
  ],
  cta: {
    text: "Si tu programa ya cumple pero tu equipo sigue copiando datos de un sitio a otro, miramos contigo si se puede conectar.",
    label: "Servicio de automatización e integraciones",
    href: "/servicios/automatizacion-integraciones",
  },
};
