export default function NotFound() {
  return (
    <main className="home-main">
      <section className="home-cta">
        <p className="eyebrow">404 · PAGE INTROUVABLE</p>
        <h1>Cette page n’existe pas.</h1>
        <p>Le lien est peut-être incorrect ou la page a été déplacée.</p>
        <div className="hero-actions"><a className="button" href="/">Retour à l’accueil</a><a className="button-ghost" href="/games">Explorer les jeux</a></div>
      </section>
    </main>
  );
}
