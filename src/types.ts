export type UserMode = 'General User' | 'Farmer (Kisan)' | 'Traveller & Commuter' | 'Student & College' | 'Household & Family';

export type AlertSeverity = 'Normal' | 'Advisory' | 'Watch' | 'Warning';

export interface WeatherData {
  location: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  rainProbability: number;
  visibility: number;
  uvIndex: number;
  aqi: number;
  aqiStatus: string;
  lastUpdated: string;
  isCached?: boolean;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  rainProb: number;
  condition: string;
  wind: number;
}

export interface DailyForecast {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  rainProb: number;
  wind: number;
  summary: string;
}

export interface AlertItem {
  id: string;
  title: string;
  severity: AlertSeverity;
  location: string;
  timeWindow: string;
  expectedCondition: string;
  condition?: string;
  impact: string;
  actions: string[];
  source: string;
  updatedAt: string;
}

export interface RouteCheckpointItem {
  city: string;
  distanceKm: number;
  temp: number;
  condition: string;
  rainProb: number;
  status: 'Clear' | 'Caution' | 'Hazard';
  advisory: string;
}

export interface ChatMessageItem {
  id: string;
  sender: 'user' | 'avani';
  text: string;
  timestamp: string;
  showRainChart?: boolean;
  weatherCard?: WeatherData;
  followUps?: string[];
}

export type ConnectivityStatus = 'online' | 'cached' | 'error';

export interface SyncLogEntry {
  id: string;
  timestamp: string;
  timeAgo: string;
  trigger: 'Manual Sync' | 'Auto-Refresh' | 'City Switched' | 'Network Reconnect' | 'Initial Boot' | 'Simulated Network Error';
  status: 'Success' | 'Cached' | 'Error';
  location: string;
  durationMs: number;
  dataPoints: number;
  errorMessage?: string;
}

