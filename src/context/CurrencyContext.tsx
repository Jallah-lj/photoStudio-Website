'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Currency, CurrencyCode } from '@/types';

export const CURRENCIES: Record<CurrencyCode, Currency> = {
  USD: { code: 'USD', symbol: '$', rate: 1.0, name: 'USD ($)' },
  LRD: { code: 'LRD', symbol: 'L$', rate: 195.0, name: 'LRD (L$)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, name: 'EUR (€)' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, name: 'GBP (£)' },
  CAD: { code: 'CAD', symbol: 'CA$', rate: 1.36, name: 'CAD ($)' },
};

interface CurrencyContextType {
  currency: Currency;
  currencyCode: CurrencyCode;
  setCurrencyCode: (code: CurrencyCode) => void;
  formatPrice: (amountInUSD: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currencyCode, setCurrencyCodeState] = useState<CurrencyCode>('USD');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('homie_currency') as CurrencyCode;
      if (saved && CURRENCIES[saved]) {
        setCurrencyCodeState(saved);
      }
    } catch {
      // ignore SSR
    }
  }, []);

  const setCurrencyCode = (code: CurrencyCode) => {
    setCurrencyCodeState(code);
    try {
      localStorage.setItem('homie_currency', code);
    } catch {
      // ignore
    }
  };

  const currency = CURRENCIES[currencyCode] || CURRENCIES.USD;

  const formatPrice = (amountInUSD: number): string => {
    const converted = amountInUSD * currency.rate;
    if (currency.code === 'LRD') {
      return `${currency.symbol}${Math.round(converted).toLocaleString('en-US')}`;
    }
    if (converted >= 1000) {
      return `${currency.symbol}${converted.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    }
    return `${currency.symbol}${converted.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        currencyCode,
        setCurrencyCode,
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}
