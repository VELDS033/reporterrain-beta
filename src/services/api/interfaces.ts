import {
  AISuggestion,
  AppNotification,
  FieldVisitSlot,
  FloodReport,
  FloodRiskPoint,
  User,
  WeatherForecastDay,
  WeatherNow,
} from "@/types";

export interface IAuthService {
  login(email: string, password: string): Promise<User>;
  logout(): Promise<void>;
  getSession(): Promise<User | null>;
  updateProfile(userId: string, patch: Partial<User>): Promise<User>;
}

export interface ReportFilters {
  status?: string;
  tier?: string;
  district?: string;
  query?: string;
  sortBy?: "createdAt" | "score" | "waterLevelCm";
  sortDir?: "asc" | "desc";
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface IReportService {
  list(filters: ReportFilters): Promise<PaginatedResult<FloodReport>>;
  getById(id: string): Promise<FloodReport | null>;
  create(payload: Omit<FloodReport, "id" | "code" | "status" | "score" | "createdAt" | "updatedAt" | "timeline">): Promise<FloodReport>;
  updateStatus(id: string, status: FloodReport["status"], note?: string): Promise<FloodReport>;
}

export interface IWeatherService {
  getCurrent(district?: string): Promise<WeatherNow>;
  getForecast(): Promise<WeatherForecastDay[]>;
  getFloodRisk(): Promise<FloodRiskPoint[]>;
}

export interface INotificationService {
  list(userId: string): Promise<AppNotification[]>;
  markRead(id: string): Promise<void>;
  markAllRead(userId: string): Promise<void>;
}

export interface IAIService {
  summarizeReport(reportId: string, context: string): Promise<AISuggestion>;
}

export interface IBookingService {
  listSlots(district?: string): Promise<FieldVisitSlot[]>;
  bookSlot(slotId: string): Promise<FieldVisitSlot>;
}
