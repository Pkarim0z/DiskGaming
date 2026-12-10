'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="home-main">
      <section className="home-cta">
        <h1>Une erreur est survenue.</h1>
        <p>Veuillez réessayer. Si le problème persiste, contactez DiskGaming.</p>
        <button className="button" onClick={reset}>Réessayer</button>
        <a className="button-ghost" href="/contact">Contact</a>
      </section>
    </main>
  );
}
