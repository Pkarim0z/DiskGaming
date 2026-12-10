'use client';
import { useLanguageCurrency } from './LanguageCurrencyProvider';
import { useMemo, useState } from 'react';
import { products } from '../data/products';
import { whatsappUrl } from '../lib/whatsapp';

export default function ProductsCatalogue({ initialType = 'all' }: { initialType?: string }) {
 const { formatPrice, t } = useLanguageCurrency();
 const [type,setType]=useState(initialType);
 const [search,setSearch]=useState('');
 const [category,setCategory]=useState('All');
 const [condition,setCondition]=useState('All');
 const [availability,setAvailability]=useState('All');
 const [price,setPrice]=useState('All');
 const [sort,setSort]=useState('featured');
 const categories=['All',...new Set(products.map(p=>p.category))];
 const filtered=useMemo(()=>{
  let list=products.filter(p=>{
   const term=search.toLowerCase();
   return (type==='all'||p.type===type)&&
    (p.name.toLowerCase().includes(term)||p.category.toLowerCase().includes(term))&&
    (category==='All'||p.category===category)&&
    (condition==='All'||p.condition===condition)&&
    (availability==='All'||(availability==='Available'?p.available:!p.available))&&
    (price==='All'||(price==='under25'?p.price<25:price==='25-50'?p.price>=25&&p.price<=50:p.price>50));
  });
  if(sort==='name')list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
  if(sort==='priceAsc')list=[...list].sort((a,b)=>a.price-b.price);
  if(sort==='priceDesc')list=[...list].sort((a,b)=>b.price-a.price);
  if(sort==='stock')list=[...list].sort((a,b)=>b.stock-a.stock);
  return list;
 },[type,search,category,condition,availability,price,sort]);
 return <main className="products-main">
  <section className="products-heading"><p className="eyebrow">DISKGAMING / BOUTIQUE</p><h1>Disques & <span>accessoires</span></h1><p>Découvrez nos produits, leurs caractéristiques, leur état et leur disponibilité.</p><a className="button-ghost" href="/contact">Contact et assistance</a>
  <div className="product-type-tabs"><button className={type==='all'?'active':''} onClick={()=>setType('all')}>Tout</button><button className={type==='drive'?'active':''} onClick={()=>setType('drive')}>Disques externes</button><button className={type==='accessory'?'active':''} onClick={()=>setType('accessory')}>Accessoires</button></div></section>
  <section className="product-filters"><label>Recherche<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Nom ou catégorie"/></label><label>Catégorie<select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label>État<select value={condition} onChange={e=>setCondition(e.target.value)}>{['All','New','Used','Refurbished'].map(c=><option key={c}>{c==='All'?'Tous':c==='New'?'Neuf':c==='Used'?'Occasion':'Reconditionné'}</option>)}</select></label><label>Disponibilité<select value={availability} onChange={e=>setAvailability(e.target.value)}>{['All','Available','Unavailable'].map(c=><option key={c}>{c==='All'?'Tous':c==='Available'?'Disponible':'Indisponible'}</option>)}</select></label><label>Prix<select value={price} onChange={e=>setPrice(e.target.value)}><option value="All">Tous</option><option value="under25">Moins de $25</option><option value="25-50">$25 – $50</option><option value="over50">Plus de $50</option></select></label><label>Trier<select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Sélection</option><option value="name">Nom A–Z</option><option value="priceAsc">Prix croissant</option><option value="priceDesc">Prix décroissant</option><option value="stock">Stock</option></select></label><button className="button-ghost" onClick={()=>{setType(initialType);setSearch('');setCategory('All');setCondition('All');setAvailability('All');setPrice('All');setSort('featured')}}>Réinitialiser</button></section>
  <p className="results-count">{filtered.length} produit(s)</p><section className="products-grid">{filtered.map(p=><article className="product-card" key={p.slug}><a className="product-photo" href={`/products/${p.slug}`} style={{backgroundImage:`linear-gradient(0deg,rgba(12,14,16,.86),transparent 75%),url('${p.image}')`}}><span className={`availability ${p.available?'in-stock':'out-stock'}`}>{p.available?'Disponible':'Indisponible'}</span><span className="product-photo-title">{p.name}</span></a><div className="product-card-body"><div className="product-meta"><span>{p.category}</span><span>{p.condition==='New'?'Neuf':p.condition==='Used'?'Occasion':'Reconditionné'}</span></div>{p.type==='drive'&&<div className="product-meta"><span>{p.capacity}</span><span>{p.driveType}</span></div>}<p className="product-desc">{p.description}</p>{p.type==='drive'&&<p className="product-desc">Jeux inclus : {p.includedGames.length}</p>}<div className="card-bottom"><strong>{formatPrice(p.price)}</strong><a className="button-small" href={`/products/${p.slug}`}>Détails</a><a className="button-small" href={whatsappUrl(`Bonjour DiskGaming, je souhaite me renseigner sur ${p.name}, affiché à $${p.price.toFixed(2)} USD. ${p.available ? 'Est-il disponible ?' : 'Pouvez-vous me prévenir lorsqu’il sera disponible ?'}`)} target="_blank" rel="noopener noreferrer">WhatsApp</a></div></div></article>)}</section>{filtered.length===0&&<div className="empty-state">Aucun produit correspondant à ces filtres.</div>}
 </main>;
}
