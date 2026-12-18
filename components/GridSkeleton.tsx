
export default function GridSkeleton() {
  return (
    <ul className="grid" aria-busy="true" aria-label="Chargement des Pokémon">
      {Array.from({ length: 12 }, (_, i) => (
        <li key={i} className="card skeleton" />
      ))}
    </ul>
  );
}
