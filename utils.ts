import type { Currency, Rates } from './types';

/**
 * Formats a number into a currency string based on the currency code.
 * @param amount The number to format.
 * @param currency The currency code ('KZT', 'RUB', 'USD').
 * @returns A formatted currency string.
 */
export const formatCurrency = (amount: number, currency: Currency): string => {
  const locales: { [key in Currency]: string } = {
    KZT: 'kk-KZ',
    RUB: 'ru-RU',
    USD: 'en-US',
  };
  
  return new Intl.NumberFormat(locales[currency], {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Converts a price from a base currency (RUB) to a target currency.
 * @param amount The amount in the base currency (RUB).
 * @param fromCurrency The base currency code (should be 'RUB').
 * @param toCurrency The target currency code.
 * @param rates The exchange rates object where KZT is the base for rates.
 * @returns The converted amount in the target currency.
 */
export const convertPrice = (
  amount: number,
  fromCurrency: 'RUB',
  toCurrency: Currency,
  rates: Rates
): number => {
  if (fromCurrency === toCurrency) {
    return amount;
  }
  
  // Base prices in constants are in RUB. Rates from API are KZT per unit of foreign currency.
  // Example rates: { RUB: 5.0, USD: 450.0, KZT: 1 }
  
  // 1. Convert initial RUB amount to KZT
  const amountInKZT = amount * rates.RUB;

  // 2. Convert from KZT to the target currency
  switch (toCurrency) {
    case 'KZT':
      return amountInKZT;
    case 'USD':
      return amountInKZT / rates.USD;
    // FIX: Removed unreachable 'RUB' case. The initial `if (fromCurrency === toCurrency)` check
    // already handles this, and TypeScript narrows the type of `toCurrency` after that check,
    // making this case invalid and causing the type error.
    default:
      return amount;
  }
};
