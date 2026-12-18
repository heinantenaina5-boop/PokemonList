import { Suspense } from "react";
import Image from "next/image";
import Search from "@/components/Search";
import PokemonGrid from "@/components/PokemonGrid";
import GridSkeleton from "@/components/GridSkeleton";

type HomeProps = {
  searchParams: Promise<{ query?: string | string[] }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const { query } = await searchParams;
  const q = typeof query === "string" ? query : "";

  return (
    <main className="page">
      <header className="top">
        <h1>
          <Image src="/pokeball.svg" alt="" width={44} height={44} />
          Pokédex
        </h1>
        <p>Les 100 premiers Pokémon. Cherchez par nom ou par numéro.</p>
      </header>

      <Search placeholder="Ex : pikachu, 25…" defaultValue={q} />

      <Suspense key={q} fallback={<GridSkeleton />}>
        <PokemonGrid query={q} />
      </Suspense>
    </main>
  );
}
