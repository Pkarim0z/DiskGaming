/** Configure the approximate exchange rate (CDF per USD) in .env.local. */
export const DEFAULT_CDF_PER_USD = Number(process.env.NEXT_PUBLIC_CDF_PER_USD || 2800);
export const USD_CDF_RATE = Number.isFinite(DEFAULT_CDF_PER_USD) && DEFAULT_CDF_PER_USD > 0 ? DEFAULT_CDF_PER_USD : 2800;
