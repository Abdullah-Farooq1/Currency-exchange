
import React, { useState, useEffect, useCallback } from 'react';
import { CurrencyConverter } from './components/CurrencyConverter';
import { HistoricalChart } from './components/HistoricalChart';
import { getCurrencies, getHistoricalRates } from './services/currencyService';
import type { Currency, HistoricalDataPoint } from './types';

const App: React.FC = () => {
    const [currencies, setCurrencies] = useState<Currency[]>([]);
    const [fromCurrency, setFromCurrency] = useState<string>('USD');
    const [toCurrency, setToCurrency] = useState<string>('EUR');
    const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>([]);
    const [isLoadingChart, setIsLoadingChart] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCurrencies = async () => {
            try {
                const fetchedCurrencies = await getCurrencies();
                setCurrencies(fetchedCurrencies);
            } catch (err) {
                setError('Failed to fetch currency list. Please try again later.');
            }
        };
        fetchCurrencies();
    }, []);

    const fetchChartData = useCallback(async (from: string, to: string) => {
        setIsLoadingChart(true);
        setError(null);
        try {
            const data = await getHistoricalRates(from, to);
            setHistoricalData(data);
        } catch (err) {
             setError(`Failed to fetch historical data for ${from} to ${to}.`);
             setHistoricalData([]);
        } finally {
            setIsLoadingChart(false);
        }
    }, []);

    useEffect(() => {
        if (fromCurrency && toCurrency) {
            fetchChartData(fromCurrency, toCurrency);
        }
    }, [fromCurrency, toCurrency, fetchChartData]);
    
    const handleCurrencyChange = (type: 'from' | 'to', currency: string) => {
        if (type === 'from') {
            setFromCurrency(currency);
        } else {
            setToCurrency(currency);
        }
    };

    const handleSwapCurrencies = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    return (
        <div className="min-h-screen bg-secondary text-primary-foreground font-sans antialiased">
            <header className="bg-primary shadow-md">
                <div className="container mx-auto px-4 py-6">
                    <h1 className="text-3xl font-bold tracking-tight">Currency Exchange Rates</h1>
                    <p className="text-secondary-foreground mt-1">Real-time conversions and historical trends</p>
                </div>
            </header>
            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-3">
                         <CurrencyConverter 
                            currencies={currencies}
                            fromCurrency={fromCurrency}
                            toCurrency={toCurrency}
                            onCurrencyChange={handleCurrencyChange}
                            onSwap={handleSwapCurrencies}
                         />
                    </div>
                    <div className="lg:col-span-3">
                        <HistoricalChart 
                            data={historicalData}
                            fromCurrency={fromCurrency}
                            toCurrency={toCurrency}
                            isLoading={isLoadingChart}
                            error={error}
                        />
                    </div>
                </div>
            </main>
            <footer className="text-center py-4 text-secondary-foreground text-sm">
                <p>Powered by Frankfurter API. Designed by a World-Class React Engineer.</p>
            </footer>
        </div>
    );
};

export default App;
