import { WeatherForecastDay, WeatherNow, FloodRiskPoint } from "@/types";

export const mockWeatherNow: WeatherNow = {
  district: "อำเภอเมืองขอนแก่น",
  tempC: 27,
  condition: "heavy_rain",
  humidity: 88,
  rainfallMm: 42,
  windKph: 18,
  updatedAt: new Date().toISOString(),
};

export const mockForecast: WeatherForecastDay[] = [
  { date: addDays(0), high: 30, low: 24, rainChance: 85, condition: "heavy_rain" },
  { date: addDays(1), high: 29, low: 24, rainChance: 70, condition: "storm" },
  { date: addDays(2), high: 31, low: 25, rainChance: 40, condition: "rain" },
  { date: addDays(3), high: 32, low: 25, rainChance: 20, condition: "cloudy" },
  { date: addDays(4), high: 33, low: 25, rainChance: 10, condition: "sunny" },
  { date: addDays(5), high: 33, low: 24, rainChance: 15, condition: "cloudy" },
  { date: addDays(6), high: 32, low: 24, rainChance: 30, condition: "rain" },
];

function addDays(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString();
}

export const mockFloodRisk: FloodRiskPoint[] = [
  { district: "อำเภอเมืองขอนแก่น", riskLevel: "high", activeReports: 7 },
  { district: "อำเภอน้ำพอง", riskLevel: "critical", activeReports: 5 },
  { district: "อำเภอบ้านไผ่", riskLevel: "moderate", activeReports: 3 },
  { district: "อำเภอชุมแพ", riskLevel: "low", activeReports: 1 },
  { district: "อำเภอกระนวน", riskLevel: "moderate", activeReports: 2 },
];
