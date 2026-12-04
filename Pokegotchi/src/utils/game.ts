
import { Stats } from "../types/Pokemon";

// Mantém os atributos entre 0 e 100.
export function updateStats(
  stats: Stats,
  changes: Partial<Stats>
): Stats {
  const next = { ...stats };

  (Object.keys(stats) as (keyof Stats)[]).forEach((key) => {
    next[key] = Math.max(
      0,
      Math.min(100, stats[key] + (changes[key] ?? 0))
    );
  });

  return next;
}

// Retorna uma mensagem de acordo com os atributos.
export function mood(s: Stats) {
  if (s.saciedade < 30) {
    return "Estou com fome!";
  }

  if (s.energia < 30) {
    return "Estou cansado.";
  }

  if (s.higiene < 30) {
    return "Preciso de um banho.";
  }

  if (s.felicidade < 30) {
    return "Estou triste.";
  }

  return "Estou ótimo!";
}
