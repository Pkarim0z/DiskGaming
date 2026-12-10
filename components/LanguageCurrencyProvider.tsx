'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { USD_CDF_RATE } from '../lib/currency';

type Settings = { language: 'fr' | 'en'; currency: 'USD' | 'CDF'; rate: number };
const Context = createContext<{settings:Settings; setLanguage:(v:Settings['language'])=>void; setCurrency:(v:Settings['currency'])=>void; setRate:(v:number)=>void; formatPrice:(usd:number)=>string; t:(fr:string,en:string)=>string}|null>(null);
export function LanguageCurrencyProvider({children}:{children:React.ReactNode}) {
 const [language,setLang]=useState<Settings['language']>('fr');
 const [currency,setCurr]=useState<Settings['currency']>('USD');
 const [rate,setRate]=useState(USD_CDF_RATE);
 const settings={language,currency,rate};
 const value=useMemo(()=>({settings,setLanguage:setLang,setCurrency:setCurr,setRate,
  formatPrice:(usd:number)=>currency==='USD'?new Intl.NumberFormat(language==='fr'?'fr-FR':'en-US',{style:'currency',currency:'USD'}).format(usd):`${new Intl.NumberFormat(language==='fr'?'fr-FR':'en-US',{maximumFractionDigits:0}).format(usd*rate)} CDF`,
  t:(fr:string,en:string)=>language==='fr'?fr:en}),[language,currency,rate]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useLanguageCurrency(){const value=useContext(Context);if(!value)throw new Error('useLanguageCurrency must be inside LanguageCurrencyProvider');return value;}
