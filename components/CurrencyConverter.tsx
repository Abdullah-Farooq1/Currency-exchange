
import React, { useState, useEffect, useCallback } from 'react';
import type { Currency } from '../types';
import { getLatestRate } from '../services/currencyService';
import { SwapIcon } from './icons/SwapIcon';
import { LoadingSpinner } from './LoadingSpinner';

interface CurrencyConverterProps {
    currencies: Currency[];
    fromCurrency: string;
    toCurrency: string;
    onCurrencyChange: (type: 'from' | 'to', currency: string) => void;
    onSwap: () => void;
}

export const CurrencyConverter: React.FC<CurrencyConverterProps> = ({ 
    currencies, 
    fromCurrency, 
    toCurrency,
    onCurrencyChange,
    onSwap
}) => {
    const [amount, setAmount] = useState<number>(1);
    const [convertedAmount, setConvertedAmount] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const convertCurrency = useCallback(async () => {
        if (!fromCurrency || !toCurrency || amount <= 0) {
            setConvertedAmount(0);
            return;
        }

        setIsLoading(true);
        setError(null);
        try {
            const result = await getLatestRate(fromCurrency, toCurrency, amount);
            setConvertedAmount(result);
        } catch (err) {
            setError('Conversion failed. Please try again.');
            setConvertedAmount(null);
        } finally {
            setIsLoading(false);
        }
    }, [amount, fromCurrency, toCurrency]);

    useEffect(() => {
        convertCurrency();
    }, [convertCurrency]);

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseFloat(e.target.value);
        setAmount(isNaN(value) ? 0 : value);
    };

    return (
        <div className="bg-card p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-4xl mx-auto">
            <h2 className="text-xl font-semibold text-card-foreground mb-6">Currency Converter</h2>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                {/* Amount */}
                <div className="md:col-span-2">
                    <label htmlFor="amount" className="block text-sm font-medium text-secondary-foreground mb-1">Amount</label>
                    <input
                        id="amount"
                        type="number"
                        value={amount}
                        onChange={handleAmountChange}
                        className="w-full px-3 py-2 bg-secondary border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                        placeholder="1.00"
                    />
                </div>

                {/* From Currency */}
                <div className="md:col-span-1">
                    <label htmlFor="from" className="block text-sm font-medium text-secondary-foreground mb-1">From</label>
                    <select
                        id="from"
                        value={fromCurrency}
                        onChange={(e) => onCurrencyChange('from', e.target.value)}
                        className="w-full px-3 py-2 bg-secondary border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                        {currencies.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
                    </select>
                </div>
                
                {/* Swap Button */}
                <div className="flex justify-center items-center">
                    <button onClick={onSwap} className="p-2 rounded-full bg-accent text-accent-foreground hover:bg-opacity-90 transition-transform transform hover:rotate-180 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent">
                        <SwapIcon className="w-5 h-5" />
                    </button>
                </div>

                {/* To Currency */}
                <div className="md:col-span-1">
                    <label htmlFor="to" className="block text-sm font-medium text-secondary-foreground mb-1">To</label>
                    <select
                        id="to"
                        value={toCurrency}
                        onChange={(e) => onCurrencyChange('to', e.target.value)}
                        className="w-full px-3 py-2 bg-secondary border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                        {currencies.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
                    </select>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-input">
                {isLoading ? (
                    <div className="flex justify-center items-center">
                        <LoadingSpinner />
                        <span className="ml-2 text-secondary-foreground">Converting...</span>
                    </div>
                ) : convertedAmount !== null && (
                    <div className="text-center">
                        <p className="text-secondary-foreground text-lg">
                            {amount} {currencies.find(c => c.code === fromCurrency)?.name} equals
                        </p>
                        <p className="text-4xl font-bold text-accent mt-2">
                            {convertedAmount.toLocaleString(undefined, { maximumFractionDigits: 4 })} {currencies.find(c => c.code === toCurrency)?.name}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};
