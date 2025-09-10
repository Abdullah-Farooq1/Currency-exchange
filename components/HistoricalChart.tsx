
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { HistoricalDataPoint } from '../types';
import { LoadingSpinner } from './LoadingSpinner';

interface HistoricalChartProps {
    data: HistoricalDataPoint[];
    fromCurrency: string;
    toCurrency: string;
    isLoading: boolean;
    error: string | null;
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-card p-2 border border-input rounded-md shadow-lg">
                <p className="label font-semibold">{`${label}`}</p>
                <p className="intro text-accent">{`1 ${payload[0].payload.from} = ${payload[0].value.toFixed(4)} ${payload[0].payload.to}`}</p>
            </div>
        );
    }
    return null;
};


export const HistoricalChart: React.FC<HistoricalChartProps> = ({ data, fromCurrency, toCurrency, isLoading, error }) => {
    const chartData = data.map(d => ({ ...d, from: fromCurrency, to: toCurrency }));
    
    return (
        <div className="bg-card p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-4xl mx-auto">
            <h2 className="text-xl font-semibold text-card-foreground mb-2">Historical Rates (Last 30 Days)</h2>
            <p className="text-secondary-foreground mb-6">{`Chart for ${fromCurrency} to ${toCurrency}`}</p>
            <div style={{ width: '100%', height: 400 }}>
                 {isLoading ? (
                    <div className="w-full h-full flex justify-center items-center">
                        <LoadingSpinner />
                        <span className="ml-2 text-secondary-foreground">Loading Chart Data...</span>
                    </div>
                ) : error ? (
                    <div className="w-full h-full flex justify-center items-center text-red-500">{error}</div>
                ) : data.length === 0 && fromCurrency === toCurrency ? (
                    <div className="w-full h-full flex justify-center items-center text-secondary-foreground">Cannot chart the same currency.</div>
                ) : data.length === 0 ? (
                     <div className="w-full h-full flex justify-center items-center text-secondary-foreground">No data available for this currency pair.</div>
                ) : (
                    <ResponsiveContainer>
                        <LineChart
                            data={chartData}
                            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214.3 31.8% 91.4%)" />
                            <XAxis dataKey="date" stroke="hsl(222.2 8.9% 50.8%)" />
                            <YAxis 
                                stroke="hsl(222.2 8.9% 50.8%)" 
                                domain={['dataMin', 'dataMax']} 
                                tickFormatter={(tick) => tick.toFixed(4)}
                                width={80}
                             />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                            <Line type="monotone" dataKey="rate" stroke="hsl(217.2 91.2% 59.8%)" strokeWidth={2} activeDot={{ r: 8 }} dot={false} name={`1 ${fromCurrency} to ${toCurrency}`} />
                        </LineChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
};
