import { receivedCount, type CollectionShare } from "./collection";
import { formatDateOnly } from "./format";

// The WhatsApp progress message for the group (F2). Counts only, never who:
// it doesn't even receive the household labels (CHARTER principle 3).
export const AGREED_DATE_LABEL = "Fecha límite para pagar (la decide el grupo)";

export type ProgressInput = {
  shares: Pick<CollectionShare, "state">[];
  agreedDate?: string | null; // "YYYY-MM-DD"
  // Week 16 F1: she ordered before 100%. Still counts only, never who.
  orderedAnyway?: boolean;
};

export function buildProgressMessage({ shares, agreedDate, orderedAnyway = false }: ProgressInput): string {
  const total = shares.length;
  const received = receivedCount(shares);
  if (orderedAnyway && received < total) {
    const missing = total - received;
    return `Vecinos: ya se pidió la pipa para no quedarnos sin agua. ${received} de ${total} ya dieron su parte; ${missing === 1 ? "falta 1" : `faltan ${missing}`} por pagarla.`;
  }
  const lines = [`Vecinos: juntando para la pipa, ${received} de ${total} ya dieron su parte.`];
  if (agreedDate) lines.push(`${AGREED_DATE_LABEL}: ${formatDateOnly(agreedDate)}.`);
  lines.push(received === total ? "Ya estamos todos: se pide la pipa." : "Cuando estemos todos, se pide.");
  return lines.join(" ");
}
