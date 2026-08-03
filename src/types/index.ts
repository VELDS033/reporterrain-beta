// ---------- Auth ----------
export type UserRole = "citizen" | "officer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  district?: string;
  createdAt: string;
  points: number; // gamified contribution score
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
}

// ---------- Reports ----------
export type WaterLevelTier = "A" | "B" | "C"; // A <20cm, B 20-50cm, C >50cm

export type ReportStatus =
  | "draft"
  | "submitted"
  | "validating"
  | "rejected"
  | "assigned"
  | "in_progress"
  | "resolved";

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface ReportLocation {
  point: GeoPoint | null;
  street: string;
  subDistrict: string;
  district: string;
}

export interface ReportPhoto {
  id: string;
  url: string; // object URL or data URL in mock mode
  name: string;
  size: number;
}

export interface FloodReport {
  id: string;
  code: string; // e.g. RT-2026-000123
  reporterId: string;
  reporterName: string;
  location: ReportLocation;
  waterLevelTier: WaterLevelTier;
  waterLevelCm: number;
  photos: ReportPhoto[];
  details: string;
  status: ReportStatus;
  assignedUnit?: string;
  score: number; // severity score computed from rules
  createdAt: string;
  updatedAt: string;
  timeline: ReportTimelineEvent[];
}

export interface ReportTimelineEvent {
  id: string;
  label: string;
  description: string;
  timestamp: string;
  status: ReportStatus;
}

export interface ReportDraft {
  location: ReportLocation;
  waterLevelTier: WaterLevelTier | null;
  waterLevelCm: number | null;
  photos: ReportPhoto[];
  details: string;
  updatedAt: string;
}

// ---------- Weather ----------
export interface WeatherNow {
  district: string;
  tempC: number;
  condition: "sunny" | "cloudy" | "rain" | "storm" | "heavy_rain";
  humidity: number;
  rainfallMm: number;
  windKph: number;
  updatedAt: string;
}

export interface WeatherForecastDay {
  date: string;
  high: number;
  low: number;
  rainChance: number;
  condition: WeatherNow["condition"];
}

export interface FloodRiskPoint {
  district: string;
  riskLevel: "low" | "moderate" | "high" | "critical";
  activeReports: number;
}

// ---------- Notifications ----------
export type NotificationType =
  | "status_update"
  | "weather_alert"
  | "system"
  | "assignment";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  reportId?: string;
}

// ---------- Booking / Calendar ----------
export interface FieldVisitSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  officerName: string;
  district: string;
  capacity: number;
  booked: number;
}

// ---------- AI ----------
export interface AISuggestion {
  id: string;
  summary: string;
  recommendation: string;
  confidence: number;
}
