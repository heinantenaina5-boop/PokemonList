import { NextRequest, NextResponse } from "next/server";
import { filterPokemon, getPokemonList } from "@/lib/pokemon";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query") ?? "";

  try {
    const pokemons = await getPokemonList();
    const results = filterPokemon(pokemons, query);
    return NextResponse.json({ count: results.length, results });
  } catch {
    return NextResponse.json(
      { error: "PokéAPI est injoignable pour le moment" },
      { status: 502 }
    );
  }
}
