import React from 'react';
import { UserMode, SyncLogEntry, ConnectivityStatus } from '../types';
import {
  Check,
  Globe,
  Sliders,
  Shield,
  Volume2,
  Clock,
  RefreshCw,
  CheckCircle2,
  Database,
  Activity,
  Zap,
  RotateCcw,
  AlertOctagon,
  AlertCircle,
  XCircle
} from 'lucide-react';

interface SettingsViewProps {
  userMode: UserMode;
  setUserMode: (mode: UserMode) => void;
  language: string;
  setLanguage: (lang: string) => void;
  syncLogs?: SyncLogEntry[];
  onRefreshCache?: () => void;
  isSyncing?: boolean;
  isSimulatedOffline?: boolean;
  onResetSyncLogs?: () => void;
  syncStatus?: ConnectivityStatus;
  syncError?: string | null;
  onSimulateError?: () => void;
}

const MODES_LIST: { mode: UserMode; icon: string; desc: string; focus: string }[] = [
  {
    mode: 'General User',
    icon: '🌍',
    desc: 'Balanced everyday weather metrics, outdoor comfort ratings, and daily timeline projections.',
    focus: 'Temperature, Rain Chance, Air Quality, 24h Timeline',
  },
  {
    mode: 'Farmer (Kisan)',
    icon: '👨‍🌾',
    desc: 'Specialized agricultural guidance, soil saturation estimates, crop harvesting windows, and spray advisories.',
    focus: 'Soil Moisture, 3-Day Rain Intensity, Wind Squall Risk, Crop Storage Warnings',
  },
  {
    mode: 'Traveller & Commuter',
    icon: '✈️',
    desc: 'Highway safety advisories, road waterlogging notices, flight delay alerts, and departure windows.',
    focus: 'Highway Mist Hazard, Inter-City Route Weather, Thunderstorm Timing',
  },
  {
    mode: 'Student & College',
    icon: '🎓',
    desc: 'Campus transit advisories, outdoor sports suitability, and bad-weather transit precautions.',
    focus: 'Peak Heat Hours, Rain Umbrella Alert, Bus Route Flooding',
  },
  {
    mode: 'Household & Family',
    icon: '🏠',
    desc: 'Laundry drying feasibility, night-time cooling trends, and municipal water supply advisories.',
    focus: 'Clothes Drying Windows, Mosquito Risk, Power Surge Probability',
  },
];

const LANGUAGES = [
  'English',
  'हिन्दी (Hindi)',
  'বাংলা (Bengali)',
  'मराठी (Marathi)',
  'தமிழ் (Tamil)',
  'తెలుగు (Telugu)',
  'ગુજરાતી (Gujarati)',
  'ಕನ್ನಡ (Kannada)',
  'ਪੰਜਾਬੀ (Punjabi)',
];

export const SettingsView: React.FC<SettingsViewProps> = ({
  userMode,
  setUserMode,
  language,
  setLanguage,
  syncLogs = [],
  onRefreshCache,
  isSyncing = false,
  isSimulatedOffline = false,
  onResetSyncLogs,
  syncStatus = 'online',
  syncError = null,
  onSimulateError,
}) => {
  const recent5 = syncLogs.slice(0, 5);
  const okCount = recent5.filter((l) => l.status !== 'Error').length;
  const totalCount = recent5.length || 1;
  const successPct = Math.round((okCount / totalCount) * 100);
  const hasFailures = recent5.some((l) => l.status === 'Error');

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
          Personalization & Telemetry
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1.5 flex items-center gap-2">
          <Sliders className="w-6 h-6 text-sky-600" />
          User Modes & Settings
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Tailor how AVANI calculates weather intelligence, verify telemetry freshness, and configure accessibility.
        </p>
      </div>

      {/* Temporary Freshness Log View: Last 5 Successful Synchronizations */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <span>Data Freshness & Sync Log</span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
                      hasFailures
                        ? 'bg-red-50 text-red-700 border-red-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {hasFailures ? `${okCount}/5 OK (${5 - okCount} Failed)` : 'Last 5 Syncs Recorded'}
                  </span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Audit trail of recent data synchronizations between local cache and live Doppler radar streams.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            {onResetSyncLogs && (
              <button
                onClick={onResetSyncLogs}
                title="Reset log timestamps to default sample"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}

            {onSimulateError && (
              <button
                onClick={onSimulateError}
                disabled={isSyncing}
                title="Simulate a Doppler radar gateway timeout (504) to test error handling & red badges"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 bg-red-50/70 hover:bg-red-100/80 text-red-700 text-xs font-semibold transition shadow-sm disabled:opacity-50"
              >
                <AlertOctagon className="w-3.5 h-3.5 text-red-600" />
                <span>Simulate Error</span>
              </button>
            )}

            {onRefreshCache && (
              <button
                onClick={onRefreshCache}
                disabled={isSyncing}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition shadow-sm disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>{isSyncing ? 'Synchronizing...' : 'Sync Cache Now'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Telemetry Status Summary Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Stream Status</div>
            <div className="text-xs font-bold text-slate-900 mt-1 flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  syncStatus === 'error'
                    ? 'bg-red-500 animate-pulse'
                    : isSimulatedOffline
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
              />
              <span className={syncStatus === 'error' ? 'text-red-600 font-bold' : ''}>
                {syncStatus === 'error'
                  ? 'Error (504 Gateway)'
                  : isSimulatedOffline
                  ? 'Offline Cache Active'
                  : 'Live Doppler Feed'}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Freshness SLA</div>
            <div className="text-xs font-bold text-slate-900 mt-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-600" />
              <span>&lt; 30 Minutes</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Success Rate</div>
            <div
              className={`text-xs font-bold mt-1 flex items-center gap-1.5 ${
                hasFailures ? 'text-amber-600' : 'text-emerald-600'
              }`}
            >
              {hasFailures ? (
                <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              )}
              <span>
                {successPct}% ({okCount}/{totalCount} OK)
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Storage Layer</div>
            <div className="text-xs font-bold text-slate-900 mt-1 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-sky-600" />
              <span>IndexedDB / SQLite</span>
            </div>
          </div>
        </div>

        {/* The 5 Sync Timestamps Table */}
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Order</th>
                  <th className="py-2.5 px-3">Sync Timestamp</th>
                  <th className="py-2.5 px-3">Freshness</th>
                  <th className="py-2.5 px-3">Trigger Source</th>
                  <th className="py-2.5 px-3">Location</th>
                  <th className="py-2.5 px-3">Latency</th>
                  <th className="py-2.5 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {syncLogs && syncLogs.length > 0 ? (
                  syncLogs.slice(0, 5).map((log, index) => {
                    const isError = log.status === 'Error';
                    const isCached = log.status === 'Cached';
                    return (
                      <tr
                        key={log.id || index}
                        className={`hover:bg-slate-50/70 transition-colors ${
                          isError
                            ? 'bg-red-50/40 hover:bg-red-50/70'
                            : index === 0
                            ? 'bg-sky-50/30'
                            : ''
                        }`}
                      >
                        <td className="py-2.5 px-3 font-semibold text-slate-500">
                          {isError ? (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-100 text-red-700 font-bold text-[10px] border border-red-200">
                              <AlertCircle className="w-2.5 h-2.5 text-red-600" />
                              #{index + 1} Error
                            </span>
                          ) : index === 0 ? (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-sky-100 text-sky-700 font-bold text-[10px]">
                              #1 Latest
                            </span>
                          ) : (
                            `#${index + 1}`
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-bold flex items-center gap-1.5">
                          {isError ? (
                            <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                          ) : (
                            <Clock className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                          )}
                          <span className={isError ? 'text-red-700' : 'text-slate-900'}>
                            {log.timestamp}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`font-semibold px-2 py-0.5 rounded text-[11px] ${
                              isError
                                ? 'bg-red-100 text-red-800'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {isError ? 'Failed' : log.timeAgo}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
                            <Zap className="w-2.5 h-2.5 text-sky-600" />
                            {log.trigger}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-800">
                          <div>{log.location}</div>
                          {log.errorMessage && (
                            <div className="text-[10px] text-red-600 font-normal mt-0.5">
                              {log.errorMessage}
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-slate-500">
                          {log.durationMs || 96}ms
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          {isError ? (
                            <span
                              className="inline-flex items-center gap-1 font-bold text-red-700 bg-red-100/90 px-2 py-0.5 rounded-full text-[10px] border border-red-300 shadow-sm"
                              title={log.errorMessage || 'Doppler Radar Timeout (504)'}
                            >
                              <XCircle className="w-3 h-3 text-red-600" />
                              <span>Error (504)</span>
                            </span>
                          ) : isCached ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full text-[10px] border border-amber-200">
                              <span>Cached</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full text-[10px] border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Success</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-4 text-center text-slate-400">
                      No synchronization events recorded.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-[11px] text-slate-400 italic">
          * This temporary log retains the 5 most recent synchronization checkpoints to verify that hourly forecasts, air quality ratings, and radar alerts remain fresh and accurate.
        </p>
      </div>

      {/* User Modes Selection */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900">Choose Your Persona Mode</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {MODES_LIST.map((item) => {
            const isSelected = userMode === item.mode;
            return (
              <div
                key={item.mode}
                onClick={() => setUserMode(item.mode)}
                className={`p-4 rounded-xl border-2 transition cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'border-sky-600 bg-sky-50/50 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div>
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="font-bold text-sm text-slate-900 flex items-center justify-between">
                    <span>{item.mode}</span>
                    {isSelected && <Check className="w-4 h-4 text-sky-600" />}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-200/60 text-[11px] font-semibold text-sky-700">
                  Focus: {item.focus}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Language Selection */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Globe className="w-5 h-5 text-sky-600" />
          Language Selection (भाषा)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {LANGUAGES.map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`p-3 rounded-xl text-xs font-semibold text-left border transition ${
                language === lang
                  ? 'border-sky-600 bg-sky-50 text-sky-700 font-bold'
                  : 'border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Accessibility & Voice Settings */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-sky-600" />
          Voice & Accessibility Standards
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
          <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <input type="checkbox" defaultChecked className="rounded text-sky-600" />
            <span>Audio Read-Aloud for Critical Warning Alerts</span>
          </label>
          <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <input type="checkbox" defaultChecked className="rounded text-sky-600" />
            <span>Multi-modal Alert Indicators (Icons + Colors + Text Labels)</span>
          </label>
          <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <input type="checkbox" className="rounded text-sky-600" />
            <span>High Contrast Visual Scheme (WCAG AAA)</span>
          </label>
          <label className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <input type="checkbox" defaultChecked className="rounded text-sky-600" />
            <span>Haptic Feedback on Storm Warning Notifications</span>
          </label>
        </div>
      </div>
    </div>
  );
};
