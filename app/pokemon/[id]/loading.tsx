
export default function Loading() {
  return (
    <main className="page detail" aria-busy="true">
      <span className="back">← Retour à la liste</span>
      <div className="hero skeleton" style={{ minHeight: 320 }} />
    </main>
  );
}
