'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

type Item={id:string;name:string;category:string;price:number|null;stock:number;available:boolean;created_at?:string};
export default function Admin(){
 const [client]=useState(()=>supabase()); const [session,setSession]=useState<any>(null); const [items,setItems]=useState<Item[]>([]); const [busy,setBusy]=useState(false); const [msg,setMsg]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
 const [name,setName]=useState(''); const [category,setCategory]=useState('Accessory'); const [price,setPrice]=useState(''); const [stock,setStock]=useState('0');
 useEffect(()=>{client.auth.getSession().then(({data})=>setSession(data.session));const {data:{subscription}}=client.auth.onAuthStateChange((_e,s)=>setSession(s));return()=>subscription.unsubscribe()},[client]);
 useEffect(()=>{if(session) load()},[session]);
 async function load(){const {data,error}=await client.from('inventory_items').select('*').order('created_at',{ascending:false});if(error)setMsg(error.message);else setItems((data||[]) as Item[])}
 async function signIn(e:React.FormEvent){e.preventDefault();setBusy(true);setMsg('');const {error}=await client.auth.signInWithPassword({email,password});setMsg(error?.message||'Signed in.');setBusy(false)}
 async function signOut(){await client.auth.signOut();setItems([])}
 async function addItem(e:React.FormEvent){e.preventDefault();setBusy(true);const {error}=await client.from('inventory_items').insert({name,category,price:price?Number(price):null,stock:Number(stock),available:Number(stock)>0});setMsg(error?.message||'Item added.');if(!error){setName('');setPrice('');setStock('0');load()}setBusy(false)}
 async function remove(id:string){if(!confirm('Delete this item? This cannot be undone.'))return;const {error}=await client.from('inventory_items').delete().eq('id',id);setMsg(error?.message||'Item deleted.');if(!error)load()}
 async function updateStock(item:Item,delta:number){const qty=Math.max(0,item.stock+delta);const {error}=await client.from('inventory_items').update({stock:qty,available:qty>0}).eq('id',item.id);if(error)setMsg(error.message);else load()}
 return <main><header className="row"><div><h1>Disk<span style={{color:'#22c55e'}}>Gaming</span> Admin</h1><p>Private inventory management</p></div>{session&&<button className="secondary" onClick={signOut}>Sign out</button>}</header>
 {msg&&<div className="notice">{msg}</div>}
 {!session?<section className="panel" style={{maxWidth:480}}><h2>Admin login</h2><p>Sign in with an authorized Supabase account.</p><form onSubmit={signIn}><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="username"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></label><button disabled={busy}>{busy?'Please wait…':'Sign in'}</button></form></section>:<>
 <section className="grid"><div className="stat"><strong>{items.length}</strong>Total inventory records</div><div className="stat"><strong>{items.filter(i=>i.available).length}</strong>Available</div><div className="stat"><strong>{items.filter(i=>i.stock===0).length}</strong>Out of stock</div></section>
 <section className="panel"><h2>Add inventory item</h2><form onSubmit={addItem}><div className="row"><label>Item name<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>Type<select value={category} onChange={e=>setCategory(e.target.value)}><option>Game</option><option>Hard Drive</option><option>Accessory</option><option>Service</option></select></label></div><div className="row"><label>Price (USD)<input type="number" min="0" step="0.01" value={price} onChange={e=>setPrice(e.target.value)}/></label><label>Stock quantity<input type="number" min="0" value={stock} onChange={e=>setStock(e.target.value)} required/></label></div><button disabled={busy}>Add item</button></form></section>
 <section className="panel"><h2>Inventory</h2>{items.length===0?<p>No inventory yet.</p>:<table className="table"><thead><tr><th>Name</th><th>Type</th><th>Price</th><th>Stock</th><th>Availability</th><th>Actions</th></tr></thead><tbody>{items.map(i=><tr key={i.id}><td>{i.name}</td><td>{i.category}</td><td>{i.price==null?'—':`$${i.price.toFixed(2)}`}</td><td>{i.stock}</td><td>{i.available?'Available':'Out of stock'}</td><td><div className="row"><button className="secondary" onClick={()=>updateStock(i,-1)} title="Decrease stock">−</button><button className="secondary" onClick={()=>updateStock(i,1)} title="Increase stock">+</button><button className="danger" onClick={()=>remove(i.id)}>Delete</button></div></td></tr>)}</tbody></table>}</section>
 <section className="panel"><h2>Image uploads</h2><p>Storage bucket and access policies are prepared in the SQL migration. Image upload UI is not included in this starter yet; upload implementation is the next admin increment.</p></section>
 </>}
 <footer><p>DiskGaming · Admin scaffold · Access is enforced by Supabase RLS policies.</p></footer></main>
}
