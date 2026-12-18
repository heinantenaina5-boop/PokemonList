import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MAX_POKEMON,
  getPokemonDetails,
  spriteUrl,
  typeColors,
  typeNamesFr,
  statNamesFr,
} from "@/lib/pokemon";

type PokemonPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return Array.from({ length: MAX_POKEMON }, (_, i) => ({ id: String(i + 1) }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PokemonPageProps): Promise<Metadata> {
  const { id } = await params;
  const p = await getPokemonDetails(id);
  return { title: `${p.frName} — Pokédex`, description: p.description };
}

export default async function PokemonPage({ params }: PokemonPageProps) {
  const { id } = await params;
  const n = Number(id);
  const p = await getPokemonDetails(id);
  const main = typeColors[p.types[0]] || "#888";

  return (
    <main className="page detail">
      <Link href="/" className="back">← Retour à la liste</Link>

      <section className="hero" style={{ "--main": main } as React.CSSProperties}>
        <Image src={spriteUrl(p.id)} alt={p.frName} width={280} height={280} priority />
        <div>
          <p className="num">#{String(p.id).padStart(3, "0")}</p>
          <h1>{p.frName}</h1>
          {p.genus && <p className="genus">{p.genus}</p>}
          <div className="types">
            {p.types.map((t) => (
              <span key={t} className="chip" style={{ background: typeColors[t] }}>
                {typeNamesFr[t] || t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {p.description && <p className="desc">{p.description}</p>}

      <dl className="facts">
        <div><dt>Taille</dt><dd>{p.height} m</dd></div>
        <div><dt>Poids</dt><dd>{p.weight} kg</dd></div>
        <div><dt>Talents</dt><dd className="cap">{p.abilities.join(", ")}</dd></div>
        {p.baseExperience !== null && (
          <div><dt>Exp. de base</dt><dd>{p.baseExperience}</dd></div>
        )}
      </dl>

      <section>
        <h2>Statistiques</h2>
        <ul className="stats">
          {p.stats.map((s) => (
            <li key={s.name}>
              <span>{statNamesFr[s.name] || s.name}</span>
              <b>{s.value}</b>
              <div className="bar">
                <i style={{ width: `${Math.min(100, (s.value / 160) * 100)}%`, background: main }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <nav className="pager" aria-label="Pokémon voisins">
        {n > 1 ? <Link href={`/pokemon/${n - 1}`}>← n°{n - 1}</Link> : <span />}
        {n < MAX_POKEMON ? <Link href={`/pokemon/${n + 1}`}>n°{n + 1} →</Link> : <span />}
      </nav>
    </main>
  );
}
