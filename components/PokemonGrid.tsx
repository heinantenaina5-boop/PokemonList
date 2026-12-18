import Link from "next/link";
import Image from "next/image";
import { filterPokemon, getPokemonList, listSpriteUrl } from "@/lib/pokemon";

type PokemonGridProps = {
  query: string;
};

export default async function PokemonGrid({ query }: PokemonGridProps) {
  const pokemons = await getPokemonList();
  const results = filterPokemon(pokemons, query);

  if (results.length === 0) {
    return (
      <p className="empty">
        Aucun Pokémon ne correspond à « {query} ». Vérifiez l’orthographe ou
        essayez un numéro entre 1 et 100.
      </p>
    );
  }

  return (
    <>
      <p className="count" aria-live="polite">
        {results.length} / {pokemons.length} Pokémon
      </p>
      <ul className="grid">
        {results.map((p) => (
          <li key={p.id}>
            <Link href={`/pokemon/${p.id}`} className="card">
              <span className="num">#{String(p.id).padStart(3, "0")}</span>
              <Image src={listSpriteUrl(p.id)} alt="" width={96} height={96} />
              <span className="name">{p.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
