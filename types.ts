
export interface Currency {
    code: string;
    name: string;
}

export interface LatestRatesResponse {
    amount: number;
    base: string;
    date: string;
    rates: {
        [key: string]: number;
    };
}

export interface HistoricalRatesResponse {
    amount: number;
    base: string;
    start_date: string;
    end_date: string;
    rates: {
        [date: string]: {
            [currency: string]: number;
        };
    };
}

export interface HistoricalDataPoint {
    date: string;
    rate: number;
}
