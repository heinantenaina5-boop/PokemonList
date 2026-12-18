const API = "https://pokeapi.co/api/v2";

export const MAX_POKEMON = 100;

export type PokemonSummary = {
  id: number;
  name: string;
};

export type PokemonStat = {
  name: string;
  value: number;
};

export type PokemonDetails = {
  id: number;
  name: string;
  frName: string;
  genus?: string;
  description?: string;
  height: number;
  weight: number;
  types: string[];
  abilities: string[];
  stats: PokemonStat[];
  baseExperience: number | null;
};

interface ListApi {
  results: { name: string }[];
}

interface PokemonApi {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number | null;
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
}

interface SpeciesApi {
  names: { name: string; language: { name: string } }[];
  flavor_text_entries: { flavor_text: string; language: { name: string } }[];
  genera: { genus: string; language: { name: string } }[];
}

export const spriteUrl = (id: number | string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

export const listSpriteUrl = (id: number | string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

export const typeColors: Record<string, string> = {
  normal: "#A8A77A", fire: "#EE8130", water: "#6390F0", electric: "#F7D02C",
  grass: "#7AC74C", ice: "#96D9D6", fighting: "#C22E28", poison: "#A33EA1",
  ground: "#E2BF65", flying: "#A98FF3", psychic: "#F95587", bug: "#A6B91A",
  rock: "#B6A136", ghost: "#735797", dragon: "#6F35FC", dark: "#705746",
  steel: "#B7B7CE", fairy: "#D685AD",
};

export const typeNamesFr: Record<string, string> = {
  normal: "Normal", fire: "Feu", water: "Eau", electric: "Électrik",
  grass: "Plante", ice: "Glace", fighting: "Combat", poison: "Poison",
  ground: "Sol", flying: "Vol", psychic: "Psy", bug: "Insecte",
  rock: "Roche", ghost: "Spectre", dragon: "Dragon", dark: "Ténèbres",
  steel: "Acier", fairy: "Fée",
};

export const statNamesFr: Record<string, string> = {
  hp: "PV", attack: "Attaque", defense: "Défense",
  "special-attack": "Att. Spé.", "special-defense": "Déf. Spé.", speed: "Vitesse",
};

export async function getPokemonList(): Promise<PokemonSummary[]> {
  const res = await fetch(`${API}/pokemon?limit=${MAX_POKEMON}`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error("Impossible de charger la liste des Pokémon");
  const data: ListApi = await res.json();
  return data.results.map((p, i) => ({ id: i + 1, name: p.name }));
}

export function filterPokemon(pokemons: PokemonSummary[], query: string): PokemonSummary[] {
  const q = query.trim().toLowerCase().replace("#", "");
  if (!q) return pokemons;
  return pokemons.filter(
    (p) =>
      p.name.includes(q) ||
      String(p.id) === q ||
      String(p.id).padStart(3, "0") === q
  );
}

export async function getPokemonDetails(id: number | string): Promise<PokemonDetails> {
  const [pRes, sRes] = await Promise.all([
    fetch(`${API}/pokemon/${id}`, { next: { revalidate: 86400 } }),
    fetch(`${API}/pokemon-species/${id}`, { next: { revalidate: 86400 } }),
  ]);
  if (!pRes.ok) throw new Error("Pokémon introuvable");
  const p: PokemonApi = await pRes.json();
  const s: SpeciesApi | null = sRes.ok ? await sRes.json() : null;

  const frName = s?.names.find((n) => n.language.name === "fr")?.name;
  const frText = s?.flavor_text_entries
    .find((e) => e.language.name === "fr")
    ?.flavor_text.replace(/[\n\f]/g, " ");
  const genus = s?.genera.find((g) => g.language.name === "fr")?.genus;

  return {
    id: p.id,
    name: p.name,
    frName: frName || p.name,
    genus,
    description: frText,
    height: p.height / 10,
    weight: p.weight / 10,
    types: p.types.map((t) => t.type.name),
    abilities: p.abilities.map((a) => a.ability.name),
    stats: p.stats.map((st) => ({ name: st.stat.name, value: st.base_stat })),
    baseExperience: p.base_experience,
  };
}
