import React, { useState } from 'react';
import { Route, Navigation as NavIcon, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { ROUTE_CHECKPOINTS } from '../data/mockData';

export const RouteWeatherView: React.FC = () => {
  const [origin, setOrigin] = useState('Faridabad (Haryana)');
  const [dest, setDest] = useState('Bengaluru (Karnataka)');

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
          Highway Intelligence
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1.5 flex items-center gap-2">
          <Route className="w-6 h-6 text-sky-600" />
          Route Weather & Corridor Risk Analysis
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Live atmospheric conditions along inter-state road corridors and Golden Quadrilateral routes.
        </p>
      </div>

      {/* Origin-Destination Input */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
            Origin City
          </label>
          <select
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-medium text-slate-800"
          >
            <option>Faridabad (Haryana)</option>
            <option>New Delhi</option>
            <option>Jaipur</option>
            <option>Mumbai</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
            Destination City
          </label>
          <select
            value={dest}
            onChange={(e) => setDest(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-medium text-slate-800"
          >
            <option>Bengaluru (Karnataka)</option>
            <option>Mumbai</option>
            <option>Kolkata</option>
            <option>Shimla</option>
          </select>
        </div>

        <div className="flex items-end">
          <button className="w-full py-2.5 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition shadow-sm flex items-center justify-center gap-2">
            <NavIcon className="w-4 h-4" /> Recalculate Route
          </button>
        </div>
      </div>

      {/* Best Travel Window Recommendation */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-5 text-emerald-950 shadow-sm">
        <div className="flex items-center gap-2 font-bold text-base mb-1">
          <Clock className="w-5 h-5 text-emerald-700" />
          Optimal Travel Window: Depart before 1:30 PM
        </div>
        <p className="text-xs sm:text-sm text-emerald-900/90 leading-relaxed">
          Departure prior to early afternoon guarantees passage through Haryana and Rajasthan bypasses in dry weather. Evening thunderstorms between 4:30 PM and 7:00 PM will reduce visibility across Delhi NCR and western expressway junctions.
        </p>
      </div>

      {/* Waypoint Checkpoints */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">🛣️ Highway Waypoints (NH48 Expressway)</h2>

        {ROUTE_CHECKPOINTS.map((cp, idx) => {
          const isHazard = cp.status === 'Hazard';
          const isCaution = cp.status === 'Caution';
          return (
            <div
              key={idx}
              className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="min-w-[180px]">
                <div className="font-bold text-slate-900">{cp.city}</div>
                <div className="text-xs text-slate-500">Distance: {cp.distanceKm} km from origin</div>
              </div>

              <div className="flex items-center gap-3 min-w-[170px]">
                <span className="text-2xl">
                  {cp.rainProb >= 60 ? '🌧️' : cp.rainProb >= 30 ? '🌦️' : '☀️'}
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-800">{cp.temp}°C • {cp.condition}</div>
                  <div className="text-xs font-medium text-sky-600">💧 {cp.rainProb}% rain chance</div>
                </div>
              </div>

              <div>
                <span
                  className={`text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                    isHazard
                      ? 'bg-rose-100 text-rose-700 border border-rose-200'
                      : isCaution
                      ? 'bg-amber-100 text-amber-800 border border-amber-200'
                      : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  {cp.status}
                </span>
              </div>

              <div className="text-xs text-slate-600 max-w-md md:text-right">
                <b>Road Advisory:</b> {cp.advisory}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
