import React from 'react';
import {
  CloudRain,
  Wind,
  Droplets,
  Eye,
  Sun,
  AlertTriangle,
  ArrowRight,
  Route,
  ShieldAlert,
  History,
  Radio,
  CheckCircle2
} from 'lucide-react';
import { WeatherData, HourlyForecast, AlertItem, UserMode } from '../types';

interface HomeDashboardProps {
  weather: WeatherData;
  hourlyList: HourlyForecast[];
  alerts: AlertItem[];
  userMode: UserMode;
  onAskQuestion: (query: string) => void;
  onNavigate: (tab: string) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  weather,
  hourlyList,
  alerts,
  userMode,
  onAskQuestion,
  onNavigate,
}) => {
  const primaryAlert = alerts.length > 0 ? alerts[0] : null;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
            <span>✦ AVANI Meteorological Platform</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600 font-normal">Persona: {userMode}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1.5 flex items-center gap-2">
            📍 {weather.location}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Updated at {weather.lastUpdated} • Grounded with IMD & Doppler Radar network
          </p>
        </div>
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Doppler Stream Online
          </span>
        </div>
      </div>

      {/* Main Hero Card (Figma Make Atmosphere) */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 text-white p-7 sm:p-8 shadow-xl border border-slate-700/80">
        {/* Atmospheric radial glow */}
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-sky-300/90">
              CURRENT WEATHER
            </div>
            <div className="flex items-baseline gap-4 mt-2">
              <span className="text-5xl sm:text-6xl font-black tracking-tight">
                {weather.temperature}°C
              </span>
              <span className="text-lg font-medium text-slate-300">
                Feels like {weather.feelsLike}°C
              </span>
            </div>
            <div className="text-xl font-semibold text-slate-100 mt-2 flex items-center gap-2.5">
              <span>⛅</span>
              <span>{weather.condition}</span>
            </div>
          </div>

          {/* Metric Tiles Grid */}
          <div className="grid grid-cols-2 gap-3 w-full md:w-auto">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3.5 text-center min-w-[120px]">
              <div className="text-[11px] font-medium text-slate-300 flex items-center justify-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-sky-300" /> HUMIDITY
              </div>
              <div className="text-xl font-bold mt-1 text-white">{weather.humidity}%</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3.5 text-center min-w-[120px]">
              <div className="text-[11px] font-medium text-slate-300 flex items-center justify-center gap-1">
                <Wind className="w-3.5 h-3.5 text-sky-300" /> WIND
              </div>
              <div className="text-xl font-bold mt-1 text-white">{weather.windSpeed} km/h</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3.5 text-center min-w-[120px]">
              <div className="text-[11px] font-medium text-sky-300 flex items-center justify-center gap-1">
                <CloudRain className="w-3.5 h-3.5 text-sky-300" /> RAIN CHANCE
              </div>
              <div className="text-xl font-bold mt-1 text-sky-300">{weather.rainProbability}%</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3.5 text-center min-w-[120px]">
              <div className="text-[11px] font-medium text-amber-300 flex items-center justify-center gap-1">
                <Sun className="w-3.5 h-3.5 text-amber-300" /> AIR QUALITY
              </div>
              <div className="text-xl font-bold mt-1 text-amber-300">{weather.aqi} AQI</div>
            </div>
          </div>
        </div>

        {/* Card Subline Details */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-y-2 gap-x-6 text-xs text-slate-300">
          <span className="flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-sky-400" /> Visibility: <b>{weather.visibility} km</b>
          </span>
          <span>☀️ UV Index: <b>{weather.uvIndex} / 10</b></span>
          <span>🧭 Wind Direction: <b>{weather.windDirection}</b></span>
          <span>🌱 AQI Status: <b>{weather.aqiStatus}</b></span>
        </div>
      </div>

      {/* Critical Active Alert Card */}
      {primaryAlert && (
        <div className="rounded-xl border border-rose-200 bg-gradient-to-r from-rose-50 to-pink-50 p-5 text-rose-900 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-rose-100 text-rose-600 rounded-lg shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-base text-rose-950">{primaryAlert.title}</h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-600 text-white">
                    {primaryAlert.severity}
                  </span>
                </div>
                <div className="text-xs font-semibold text-rose-800 mt-1">
                  Active Window: {primaryAlert.timeWindow} • ({primaryAlert.location})
                </div>
                <p className="text-xs sm:text-sm text-rose-900/90 mt-1.5 leading-relaxed">
                  {primaryAlert.expectedCondition}
                </p>
                <div className="mt-2.5 text-xs bg-white/70 rounded-lg p-2.5 border border-rose-200/60 font-medium text-rose-950">
                  <b>Actionable Step:</b> {primaryAlert.actions[0]}
                </div>
              </div>
            </div>
            <button
              onClick={() => onNavigate('Alerts & Safety')}
              className="shrink-0 text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white transition flex items-center gap-1 shadow-sm"
            >
              View Plan <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Ask AVANI Bar & Suggestion Chips */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span>💬</span> Ask AVANI Weather Assistant
          </h2>
          <span className="text-xs text-slate-500 font-medium">Understands English, हिन्दी & Hinglish</span>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          <button
            onClick={() => onAskQuestion('Kya aaj baarish hogi?')}
            className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-200 transition"
          >
            ☔ Kya aaj baarish hogi?
          </button>
          <button
            onClick={() => onAskQuestion('Will it rain tomorrow?')}
            className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-200 transition"
          >
            🌤️ Tomorrow's weather?
          </button>
          <button
            onClick={() => onAskQuestion('Is it safe to travel this evening?')}
            className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-200 transition"
          >
            🚗 Is it safe to travel?
          </button>
          <button
            onClick={() => onAskQuestion('Should I carry an umbrella today?')}
            className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-200 transition"
          >
            ☂️ Should I carry an umbrella?
          </button>
          <button
            onClick={() => onAskQuestion('Give me agricultural crop advisory for today')}
            className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-200 transition"
          >
            🌾 Farmer Crop Advisory
          </button>
        </div>
      </div>

      {/* Today's Hourly Forecast Row */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900">⏱️ Today's Hourly Weather Timeline</h2>
          <button
            onClick={() => onNavigate('Forecast')}
            className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1"
          >
            See Full 24 Hours <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-7 gap-2.5">
          {hourlyList.slice(0, 7).map((h, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl border text-center transition ${
                h.rainProb >= 70
                  ? 'bg-sky-50/70 border-sky-200'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-[11px] font-semibold text-slate-500">{h.time}</div>
              <div className="text-2xl my-1.5">
                {h.rainProb >= 70 ? '⛈️' : h.rainProb >= 40 ? '🌦️' : '⛅'}
              </div>
              <div className="text-sm font-bold text-slate-900">{h.temp}°</div>
              <div className="text-[11px] font-semibold text-sky-600 mt-0.5">
                💧 {h.rainProb}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Navigation Grid */}
      <div>
        <h2 className="text-base font-bold text-slate-900 mb-3">⚡ Quick Intelligence Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <button
            onClick={() => onNavigate('Route Weather')}
            className="p-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-left transition shadow-sm group"
          >
            <Route className="w-5 h-5 text-sky-600 mb-2 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-sm text-slate-900">Route Weather Check</div>
            <p className="text-xs text-slate-500 mt-1">
              Highway weather checkpoints along travel routes.
            </p>
          </button>

          <button
            onClick={() => onNavigate('Alerts & Safety')}
            className="p-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-left transition shadow-sm group"
          >
            <ShieldAlert className="w-5 h-5 text-rose-600 mb-2 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-sm text-slate-900">Disaster Preparedness</div>
            <p className="text-xs text-slate-500 mt-1">
              Survival guides for Cyclones, Floods & Heatwaves.
            </p>
          </button>

          <button
            onClick={() => onNavigate('Climate History')}
            className="p-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-left transition shadow-sm group"
          >
            <History className="w-5 h-5 text-indigo-600 mb-2 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-sm text-slate-900">Climate Trend History</div>
            <p className="text-xs text-slate-500 mt-1">
              Compare current weather with 10-year patterns.
            </p>
          </button>

          <button
            onClick={() => onNavigate('Resilience Mode')}
            className="p-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-left transition shadow-sm group"
          >
            <Radio className="w-5 h-5 text-amber-600 mb-2 group-hover:scale-110 transition-transform" />
            <div className="font-bold text-sm text-slate-900">Resilience Mode</div>
            <p className="text-xs text-slate-500 mt-1">
              Offline cached data access during network outages.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};
