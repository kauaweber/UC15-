
import { Pokemon } from "../types/Pokemon";

// Busca os dados do Pokémon na API.
export async function getPokemon(name: string): Promise<Pokemon> {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name}`
  );

  if (!response.ok) {
    throw new Error("Não foi possível carregar o Pokémon.");
  }

  const data = await response.json();

  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other["official-artwork"].front_default ||
      data.sprites.front_default,
    types: data.types.map(
      (item: { type: { name: string } }) => item.type.name
    ),
  };
}
