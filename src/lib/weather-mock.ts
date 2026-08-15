export const SAMPLE_FORECAST_PLACE = "Tamale";

export type ForecastDay = {
  date: string;
  lowC: number;
  highC: number;
  rainPct: number;
  humidityPct: number;
  windKmh: number;
};

export const SAMPLE_FORECAST: ForecastDay[] = [
  {
    date: "2026-08-15",
    lowC: 23,
    highC: 31,
    rainPct: 65,
    humidityPct: 83,
    windKmh: 14,
  },
  {
    date: "2026-08-16",
    lowC: 23,
    highC: 29,
    rainPct: 93,
    humidityPct: 88,
    windKmh: 13,
  },
  {
    date: "2026-08-17",
    lowC: 23,
    highC: 30,
    rainPct: 96,
    humidityPct: 89,
    windKmh: 11,
  },
  {
    date: "2026-08-18",
    lowC: 23,
    highC: 28,
    rainPct: 67,
    humidityPct: 88,
    windKmh: 10,
  },
  {
    date: "2026-08-19",
    lowC: 23,
    highC: 28,
    rainPct: 69,
    humidityPct: 91,
    windKmh: 13,
  },
  {
    date: "2026-08-20",
    lowC: 23,
    highC: 29,
    rainPct: 59,
    humidityPct: 86,
    windKmh: 10,
  },
  {
    date: "2026-08-21",
    lowC: 24,
    highC: 29,
    rainPct: 91,
    humidityPct: 89,
    windKmh: 17,
  },
];
