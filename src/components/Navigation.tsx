import React, { useState } from 'react';
import {
  Home,
  MessageSquare,
  Calendar,
  AlertTriangle,
  Route,
  History,
  Radio,
  Settings,
  MapPin,
  FileCode,
  ShieldCheck,
  Wifi,
  WifiOff,
  Clock,
  RefreshCw,
  Database,
  CheckCircle2,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Activity,
  AlertOctagon,
  AlertCircle,
  XCircle
} from 'lucide-react';
import { UserMode, SyncLogEntry, ConnectivityStatus } from '../types';

interface NavigationProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  cityList: string[];
  userMode: UserMode;
  isSimulatedOffline: boolean;
  setIsSimulatedOffline: (val: boolean) => void;
  lastUpdated: string;
  onRefreshCache?: () => void;
  isSyncing?: boolean;
  syncLogs?: SyncLogEntry[];
  syncStatus?: ConnectivityStatus;
  syncError?: string | null;
  onSimulateError?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentTab,
  setCurrentTab,
  selectedCity,
  setSelectedCity,
  cityList,
  userMode,
  isSimulatedOffline,
  setIsSimulatedOffline,
  lastUpdated,
  onRefreshCache,
  isSyncing = false,
  syncLogs = [],
  syncStatus = 'online',
  syncError = null,
  onSimulateError,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showFreshnessLog, setShowFreshnessLog] = useState(false);

  // Derive effective status considering offline toggle and active error
  const effectiveStatus: ConnectivityStatus = syncStatus === 'error'
    ? 'error'
    : isSimulatedOffline
    ? 'cached'
    : syncStatus;

  const navItems = [
    { id: 'Home', label: 'Home Dashboard', icon: Home },
    { id: 'Ask AVANI', label: 'Ask AVANI (AI Chat)', icon: MessageSquare },
    { id: 'Forecast', label: '7-Day Forecast', icon: Calendar },
    { id: 'Alerts & Safety', label: 'Alerts & Preparedness', icon: AlertTriangle },
    { id: 'Route Weather', label: 'Route Weather Check', icon: Route },
    { id: 'Climate History', label: 'Climate Trend Analysis', icon: History },
    { id: 'Resilience Mode', label: 'Resilience (Offline)', icon: Radio },
    { id: 'Settings', label: 'User Modes & Settings', icon: Settings },
    { id: 'Python Explorer', label: '🐍 Python Streamlit Code', icon: FileCode, highlight: true },
  ];

  const handleSelectTab = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Top Navigation Header */}
      <div className="lg:hidden w-full bg-slate-900 text-slate-100 border-b border-slate-800 px-4 py-3 sticky top-0 z-30 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-sky-500 flex items-center justify-center font-black text-white text-base shadow-sm">
            A
          </div>
          <span className="font-extrabold text-lg tracking-tight text-white">AVANI</span>
        </div>

        {/* Mobile Visual Indicator: Connectivity & Timestamp */}
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
              effectiveStatus === 'error'
                ? 'bg-red-950/85 border-red-500/70 text-red-300'
                : effectiveStatus === 'cached'
                ? 'bg-yellow-950/80 border-yellow-500/70 text-yellow-300'
                : 'bg-emerald-950/80 border-emerald-500/70 text-emerald-300'
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  effectiveStatus === 'error'
                    ? 'bg-red-400'
                    : effectiveStatus === 'cached'
                    ? 'bg-yellow-400'
                    : 'bg-emerald-400'
                }`}
              />
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  effectiveStatus === 'error'
                    ? 'bg-red-500'
                    : effectiveStatus === 'cached'
                    ? 'bg-yellow-400'
                    : 'bg-emerald-400'
                }`}
              />
            </span>
            <span>{effectiveStatus === 'error' ? 'Error' : effectiveStatus === 'cached' ? 'Cached' : 'Online'}</span>
            <span className="opacity-40">•</span>
            <span className="font-mono">{lastUpdated}</span>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Main Sidebar Navigation */}
      <aside
        className={`${
          mobileMenuOpen ? 'block fixed inset-0 z-40' : 'hidden lg:flex'
        } w-full lg:w-72 bg-slate-900 text-slate-200 flex-col border-r border-slate-800 shrink-0 h-screen sticky top-0 overflow-y-auto`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center font-black text-white text-lg shadow-md shadow-sky-500/20">
              A
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white">AVANI</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-950 text-sky-400 font-semibold border border-sky-800/50">
                  v1.0
                </span>
              </div>
            </div>
          </div>

          {mobileMenuOpen && (
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Location Selector */}
        <div className="p-4 border-b border-slate-800/80">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              Active Location
            </label>
            <span className="text-[10px] text-slate-500 font-mono">
              Freshness Status
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="flex-1 min-w-0 bg-slate-800 border border-slate-700 text-slate-100 text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors"
            >
              {cityList.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            {/* Color-coded connectivity badge: Green for online, Yellow for cached, Red for error */}
            <div
              id="city-connectivity-badge"
              title={
                effectiveStatus === 'error'
                  ? `Red badge: Error — Refresh operation failed: ${syncError || 'Doppler radar gateway timeout (504)'}`
                  : effectiveStatus === 'cached'
                  ? 'Yellow badge: Cached — Weather telemetry served from local offline cache'
                  : 'Green badge: Online — Telemetry streaming live from Doppler radar'
              }
              className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-bold border transition-all cursor-default select-none shadow-sm ${
                effectiveStatus === 'error'
                  ? 'bg-red-950/90 text-red-300 border-red-500/80 shadow-red-500/25 ring-1 ring-red-500/40 animate-pulse'
                  : effectiveStatus === 'cached'
                  ? 'bg-yellow-950/90 text-yellow-300 border-yellow-500/70 shadow-yellow-500/15 ring-1 ring-yellow-500/30'
                  : 'bg-emerald-950/90 text-emerald-300 border-emerald-500/70 shadow-emerald-500/15 ring-1 ring-emerald-500/30'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    effectiveStatus === 'error'
                      ? 'bg-red-400'
                      : effectiveStatus === 'cached'
                      ? 'bg-yellow-400'
                      : 'bg-emerald-400'
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    effectiveStatus === 'error'
                      ? 'bg-red-500'
                      : effectiveStatus === 'cached'
                      ? 'bg-yellow-400'
                      : 'bg-emerald-400'
                  }`}
                />
              </span>
              <span className="text-[11px] font-bold tracking-tight">
                {effectiveStatus === 'error' ? 'Sync Error' : effectiveStatus === 'cached' ? 'Cached' : 'Online'}
              </span>
            </div>
          </div>
        </div>

        {/* Visual Indicator: Cached Weather Data Status & Last Updated Timestamp */}
        <div className={`mx-3 mt-3.5 mb-1 p-3.5 rounded-xl border shadow-sm space-y-2.5 transition-colors ${
          effectiveStatus === 'error'
            ? 'bg-red-950/25 border-red-800/80'
            : 'bg-slate-800/60 border-slate-700/80'
        }`}>
          {/* Status Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    effectiveStatus === 'error'
                      ? 'bg-red-400'
                      : effectiveStatus === 'cached'
                      ? 'bg-amber-400'
                      : 'bg-emerald-400'
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    effectiveStatus === 'error'
                      ? 'bg-red-500'
                      : effectiveStatus === 'cached'
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                  }`}
                />
              </span>
              <span
                className={`text-xs font-bold tracking-tight ${
                  effectiveStatus === 'error'
                    ? 'text-red-300'
                    : effectiveStatus === 'cached'
                    ? 'text-amber-300'
                    : 'text-emerald-400'
                }`}
              >
                {effectiveStatus === 'error'
                  ? 'Radar Sync Failed'
                  : effectiveStatus === 'cached'
                  ? 'Offline Cache Active'
                  : 'Live Data Stream'}
              </span>
            </div>

            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                effectiveStatus === 'error'
                  ? 'bg-red-950/90 text-red-300 border-red-800/80'
                  : effectiveStatus === 'cached'
                  ? 'bg-amber-950/80 text-amber-300 border-amber-800/70'
                  : 'bg-emerald-950/80 text-emerald-300 border-emerald-800/70'
              }`}
            >
              {effectiveStatus === 'error'
                ? 'Error 504'
                : effectiveStatus === 'cached'
                ? 'Local Cache'
                : 'Online Sync'}
            </span>
          </div>

          {/* Error Banner when sync fails */}
          {effectiveStatus === 'error' && (
            <div className="p-2 rounded-lg bg-red-950/80 border border-red-800/90 text-[11px] text-red-300 flex items-start gap-1.5">
              <AlertOctagon className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
              <div className="flex-1 text-[10px] leading-tight">
                <div className="font-bold text-red-200">Telemetry Stream Error</div>
                <div className="text-red-300/80 mt-0.5">{syncError || 'Doppler Gateway Timeout (504)'}</div>
              </div>
            </div>
          )}

          {/* Last-Updated Timestamp Display */}
          <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              <span className="text-[11px] font-medium">Last Synced:</span>
            </div>
            <div className="flex items-center gap-1 font-mono text-xs font-semibold text-sky-200 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700/60">
              <span>{lastUpdated}</span>
            </div>
          </div>

          {/* Cache Mechanism & Manual Refresh Action */}
          <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Database className="w-3 h-3 text-slate-400" />
              <span className="text-[10px] truncate max-w-[85px]">
                {effectiveStatus === 'error'
                  ? 'Stale Cache'
                  : effectiveStatus === 'cached'
                  ? 'IndexedDB Fallback'
                  : 'Doppler Radar Cache'}
              </span>
            </div>
            <div className="flex items-center gap-1">
              {onSimulateError && (
                <button
                  onClick={onSimulateError}
                  disabled={isSyncing}
                  title="Simulate network / Doppler sync failure to test error state"
                  className="text-[9px] text-slate-400 hover:text-red-300 px-1.5 py-0.5 rounded border border-slate-700/50 hover:bg-slate-800 transition disabled:opacity-50"
                >
                  Test Error
                </button>
              )}
              {onRefreshCache && (
                <button
                  onClick={onRefreshCache}
                  disabled={isSyncing}
                  title={effectiveStatus === 'error' ? 'Retry failed synchronization' : 'Sync and refresh cached weather telemetry'}
                  className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded transition border disabled:opacity-50 ${
                    effectiveStatus === 'error'
                      ? 'bg-red-900/60 text-red-200 border-red-600/80 hover:bg-red-800/80'
                      : 'text-sky-400 hover:text-sky-300 hover:bg-slate-700/70 border-slate-700/60'
                  }`}
                >
                  <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin text-sky-300' : ''}`} />
                  <span>{isSyncing ? 'Syncing...' : effectiveStatus === 'error' ? 'Retry' : 'Sync'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Temporary Freshness Log: Last 5 Successful Sync Timestamps */}
          <div className="pt-2 border-t border-slate-700/60">
            <button
              onClick={() => setShowFreshnessLog(!showFreshnessLog)}
              className="w-full flex items-center justify-between text-[11px] font-semibold text-slate-300 hover:text-sky-300 py-1 transition group"
              title="Toggle last 5 synchronization timestamps"
            >
              <div className="flex items-center gap-1.5 text-slate-300 group-hover:text-sky-300">
                <Activity className="w-3.5 h-3.5 text-sky-400" />
                <span>Freshness Log</span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-slate-900/90 text-sky-300 border border-slate-700">
                  Last 5
                </span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <span>{showFreshnessLog ? 'Hide' : 'View'}</span>
                {showFreshnessLog ? (
                  <ChevronUp className="w-3 h-3 text-slate-400" />
                ) : (
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                )}
              </div>
            </button>

            {showFreshnessLog && (
              <div className="mt-2 space-y-1.5 bg-slate-950/80 p-2.5 rounded-lg border border-slate-700/80">
                <div className="flex items-center justify-between text-[10px] text-slate-400 pb-1 border-b border-slate-800 font-semibold uppercase tracking-wider">
                  <span>Recent 5 Syncs</span>
                  {syncLogs.slice(0, 5).some((l) => l.status === 'Error') ? (
                    <span className="text-red-400 flex items-center gap-1 font-mono">
                      <AlertCircle className="w-2.5 h-2.5" />
                      {syncLogs.slice(0, 5).filter((l) => l.status !== 'Error').length}/5 OK
                    </span>
                  ) : (
                    <span className="text-emerald-400 flex items-center gap-1 font-mono">
                      <CheckCircle2 className="w-2.5 h-2.5" /> 5/5 OK
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-0.5">
                  {syncLogs && syncLogs.length > 0 ? (
                    syncLogs.slice(0, 5).map((log, idx) => {
                      const isError = log.status === 'Error';
                      const isCached = log.status === 'Cached';
                      return (
                        <div
                          key={log.id || idx}
                          className={`p-1.5 rounded border space-y-0.5 ${
                            isError
                              ? 'bg-red-950/40 border-red-800/60 text-red-200'
                              : 'bg-slate-900/90 border-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                  isError
                                    ? 'bg-red-400 ring-2 ring-red-500/40 animate-pulse'
                                    : isCached
                                    ? 'bg-yellow-400'
                                    : 'bg-emerald-400'
                                }`}
                              />
                              <span
                                className={`font-mono text-[11px] font-bold ${
                                  isError ? 'text-red-200' : 'text-slate-200'
                                }`}
                              >
                                {log.timestamp}
                              </span>
                            </div>
                            <span
                              className={`text-[10px] font-mono font-medium ${
                                isError ? 'text-red-400' : 'text-sky-400'
                              }`}
                            >
                              {isError ? 'Failed' : log.timeAgo}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[9px] text-slate-400 pl-3">
                            <span
                              className={`px-1 py-0.2 rounded border ${
                                isError
                                  ? 'bg-red-900/50 text-red-300 border-red-700/60'
                                  : 'bg-slate-800 text-slate-300 border-slate-700/50'
                              }`}
                            >
                              {isError ? 'Sync Error (504)' : log.trigger}
                            </span>
                            <span className="truncate max-w-[100px] text-slate-400">
                              {isError ? 'Gateway Timeout' : log.location.split(',')[0]}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-xs text-slate-500 py-1 text-center">No logs recorded yet.</div>
                  )}
                </div>

                <div className="pt-1.5 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800/80">
                  <span className="text-slate-500">SLA: &lt;30m freshness</span>
                  <button
                    onClick={() => {
                      setCurrentTab('Settings');
                      setMobileMenuOpen(false);
                    }}
                    className="text-sky-400 hover:text-sky-300 font-medium inline-flex items-center gap-0.5"
                  >
                    <span>Full Log in Settings →</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <div className="p-3 flex-1 space-y-1">
          <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Navigation
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? item.highlight
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-sky-600 text-white shadow-sm'
                    : item.highlight
                    ? 'text-emerald-300 hover:bg-emerald-950/40 border border-emerald-800/40'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? 'text-white' : item.highlight ? 'text-emerald-400' : 'text-slate-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Persona Mode & Connectivity Toggle Footer */}
        <div className="p-4 border-t border-slate-800 space-y-3 bg-slate-950/40">
          <div className="bg-slate-800/60 rounded-lg p-2.5 border border-slate-700/60">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Active Persona
            </div>
            <div className="text-xs font-bold text-sky-300 mt-0.5">{userMode}</div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              {isSimulatedOffline ? (
                <WifiOff className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Wifi className="w-3.5 h-3.5 text-emerald-400" />
              )}
              <span className="text-xs font-medium text-slate-300">
                {isSimulatedOffline ? 'Offline Mode' : 'Connected'}
              </span>
            </div>
            <button
              onClick={() => {
                const next = !isSimulatedOffline;
                setIsSimulatedOffline(next);
                if (next) setCurrentTab('Resilience Mode');
              }}
              className={`text-[11px] font-semibold px-2.5 py-1 rounded transition border ${
                isSimulatedOffline
                  ? 'bg-amber-950/60 text-amber-300 border-amber-800 hover:bg-amber-900/60'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {isSimulatedOffline ? 'Go Online' : 'Simulate Offline'}
            </button>
          </div>

          <div className="text-[11px] text-slate-500 pt-1 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
            <span>Figma Make Design Standard</span>
          </div>
        </div>
      </aside>
    </>
  );
};
