import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <h1>Page introuvable</h1>
      <p className="empty">Seuls les Pokémon numéros 1 à 100 sont disponibles.</p>
      <Link href="/" className="back">← Retour à la liste</Link>
    </main>
  );
}
