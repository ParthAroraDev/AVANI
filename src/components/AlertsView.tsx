import React, { useState } from 'react';
import { AlertTriangle, Shield, CheckSquare, PhoneCall } from 'lucide-react';
import { AlertItem } from '../types';

interface AlertsViewProps {
  alerts: AlertItem[];
  location: string;
}

const PREPAREDNESS_DATA = [
  {
    category: '⚡ Thunderstorms & Lightning',
    description: 'Rapidly developing convective storms accompanied by lightning and microburst squalls.',
    dos: [
      'Seek immediate shelter in an enclosed concrete building or hardtop vehicle.',
      'Unplug sensitive electronics before squalls hit.',
      'Keep mobile devices charged and emergency torches accessible.',
    ],
    donts: [
      'Never stand under isolated tall trees or near wire fences.',
      'Avoid open rooftops, terraces, and water bodies.',
      'Do not drive through flooded underpasses.',
    ],
    checklist: ['Flashlight with extra cells', 'Phones charged to 100%', 'Windows latched', 'Outdoor items secured'],
  },
  {
    category: '🔥 Extreme Heatwave',
    description: 'Day temperatures exceeding 42°C with high humidity causing heat stress.',
    dos: [
      'Drink frequent electrolyte fluids (ORS, coconut water, lemon water).',
      'Wear loose-fitting, light-colored breathable cotton clothes.',
      'Schedule outdoor work before 10:00 AM or after 5:30 PM.',
    ],
    donts: [
      'Avoid direct afternoon sun between 12:00 PM and 4:00 PM.',
      'Avoid alcohol or high-sugar caffeinated drinks.',
      'Never leave children or pets in closed vehicles.',
    ],
    checklist: ['ORS packets stocked', 'Cold wet towels ready', 'Curtains drawn during peak sun', 'Plenty of drinking water'],
  },
  {
    category: '🌊 Urban Flood & Cloudburst',
    description: 'Heavy precipitation causing storm drains to surcharge and waterlogging roads.',
    dos: [
      'Move valuable appliances and IDs to higher floors.',
      'Switch off the main electric breaker if floodwater enters the house.',
      'Drink only boiled or bottled water to prevent water-borne illnesses.',
    ],
    donts: [
      'Do not walk or drive through moving water deeper than 6 inches.',
      'Stay away from downed power lines and electric transformers.',
    ],
    checklist: ['3-day supply of drinking water', 'Waterproof emergency bag for IDs', 'Basic first-aid kit', 'Rubber boots'],
  },
];

export const AlertsView: React.FC<AlertsViewProps> = ({ alerts, location }) => {
  const [activeGuide, setActiveGuide] = useState(0);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
          Emergency Awareness
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1.5 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-rose-600" />
          Weather Alerts & Disaster Preparedness
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Real-time meteorology warnings cross-verified with IMD and survival operating procedures.
        </p>
      </div>

      {/* Severity Legend for Accessibility */}
      <div className="flex flex-wrap gap-3 bg-white p-3.5 rounded-xl border border-slate-200 text-xs font-bold shadow-sm">
        <span className="text-emerald-700">🟢 Normal (No Threat)</span>
        <span className="text-yellow-700">🟡 Advisory (Be Aware)</span>
        <span className="text-orange-700">🟠 Watch (Be Prepared)</span>
        <span className="text-rose-700">🔴 Warning (Take Immediate Action)</span>
      </div>

      {/* Active Alerts List */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900">🚨 Active Bulletins for {location}</h2>
        {alerts.map((alert) => {
          const isWarning = alert.severity === 'Warning';
          return (
            <div
              key={alert.id}
              className={`p-5 rounded-2xl border ${
                isWarning
                  ? 'bg-rose-50/70 border-rose-300 text-rose-950'
                  : 'bg-amber-50/70 border-amber-300 text-amber-950'
              } shadow-sm`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{isWarning ? '🔴' : '🟡'}</span>
                  <h3 className="font-bold text-base">{alert.title}</h3>
                </div>
                <span
                  className={`text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                    isWarning ? 'bg-rose-600 text-white' : 'bg-amber-600 text-white'
                  }`}
                >
                  {alert.severity}
                </span>
              </div>

              <div className="text-xs font-semibold mt-2 opacity-85">
                Location: {alert.location} • Valid: {alert.timeWindow}
              </div>

              <p className="text-sm mt-2 leading-relaxed">{alert.expectedCondition}</p>

              <div className="mt-3 bg-white/80 rounded-xl p-3 border border-slate-200/60 text-xs">
                <div className="font-bold mb-1">Potential Impact:</div>
                <div>{alert.impact}</div>
              </div>

              <div className="mt-3 text-xs">
                <div className="font-bold mb-1.5">Actionable Guidelines:</div>
                <ul className="list-disc pl-5 space-y-1">
                  {alert.actions.map((act, idx) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 pt-2 text-[11px] opacity-75 border-t border-slate-300/40">
                Source: {alert.source} • {alert.updatedAt}
              </div>
            </div>
          );
        })}
      </div>

      {/* Preparedness Center */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Shield className="w-5 h-5 text-sky-600" />
            Disaster Preparedness Action Plans (NDMA Framework)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Standard operating survival procedures for extreme climate events in India.
          </p>
        </div>

        {/* Hazard Selector Pills */}
        <div className="flex flex-wrap gap-2">
          {PREPAREDNESS_DATA.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setActiveGuide(idx)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeGuide === idx
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {p.category}
            </button>
          ))}
        </div>

        {/* Active Guide Content */}
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900">{PREPAREDNESS_DATA[activeGuide].category}</h3>
            <p className="text-xs text-slate-600 mt-1">{PREPAREDNESS_DATA[activeGuide].description}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-3.5 rounded-xl border border-emerald-100">
              <div className="text-xs font-bold text-emerald-800 mb-2">✅ What You SHOULD Do:</div>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                {PREPAREDNESS_DATA[activeGuide].dos.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-rose-100">
              <div className="text-xs font-bold text-rose-800 mb-2">❌ What to AVOID:</div>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                {PREPAREDNESS_DATA[activeGuide].donts.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-800 mb-2">🎒 Emergency Go-Bag Checklist:</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PREPAREDNESS_DATA[activeGuide].checklist.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs bg-white p-2 rounded-lg border border-slate-200">
                  <CheckSquare className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Emergency Helplines */}
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-sky-900">
          <div className="flex items-center gap-2 font-bold">
            <PhoneCall className="w-4 h-4 text-sky-700" />
            National Helplines: NDRF: 1078 | Emergency Unified: 112 | IMD Weather: 1800-180-1717
          </div>
          <span className="text-[11px] text-sky-700 font-medium">Toll-free 24x7</span>
        </div>
      </div>
    </div>
  );
};
