export type ForecastDay = {
  date: string;
  tempMaxC: number | null;
  tempMinC: number | null;
  humidityPct: number | null;
  rainChancePct: number | null;
  windKmh: number | null;
};

export async function getPlotForecast(
  latitude: number,
  longitude: number,
): Promise<ForecastDay[] | null> {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", latitude.toFixed(6));
  url.searchParams.set("longitude", longitude.toFixed(6));
  url.searchParams.set(
    "daily",
    "temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,relative_humidity_2m_mean",
  );
  url.searchParams.set("forecast_days", "7");
  url.searchParams.set("timezone", "Africa/Accra");
  url.searchParams.set("wind_speed_unit", "kmh");

  try {
    const response = await fetch(url, { next: { revalidate: 1800 } });
    if (!response.ok) {
      return null;
    }
    const data = (await response.json()) as {
      daily?: {
        time?: string[];
        temperature_2m_max?: Array<number | null>;
        temperature_2m_min?: Array<number | null>;
        precipitation_probability_max?: Array<number | null>;
        wind_speed_10m_max?: Array<number | null>;
        relative_humidity_2m_mean?: Array<number | null>;
      };
    };
    const days = data.daily?.time ?? [];
    return days.map((date, index) => ({
      date,
      tempMaxC: data.daily?.temperature_2m_max?.[index] ?? null,
      tempMinC: data.daily?.temperature_2m_min?.[index] ?? null,
      humidityPct: data.daily?.relative_humidity_2m_mean?.[index] ?? null,
      rainChancePct:
        data.daily?.precipitation_probability_max?.[index] ?? null,
      windKmh: data.daily?.wind_speed_10m_max?.[index] ?? null,
    }));
  } catch {
    return null;
  }
}
