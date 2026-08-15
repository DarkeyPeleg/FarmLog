import type { Metadata } from "next";
import { WeatherForecast } from "@/components/weather-forecast";
import { getCurrentUser } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";
import { SAMPLE_FORECAST_PLACE } from "@/lib/weather-mock";

export const metadata: Metadata = { title: "Weather" };

export default async function WeatherPage() {
  const session = await requireFarmer();
  const profile = await getCurrentUser(session.user.id);
  const place = profile?.location?.trim() || SAMPLE_FORECAST_PLACE;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[22px] font-semibold md:text-2xl">Weather</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          7-day sample forecast for {place}. Not a live feed.
        </p>
      </div>
      <WeatherForecast />
    </div>
  );
}
