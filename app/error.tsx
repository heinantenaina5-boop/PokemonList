"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="page">
      <h1>Une erreur est survenue</h1>
      <p className="empty">
        Impossible de joindre PokéAPI pour le moment. Vérifiez votre connexion puis réessayez.
      </p>
      <button className="retry" onClick={() => reset()}>Réessayer</button>
    </main>
  );
}
