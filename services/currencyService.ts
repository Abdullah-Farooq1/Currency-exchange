
import { API_BASE_URL } from '../constants';
import type { Currency, LatestRatesResponse, HistoricalRatesResponse, HistoricalDataPoint } from '../types';

export const getCurrencies = async (): Promise<Currency[]> => {
    const response = await fetch(`${API_BASE_URL}/currencies`);
    if (!response.ok) {
        throw new Error('Failed to fetch currencies');
    }
    const data = await response.json();
    return Object.keys(data).map(code => ({
        code,
        name: data[code]
    }));
};

export const getLatestRate = async (from: string, to: string, amount: number): Promise<number> => {
    if (from === to) return amount;
    if (amount === 0) return 0;
    
    const response = await fetch(`${API_BASE_URL}/latest?amount=${amount}&from=${from}&to=${to}`);
    if (!response.ok) {
        throw new Error('Failed to fetch latest rate');
    }
    const data: LatestRatesResponse = await response.json();
    return data.rates[to];
};

export const getHistoricalRates = async (from: string, to: string): Promise<HistoricalDataPoint[]> => {
    if (from === to) return [];

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const startDate = thirtyDaysAgo.toISOString().split('T')[0];

    const response = await fetch(`${API_BASE_URL}/${startDate}..?from=${from}&to=${to}`);
    if (!response.ok) {
        throw new Error('Failed to fetch historical rates');
    }
    const data: HistoricalRatesResponse = await response.json();
    
    return Object.entries(data.rates)
      .map(([date, rates]) => ({
          date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          rate: rates[to],
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};
