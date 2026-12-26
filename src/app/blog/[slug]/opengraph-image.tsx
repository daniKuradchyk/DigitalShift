import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getPost, posts } from "@/lib/posts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Título del artículo junto a un cubo blanco del que sale una pieza.";
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

/** La letra de los titulares. Si Google Fonts no contesta, la imagen sale con la de reserva. */
async function serif(text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@72,400&text=${encodeURIComponent(text)}`
    ).then((r) => r.text());
    const url = css.match(/url\((.+?)\) format\('truetype'\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : undefined;
  } catch {
    return undefined;
  }
}

type Cell = [x: number, y: number, z: number];

const EDGE = 62;
const BLUE = "#2747d6";
/** Colores de arriba, izquierda y derecha. */
const BODY = ["#ffffff", "#d6defb", "#aebcf2"];
const PIECE = ["#1b2960", "#0d1638", "#050919"];

/** Las 27 piezas del cubo, de la más lejana a la más cercana. */
const CELLS = [0, 1, 2]
  .flatMap((x) => [0, 1, 2].flatMap((y) => [0, 1, 2].map((z): Cell => [x, y, z])))
  .sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]);
const OUTER = CELLS.filter((cell) => cell.includes(2));

const point = ([x, y, z]: Cell) =>
  `${((x - y) * EDGE * Math.cos(Math.PI / 6)).toFixed(1)} ${(((x + y) / 2 - z) * EDGE).toFixed(1)}`;

/** Función y no componente: `ImageResponse` no ejecuta componentes dentro de un SVG. */
function block([x, y, z]: Cell, colors: string[]) {
  const faces: Cell[][] = [
    [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]],
    [[x, y + 1, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z], [x, y + 1, z]],
    [[x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z], [x + 1, y, z]],
  ];
  return faces.map((face, i) => (
    <path key={`${x}${y}${z}${i}`} d={`M${face.map(point).join("L")}Z`} fill={colors[i]} stroke={BLUE} strokeOpacity={0.28} />
  ));
}

/** Cada artículo saca una pieza distinta del cubo: la elige su dirección. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = getPost(slug)!.title;
  const mine = OUTER[[...slug].reduce((sum, char) => sum + char.charCodeAt(0), 0) % OUTER.length];
  const side = mine.lastIndexOf(2);
  const out = mine.map((v, axis) => (axis === side ? 3.35 : v)) as Cell;

  const [font, logo] = await Promise.all([
    serif(title),
    readFile(join(process.cwd(), "public/brand/logo-qubelia-512-dark.png"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: BLUE, color: "#fff", padding: "56px 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 680 }}>
          <img
            src={`data:image/png;base64,${logo}`}
            width={205}
            height={64}
            alt=""
            style={{ marginLeft: -6, filter: "brightness(0) invert(1)" }}
          />
          <div
            style={{
              fontFamily: "Newsreader",
              fontSize: title.length > 52 ? 74 : 86,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              textWrap: "balance",
            }}
          >
            {title}
          </div>
        </div>
        <svg width={470} height={520} viewBox="-235 -270 470 520" style={{ position: "absolute", right: 18, top: 72 }}>
          {CELLS.filter((cell) => cell !== mine).flatMap((cell) => block(cell, BODY))}
          {block(out, PIECE)}
        </svg>
      </div>
    ),
    { ...size, ...(font && { fonts: [{ name: "Newsreader", data: font, style: "normal", weight: 400 }] }) }
  );
}
