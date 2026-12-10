'use client';

import { useLanguageCurrency } from './LanguageCurrencyProvider';
import { useMemo, useState } from 'react';
import { games } from '../data/games';
import { whatsappUrl } from '../lib/whatsapp';

export default function GamesCatalogue() {
  const { formatPrice, t } = useLanguageCurrency();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [pcLevel, setPcLevel] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [ram, setRam] = useState('All');
  const [mode, setMode] = useState('All');
  const [sort, setSort] = useState('featured');

  const genres = ['All', ...new Set(games.map((game) => game.genre))];

  const filteredGames = useMemo(() => {
    let result = games.filter((game) => {
      const matchesSearch = game.name.toLowerCase().includes(search.toLowerCase());
      const matchesGenre = genre === 'All' || game.genre === genre;
      const matchesPC = pcLevel === 'All' || game.pcLevel === pcLevel;
      const matchesAvailability = availability === 'All' || (availability === 'Available' ? game.available : !game.available);
      const matchesRam = ram === 'All' || Number.parseInt(game.ramMin) <= Number.parseInt(ram);
      const matchesMode = mode === 'All' || game.multiplayer === mode;
      return matchesSearch && matchesGenre && matchesPC && matchesAvailability && matchesRam && matchesMode;
    });

    if (sort === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'sizeAsc') result = [...result].sort((a, b) => a.size - b.size);
    if (sort === 'sizeDesc') result = [...result].sort((a, b) => b.size - a.size);
    if (sort === 'priceAsc') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'newest') result = [...result].sort((a, b) => b.releaseYear - a.releaseYear);
    if (sort === 'low') result = [...result].sort((a, b) => (a.pcLevel === 'Low-end' ? 0 : 1) - (b.pcLevel === 'Low-end' ? 0 : 1));
    return result;
  }, [search, genre, pcLevel, availability, ram, mode, sort]);

  return (
    <main className="games-main">
      <section className="games-heading">
        <p className="eyebrow">DISKGAMING / CATALOGUE</p>
        <h1>Catalogue de <span>jeux PC</span></h1>
        <p>Recherchez un jeu, vérifiez les exigences PC et contactez-nous pour demander l’installation.</p><a className="button-ghost" href="/contact">Contact et assistance</a>
      </section>

      <section className="filters" aria-label="Filtres des jeux">
        <label>Recherche<input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un jeu..." /></label>
        <label>Genre<select value={genre} onChange={(e) => setGenre(e.target.value)}>{genres.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Niveau PC<select value={pcLevel} onChange={(e) => setPcLevel(e.target.value)}>{['All','Low-end','Mid-range','High-end'].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Disponibilité<select value={availability} onChange={(e) => setAvailability(e.target.value)}>{['All','Available','Unavailable'].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>RAM minimale<select value={ram} onChange={(e) => setRam(e.target.value)}>{['All','4','8','12','16','32'].map((item) => <option key={item} value={item}>{item === 'All' ? 'Any' : `≤ ${item} GB`}</option>)}</select></label>
        <label>Mode<select value={mode} onChange={(e) => setMode(e.target.value)}>{['All','Single-player','Multiplayer'].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Trier par<select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Sélection</option><option value="name">Nom A–Z</option><option value="newest">Plus récent</option><option value="sizeAsc">Taille croissante</option><option value="sizeDesc">Taille décroissante</option><option value="priceAsc">Prix croissant</option><option value="low">PC modestes d’abord</option></select></label>
        <button className="button-ghost reset" onClick={() => { setSearch(''); setGenre('All'); setPcLevel('All'); setAvailability('All'); setRam('All'); setMode('All'); setSort('featured'); }}>Réinitialiser</button>
      </section>

      <p className="results-count">{filteredGames.length} jeu(x) trouvé(s)</p>
      <section className="games-grid">
        {filteredGames.map((game) => (
          <article className="game-card" key={game.slug}>
            <a className="game-cover" href={`/games/${game.slug}`} style={{ backgroundImage: `linear-gradient(0deg,rgba(12,14,16,.85),transparent 75%),url('${game.image}')` }} aria-label={`Voir ${game.name}`}>
              <span className={`availability ${game.available ? 'in-stock' : 'out-stock'}`}>{game.available ? 'Disponible' : 'Indisponible'}</span>
              <span className="cover-title">{game.name}</span>
            </a>
            <div className="game-card-body">
              <div className="game-meta"><span>{game.genre}</span><span>{game.size} GB</span></div>
              <div className="tags"><span>{game.pcLevel}</span><span>{game.multiplayer}</span></div>
              <div className="card-bottom"><strong>{formatPrice(game.price)}</strong><a className="button-small" href={`/games/${game.slug}`}>Détails</a><a className="button-small" href={whatsappUrl(`Bonjour DiskGaming, je souhaite me renseigner sur ${game.name} (${game.available ? 'disponible' : 'indisponible'}), affiché à $${game.price.toFixed(2)} USD.`)} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
            </div>
          </article>
        ))}
      </section>
      {filteredGames.length === 0 && <div className="empty-state">Aucun jeu ne correspond à ces filtres.</div>}
    </main>
  );
}
