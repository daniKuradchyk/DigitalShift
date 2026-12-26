import type { Post } from "@/types/blog";
import { priceBetween, weeksRange } from "../prices";
import { QUBELIA } from "./author";

export const proveedorDesaparece: Post = {
  slug: "que-pasa-si-tu-proveedor-de-software-desaparece",
  title: "Qué pasa si tu proveedor de software cierra o desaparece",
  description:
    "Si el código, los datos y las cuentas son tuyos, sigues con otro equipo. Qué dice la ley, qué cláusulas pedir y qué hacer la primera semana.",
  h1: "Qué pasa si tu proveedor de software cierra o desaparece",
  date: "2026-12-26",
  author: QUBELIA,
  tags: ["Software a medida", "Proveedores"],
  intro:
    "Si tu proveedor de software cierra, el programa sigue funcionando mientras alguien pague el servidor y el dominio. Con el código, los datos y las cuentas a nombre de tu empresa, contratas a otro equipo y sigues. Sin ellos, quizá toque rehacerlo. Este artículo no es asesoramiento jurídico: si hay un conflicto, consulta a un abogado.",
  sections: [
    {
      title: "Qué pierdes y qué conservas si cierra tu proveedor",
      body: [
        "Conservas el programa y los datos si están en cuentas de tu empresa. Si están en cuentas del proveedor, duran lo que dure su última factura pagada. En los dos casos pierdes a quien sabe por qué el programa está hecho así y a quien respondía cuando algo fallaba.",
        "Si el programa es una suscripción que aloja el proveedor, exporta tus datos cuanto antes: se apagará con él.",
      ],
    },
    {
      title: "Qué debe estar a nombre de tu empresa",
      body: [
        "El dominio, el servidor, el repositorio (donde se guarda el código), las cuentas de servicios y las copias de seguridad deben estar a nombre de tu empresa. El proveedor entra como invitado, con un usuario que puedas retirar.",
      ],
      table: {
        caption: "Qué revisar hoy",
        head: ["Qué", "Cómo debe estar", "Si es del proveedor"],
        rows: [
          [
            "Dominio",
            "Tu empresa es la titular y alguien de la casa, el contacto administrativo",
            "En un .es, solo pueden renovarlo el contacto administrativo o el de facturación",
          ],
          ["Servidor", "Cuenta y tarjeta de tu empresa", "Se apaga cuando deja de pagarse"],
          ["Repositorio", "Cuenta de tu empresa, con el código al día", "Otro equipo no puede seguir"],
          ["Servicios (correo, cobros)", "Alta con un correo de tu empresa", "Dejan de funcionar"],
          ["Copias de seguridad", "Cuenta tuya y restauración probada", "Se pierden con su cuenta"],
        ],
      },
    },
    {
      title: "De quién es el código si el contrato no lo aclara",
      body: [
        "Si el contrato no lo aclara, los derechos sobre el código son, en principio, del proveedor, aunque lo hayas pagado. La Ley de Propiedad Intelectual se los da al empresario cuando el programa lo crea un empleado suyo (artículo 97.4). No prevé nada parecido para un encargo a otra empresa.",
        "Aun sin los derechos, la ley te deja corregir y adaptar el programa en lo necesario para seguir usándolo, salvo que el contrato lo prohíba (artículo 100.1). La copia de seguridad que necesites para usarlo no te la puede impedir ni el contrato (artículo 100.2).",
        "Tener una copia del código es otra cuestión. En 2003 el Tribunal Supremo confirmó que un proveedor debía indemnizar a su cliente por no entregar el código de un programa hecho a medida, cuyo desarrollo había costeado el cliente, y por no terminar el proyecto (sentencia 492/2003). El proveedor alegaba que la entrega no se había pactado. El cliente, a su vez, tuvo que pagar lo que aún debía. Es un caso concreto y no garantiza el resultado de otro.",
      ],
    },
    {
      title: "Qué cláusulas pedir en el contrato",
      body: [
        "Pide que los derechos pasen a tu empresa por escrito (artículo 45 de la Ley de Propiedad Intelectual) y en exclusiva (artículo 48), para cualquier país y por todo el plazo legal. Incluye el permiso para modificar el programa y para encargar cambios a otros. Si el contrato no dice plazo ni territorio, la cesión dura cinco años y vale solo en el país donde se hace (artículo 43.2).",
        "Pide tener el código y la documentación al día en tu repositorio. Si el proveedor se niega, propón que deposite una copia ante notario y pactad cuándo puedes retirarla. El notario puede aceptar el depósito o no (artículo 216 del Reglamento Notarial).",
        "Pide la devolución de los datos en un formato que puedas abrir y el borrado de sus copias. Si hay datos personales, el contrato tiene que recogerlo (artículo 28 del Reglamento General de Protección de Datos). Si es una suscripción que aloja el proveedor, el Reglamento europeo de Datos ya obliga a que el contrato te deje cambiar de proveedor con dos meses de aviso como máximo y te dé al menos treinta días para sacar tus datos (artículo 25).",
        "Pide poder resolver el contrato si el proveedor no responde en los días que fijéis, con horas de traspaso a precio pactado. La cláusula que lo resuelve si entra en concurso no suele servir: la Ley Concursal la da por no puesta (artículo 156).",
      ],
    },
    {
      title: "Qué hacer la primera semana sin tu proveedor",
      body: [
        "Días 1 y 2: copia la base de datos, los ficheros y el código mientras tengas acceso, y paga lo que venza. Un dominio .es caducado deja de funcionar y hay cinco días para pagarlo, según Red.es.",
        "Si había datos de personas y no los recuperas, o no sabes quién los tiene, puede ser una brecha de seguridad. Hay 72 horas para avisar a la Agencia Española de Protección de Datos, salvo que el riesgo para esas personas sea improbable.",
        "Día 3: cambia las contraseñas de administrador y reclama el código, los accesos y la documentación por escrito, con acuse de recibo y fecha límite.",
        "Día 4: busca al proveedor en el Registro Público Concursal, que es gratuito. Si está en concurso, tienes un mes desde el día siguiente a su publicación en el BOE para comunicar lo que te debe (artículo 28 de la Ley Concursal). Si es una microempresa, son veinte días hábiles desde la apertura (artículos 697 quinquies y 706).",
        "Día 5: pide a otro equipo que instale tu copia en un servidor de pruebas. Si lleva datos de personas, firma antes con él un contrato de tratamiento de datos. Si arranca, eliges con calma. Si no arranca, ya sabes qué falta.",
      ],
    },
    {
      title: "Cuánto cuesta que otro equipo retome el programa",
      body: [
        "El coste de retomar un programa depende de lo que reciba el equipo nuevo, y nadie puede darte una cifra fiable sin ver el código. Lo abaratan el código completo, la documentación y una tecnología extendida. Lo encarecen las partes perdidas y las conexiones con otros programas.",
        `Pide primero una revisión a precio cerrado que compare retomar y rehacer. En Qubelia, rehacer un programa empieza por un primer módulo, que cuesta ${priceBetween("software-a-medida")}, con la primera entrega en ${weeksRange("software-a-medida")}.`,
      ],
    },
    {
      title: "Qué pasa si la que desaparece es Qubelia",
      body: [
        "Si desaparece Qubelia, sigues con quien quieras. El código, los datos, los accesos y la documentación son de tu empresa desde el primer día.",
        "No compensa contratar a Qubelia si tu proveedor responde: pídele antes la cesión y los accesos por escrito. Tampoco si un programa ya hecho cubre el 90\u00a0% de lo que necesitas.",
      ],
    },
  ],
  faqs: [
    {
      q: "¿Puedo seguir usando el programa si el proveedor ha cerrado?",
      a: "En principio sí, si está en cuentas de tu empresa y la licencia no tenía fecha de fin.",
    },
    {
      q: "¿Puede otro equipo modificar el programa?",
      a: "Sí, si tu empresa tiene cedidos los derechos. Sin cesión, solo puede hacer lo necesario para que sigas usándolo, salvo que el contrato diga otra cosa (artículo 100 de la Ley de Propiedad Intelectual).",
    },
    {
      q: "¿Y si el proveedor era un autónomo y ha fallecido?",
      a: "Los derechos sobre el código pasan a sus herederos (artículo 42 de la Ley de Propiedad Intelectual): pídeles la cesión que falte. La que tuvieras por escrito se mantiene, porque los contratos obligan por lo general a los herederos (artículo 1257 del Código Civil).",
    },
    {
      q: "¿Es más arriesgado contratar a una empresa pequeña?",
      a: "En una cosa sí: cierran más. En 2024 desapareció el 9,8\u00a0% de las empresas españolas sin asalariados y el 0,6\u00a0% de las de 10 o más, según el INE. El daño es menor si el código está en tu repositorio y otra persona puede instalar el programa con la documentación.",
    },
  ],
  sources: [
    {
      label: "Ley de Propiedad Intelectual, artículo 42: herencia de los derechos (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a42",
    },
    {
      label: "Ley de Propiedad Intelectual, artículo 43: duración y territorio de la cesión (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a43",
    },
    {
      label: "Ley de Propiedad Intelectual, artículo 45: cesión por escrito (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a45",
    },
    {
      label: "Ley de Propiedad Intelectual, artículo 48: cesión en exclusiva (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a48",
    },
    {
      label: "Ley de Propiedad Intelectual, artículo 97: de quién son los derechos de un programa (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a97",
    },
    {
      label: "Ley de Propiedad Intelectual, artículo 100: qué puede hacer quien usa el programa (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930#a100",
    },
    {
      label: "Tribunal Supremo, sentencia 492/2003, de 17 de mayo, ECLI:ES:TS:2003:3348 (texto en vLex)",
      href: "https://vlex.es/vid/incumplimiento-contractual-perjuicios-15728055",
    },
    {
      label: "Reglamento Notarial, artículo 216: depósito ante notario (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1944-6578#a216",
    },
    {
      label:
        "Reglamento General de Protección de Datos, artículos 28 (contrato con quien trata tus datos) y 33 (aviso de una brecha) (BOE)",
      href: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807",
    },
    {
      label: "Reglamento (UE) 2023/2854, de Datos, artículo 25: cambiar de proveedor de un servicio en la nube (BOE)",
      href: "https://www.boe.es/doue/2023/2854/L00001-00071.pdf",
    },
    {
      label: "Ley Concursal, artículo 28: plazo para comunicar lo que te deben (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-4859#a2-10",
    },
    {
      label: "Ley Concursal, artículo 156: cláusulas que resuelven el contrato por el concurso (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-4859#a1-68",
    },
    {
      label: "Ley Concursal, artículo 560: el Registro público concursal es gratuito (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-4859#a5-72",
    },
    {
      label: "Ley Concursal, artículo 697 quinquies: plazo si el deudor es una microempresa y continúa (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-4859#a6-125",
    },
    {
      label: "Ley Concursal, artículo 706: plazo si la microempresa se liquida (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-4859#a7-18",
    },
    {
      label: "Registro Público Concursal, buscador",
      href: "https://www.publicidadconcursal.es/",
    },
    {
      label: "Código Civil, artículo 1257: los contratos obligan a los herederos (BOE)",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#art1257",
    },
    {
      label: "Dominios .es (Red.es), preguntas frecuentes sobre la renovación",
      href: "https://www.dominios.es/es/sobre-dominios/faqs",
    },
    {
      label: "INE, demografía armonizada de empresas, año 2024",
      href: "https://www.ine.es/dyngs/Prensa/DAE2024.htm",
    },
  ],
  cta: {
    text: "Qubelia hace software a medida con base en Sevilla, con el alcance, el plazo y el precio cerrados antes de empezar. El código, los datos y los accesos son tuyos desde el primer día.",
    label: "Servicio de software a medida",
    href: "/servicios/software-a-medida",
  },
};
