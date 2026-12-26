# Qubelia — Sistema de diseño (noviembre de 2026)

Sustituye al brief corporativo anterior (blanco, Geist y sin movimiento). La web gira ahora
alrededor de una pieza: el cubo del logo, al que le falta una esquina, y la esquina que lo
completa. Lema: «Cada pieza, en su sitio.»

## Dos temas

El tema lo fija `<html data-theme="dia|noche">`. Un script en `<head>` (`THEME_BOOT`, en
`src/components/experience/themes.ts`) lo decide antes de pintar: primero la elección guardada
(`localStorage["qubelia-tema"]`) y, si no hay, la preferencia del sistema. El conmutador está en
la cabecera (`ThemeToggle.tsx`).

| | Día | Noche |
|---|---|---|
| Fondo / tinta | `#f1f2f5` / `#0b1024` | `#05070f` / `#eef1fa` |
| Titulares | Newsreader (serif), peso 400 | Archivo al 114 % de ancho, peso 500 |
| Texto | Geist | Geist |
| Rótulos | Geist Mono, mayúsculas, entre paréntesis | igual |

El panel azul (`--cta-bg`, `#2747d6`) es igual en los dos temas: contacto, cierres de página
(`.band-dark`) y pie.

## Reglas

1. **Nada de colores fijos en los componentes.** Usa las utilidades de tema: `text-ink`,
   `text-soft`, `text-mute`, `text-faint`, `bg-page`, `bg-surface`, `bg-field`, `border-line`,
   `border-line-strong`, `text-brand`, `text-danger`. En SVG y estilos en línea, `currentColor`
   o `var(--ink)`, `var(--line)`, `var(--brand)`… Las variables viven en `src/app/globals.css`.
2. **`bg-brand-600` es azul fijo** (botones y fondos con texto blanco). Para texto o bordes
   azules que deban leerse en los dos temas, `text-brand` / `border-brand`.
3. **Dentro de `.band-dark` el blanco es correcto** (`text-white`, `border-white/30`): el panel
   re-mapea las variables.
4. **Los titulares no llevan peso ni familia propios.** Una regla global les pone la tipografía
   del tema; no añadas `font-semibold` esperando que mande.
5. **Botones**: componente `Button` (píldora con relleno que sube). Variantes: `primary`
   (tinta), `ghost` (contorno), `shine` (azul). Sobre el panel azul: `xp-btn xp-btn--invert`.
6. **Movimiento**: revelados al entrar (`Rise`, `Fade`), cifras que cuentan (`Counter`) y
   efectos ligados al scroll, todo en `src/components/experience/motion.tsx`. Respeta
   `prefers-reduced-motion` (hay una regla global y los componentes la consultan).

## La pieza

`src/components/experience/stage.ts` dibuja 125 vóxeles en un `<canvas>` 2D, sin librerías.
Cada sección de la home marca con `data-stage="hero|cloud|layers|flow|columns|window|floor|cta|gap|under|plank|name|piece|seal|out"`
la forma que toma la pieza cuando esa sección pasa por el centro de la pantalla. Se puede
arrastrar para girarla, cambia de paleta con el tema y encaja cuando el cursor se posa en el
botón de contacto (`stageBus.slot`). Las paletas están en `themes.ts`; sus fondos deben coincidir
con `--bg` y `--cta-bg`.

Las seis escenas de `gap` a `seal` son de «Trabaja con nosotros». Ahí la pieza que falta son 27
puntos, uno por letra del abecedario: al escribir en el formulario, cada letra distinta sale volando
y ocupa su celda (`stageBus.letters`, `glyphs`, `fromX`, `fromY`). En la escena `name` de móvil, la
posición y el tamaño del cubo se repiten en `--foot` (`experience.css`): si cambia uno, cambia el otro.

## Qué no tocar sin revisar

- Contrato del formulario (`ContactForm.tsx` → `POST /api/contact`): nombres de campo,
  consentimiento y eventos de analítica.
- El `<h1>` de la home lleva dentro el rótulo «Software a medida / …» a propósito (SEO).
- Las respuestas de las preguntas frecuentes están siempre en el documento: las usa el
  marcado `FAQPage` de `src/app/page.tsx`.
- Enlaces del pie (`Footer.tsx`): son el enlazado interno de todo el sitio.
