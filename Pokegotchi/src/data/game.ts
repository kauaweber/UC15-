
import { Stats } from "../types/Pokemon";

export const starters = [
  "bulbasaur",
  "charmander",
  "squirtle",
];

// Atributos iniciais do Pokémon.
export const initialStats: Stats = {
  saciedade: 100,
  felicidade: 100,
  energia: 100,
  higiene: 100,
};

// Níveis necessários para cada evolução.
export const evolutions: Record<
  string,
  { name: string; level: number }
> = {
  bulbasaur: {
    name: "ivysaur",
    level: 16,
  },
  ivysaur: {
    name: "venusaur",
    level: 32,
  },
  charmander: {
    name: "charmeleon",
    level: 16,
  },
  charmeleon: {
    name: "charizard",
    level: 36,
  },
  squirtle: {
    name: "wartortle",
    level: 16,
  },
  wartortle: {
    name: "blastoise",
    level: 36,
  },
};

// Ações disponíveis para o jogador.
export const actions: {
  label: string;
  icon: string;
  changes: Partial<Stats>;
  xp: number;
}[] = [
  {
    label: "Alimentar",
    icon: "food-apple",
    changes: {
      saciedade: 25,
    },
    xp: 0,
  },
  {
    label: "Brincar",
    icon: "gamepad-variant",
    changes: {
      felicidade: 20,
      energia: -10,
      saciedade: -5,
    },
    xp: 20,
  },
  {
    label: "Dormir",
    icon: "sleep",
    changes: {
      energia: 35,
    },
    xp: 0,
  },
  {
    label: "Limpar",
    icon: "shower",
    changes: {
      higiene: 30,
    },
    xp: 0,
  },
  {
    label: "Treinar",
    icon: "star",
    changes: {
      energia: -15,
      saciedade: -10,
      higiene: -5,
    },
    xp: 50,
  },
];
