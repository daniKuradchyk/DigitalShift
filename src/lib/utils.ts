export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" "); 
}

/** Admite tildes y eñes, pero no erratas como «ana@empresa.es.» o «ana@empresa..es». */
export function isEmail(value: string) {
  return /^[^\s@,;]+@[^\s@.,;]+(\.[^\s@.,;]+)+$/.test(value);
}