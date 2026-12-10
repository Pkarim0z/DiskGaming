import { games } from '../../../data/games';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export default function GameDetails({ params }: { params: { slug: string } }) {
  const game = games.find((item) => item.slug === params.slug);
  if (!game) notFound();

  const message = encodeURIComponent(`Bonjour DiskGaming, je suis intéressé par l'installation de ${game.name}. Est-ce disponible ?`);
  const whatsapp = `https://wa.me/?text=${message}`;

  return (
    <main className="detail-main">
      <a className="back-link" href="/games">← Retour au catalogue</a>
      <section className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg,#111315 0%,rgba(17,19,21,.88) 55%,rgba(17,19,21,.3)),url('${game.image}')` }}>
        <div>
          <p className="eyebrow">DISKGAMING / JEU PC</p>
          <h1>{game.name}</h1>
          <p>{game.description}</p>
          <div className="tags"><span>{game.genre}</span><span>{game.pcLevel}</span><span>{game.multiplayer}</span></div>
          <p className="price">${game.price.toFixed(2)} USD <span className={`availability-inline ${game.available ? 'in-stock' : 'out-stock'}`}>{game.available ? 'Disponible' : 'Indisponible'}</span></p>
          <a className="button" href={whatsapp} target="_blank" rel="noreferrer">{game.available ? 'Demander l’installation via WhatsApp' : 'Demander ce jeu via WhatsApp'}</a>
        </div>
      </section>
      <section className="requirements">
        <div className="requirements-title"><h2>Configuration PC</h2><p>Ces informations sont indicatives. Les performances réelles dépendent de la configuration et des paramètres.</p></div>
        <div className="requirements-grid">
          <article className="requirement-panel"><h3>Minimum</h3><dl><dt>CPU</dt><dd>{game.cpuMin}</dd><dt>RAM</dt><dd>{game.ramMin}</dd><dt>GPU</dt><dd>{game.gpuMin}</dd><dt>Stockage</dt><dd>{game.size} GB</dd></dl></article>
          <article className="requirement-panel recommended"><h3>Recommandé (indicatif)</h3><dl><dt>CPU</dt><dd>{game.cpuRec}</dd><dt>RAM</dt><dd>{game.ramRec}</dd><dt>GPU</dt><dd>{game.gpuRec}</dd><dt>Stockage</dt><dd>{game.size} GB</dd></dl></article>
        </div>
      </section>
      <section className="detail-info"><h2>Informations</h2><div className="info-grid"><div><span>Année de sortie</span><strong>{game.releaseYear}</strong></div><div><span>Plateforme</span><strong>{game.platform}</strong></div><div><span>Mode</span><strong>{game.multiplayer}</strong></div><div><span>Genre</span><strong>{game.genre}</strong></div></div><p className="disclaimer">{game.compatibility} Les exigences peuvent varier selon les mises à jour et les paramètres graphiques. DiskGaming ne garantit pas un nombre spécifique d’images par seconde.</p></section>
    </main>
  );
}
