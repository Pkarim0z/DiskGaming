import { products } from '../../../data/products';
import { notFound } from 'next/navigation';
import { whatsappUrl } from '../../../lib/whatsapp';

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const message = `Bonjour DiskGaming, je suis intéressé par ${product.name} (${product.condition === 'New' ? 'neuf' : product.condition === 'Used' ? 'occasion' : 'reconditionné'}), au prix affiché de $${product.price.toFixed(2)} USD. ${product.available ? 'Est-il disponible ?' : 'Pouvez-vous me prévenir de sa disponibilité ?'}`;
  const whatsapp = whatsappUrl(message);

  return (
    <main className="product-detail-main">
      <a className="back-link" href="/shop">← Retour à la boutique</a>
      <section className="product-detail-hero" style={{ backgroundImage: `linear-gradient(90deg,#111315 0%,rgba(17,19,21,.86) 60%,rgba(17,19,21,.2)),url('${product.image}')` }}>
        <div>
          <p className="eyebrow">DISKGAMING / PRODUIT</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <div className="tags"><span>{product.category}</span><span>{product.condition === 'New' ? 'Neuf' : product.condition === 'Used' ? 'Occasion' : 'Reconditionné'}</span><span>{product.available ? 'Disponible' : 'Indisponible'}</span></div>
          <p className="price">${product.price.toFixed(2)} USD</p>
          <a className="button" href={whatsapp} target="_blank" rel="noopener noreferrer">{product.available ? 'Commander / demander via WhatsApp' : 'Se renseigner via WhatsApp'}</a>
        </div>
      </section>
      <section className="product-detail-content">
        <h2>Caractéristiques</h2>
        <div className="product-spec-grid">{Object.entries(product.specifications).map(([key, value]) => <div key={key}><span>{key}</span><strong>{value}</strong></div>)}</div>
        <div className="product-detail-content">
          <p><strong>État :</strong> {product.condition === 'New' ? 'Neuf' : product.condition === 'Used' ? 'Occasion' : 'Reconditionné'}</p>
          <p><strong>Stock :</strong> {product.stock}</p>
          <p><strong>Compatibilité :</strong> {product.compatibility}</p>
          {product.type === 'drive' && <><p><strong>Capacité :</strong> {product.capacity}</p><p><strong>Type :</strong> {product.driveType}</p><h3>Jeux inclus</h3><ul>{product.includedGames.map((game) => <li key={game}>{game}</li>)}</ul></>}
        </div>
      </section>
    </main>
  );
}
