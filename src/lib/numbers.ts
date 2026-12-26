const formatter = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 6, useGrouping: false });

/** Lee un número escrito a la española: 18.000, 18.000,50 o 18000,5. El punto solo es decimal si no separa miles: 18000.5 o 18.000.50. */
export function parseNumber(value: string): number | undefined {
  if (/^\s*[-\u2010-\u2015\u2212]/.test(value)) return 0;
  const clean = value.replace(/['\u2019\u00b4`]/g, ",").replace(/[^\d.,]/g, "").replace(/\.$/, "").replace(/^([1-9]\d{0,2}(?:\.\d{3})+)\.(\d{1,2})$/, "$1,$2");
  const spanish = clean.includes(",") || /^[1-9]\d{0,2}(\.\d{3})+$/.test(clean);
  const parsed = Number(spanish ? clean.replace(/\./g, "").replace(",", ".") : clean);
  return clean === "" || !Number.isFinite(parsed) ? undefined : parsed;
}

/** El número tal como se ha entendido, para enseñarlo en el campo al salir de él. */
export function echoNumber(value: string, integer = false): string {
  const parsed = parseNumber(value);
  return parsed === undefined ? "" : formatter.format(integer ? Math.floor(parsed) : parsed);
}
