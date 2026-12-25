/** Plazo común para todas las consultas de una misma petición, no para cada una. */
const DB_TIMEOUT_MS = 5000;

/**
 * `fetch` para el cliente de Supabase de una sola petición: el plazo cuenta desde esta llamada,
 * así que no sirve para un cliente reutilizado.
 *
 * Si la base acepta la conexión y no contesta, la consulta termina en error (`TimeoutError`) como
 * con cualquier otro fallo, y la ruta sigue y avisa por email en vez de quedarse esperando.
 */
export function fetchWithDbTimeout(): typeof fetch {
  const signal = AbortSignal.timeout(DB_TIMEOUT_MS);
  return (input, init) => fetch(input, { ...init, signal });
}
