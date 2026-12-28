/** Pokémon compartidos desde la app Native Hub (solo se usa en el servidor). */

export interface Pokemon {
  id: number;
  name: string;
  /** Pixel art, el mismo que muestra la app. */
  sprite: string | null;
  /** Ilustración grande, para la vista previa del enlace. */
  artwork: string | null;
}

export type PokemonResult =
  | { status: "ok"; pokemon: Pokemon }
  | { status: "missing" }
  | { status: "unavailable" };

interface ApiPokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string | null;
    other?: { "official-artwork"?: { front_default: string | null } };
  };
}

// Los datos no cambian. Solo se guardan los que existen, así que la caché no
// crece más allá del catálogo de la PokeAPI.
const cache = new Map<number, Pokemon>();

/** Reintenta una vez: a veces la primera conexión con la PokeAPI falla. */
async function request(id: number): Promise<Response> {
  const attempt = () =>
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, { signal: AbortSignal.timeout(4000) });
  try {
    const response = await attempt();
    if (response.status < 500) return response;
  } catch {
    // Se reintenta abajo.
  }
  return attempt();
}

export async function loadPokemon(rawId: string): Promise<PokemonResult> {
  if (!/^\d{1,5}$/.test(rawId)) return { status: "missing" };
  const id = Number(rawId);

  const hit = cache.get(id);
  if (hit) return { status: "ok", pokemon: hit };

  try {
    const response = await request(id);
    if (response.status === 404) return { status: "missing" };
    if (!response.ok) return { status: "unavailable" };

    const data = (await response.json()) as ApiPokemon;
    const pokemon: Pokemon = {
      id: data.id,
      name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
      sprite: data.sprites.front_default,
      artwork: data.sprites.other?.["official-artwork"]?.front_default ?? null,
    };
    cache.set(id, pokemon);
    return { status: "ok", pokemon };
  } catch {
    return { status: "unavailable" };
  }
}

const PALETTE = ["#3c7568", "#b4481f", "#3f689b", "#56752a", "#7c6bb0", "#9a5b1c"] as const;

/** Mismo color de fondo que en la app (pokemon_sprite.dart). */
export function pokemonColor(id: number): string {
  return PALETTE[Math.floor(Math.max(id - 1, 0) / 3) % PALETTE.length] ?? PALETTE[0];
}
