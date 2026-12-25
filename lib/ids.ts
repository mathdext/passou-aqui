const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

/** Identificador curto e fácil de ditar, sem 0/O nem 1/I. */
export function createId(prefix: string, length = 6): string {
  const values = crypto.getRandomValues(new Uint8Array(length));
  return `${prefix}-${Array.from(values, (v) => ALPHABET[v % ALPHABET.length]).join("")}`;
}
