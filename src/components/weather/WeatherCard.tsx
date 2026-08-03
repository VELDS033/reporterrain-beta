import { CloudRain, CloudLightning, Cloud, Sun, CloudDrizzle, Droplets, Wind } from "lucide-react";
import { WeatherNow } from "@/types";
import { Card, CardContent } from "@/components/ui/card";

const conditionMap = {
  sunny: { icon: Sun, label: "แดดจัด" },
  cloudy: { icon: Cloud, label: "มีเมฆมาก" },
  rain: { icon: CloudDrizzle, label: "ฝนตก" },
  storm: { icon: CloudLightning, label: "พายุฝนฟ้าคะนอง" },
  heavy_rain: { icon: CloudRain, label: "ฝนตกหนัก" },
} as const;

export function WeatherCard({ weather }: { weather: WeatherNow }) {
  const { icon: Icon, label } = conditionMap[weather.condition];
  return (
    <Card className="overflow-hidden border-primary-200 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-primary-100">{weather.district}</p>
            <p className="mt-1 font-display text-4xl font-semibold">{weather.tempC}°C</p>
            <p className="mt-1 text-sm text-primary-100">{label}</p>
          </div>
          <Icon className="h-12 w-12 text-primary-100" />
        </div>
        <div className="mt-6 flex gap-6 border-t border-white/15 pt-4 text-sm text-primary-100">
          <div className="flex items-center gap-1.5">
            <Droplets className="h-4 w-4" /> {weather.rainfallMm} มม.
          </div>
          <div className="flex items-center gap-1.5">
            <Wind className="h-4 w-4" /> {weather.windKph} กม./ชม.
          </div>
          <div className="flex items-center gap-1.5">ความชื้น {weather.humidity}%</div>
        </div>
      </CardContent>
    </Card>
  );
}
