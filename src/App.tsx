/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomeDashboard } from './components/HomeDashboard';
import { AskAvaniChat } from './components/AskAvaniChat';
import { ForecastView } from './components/ForecastView';
import { AlertsView } from './components/AlertsView';
import { RouteWeatherView } from './components/RouteWeatherView';
import { HistoryView } from './components/HistoryView';
import { ResilienceView } from './components/ResilienceView';
import { SettingsView } from './components/SettingsView';
import { PythonProjectExplorer } from './components/PythonProjectExplorer';
import { CITIES_WEATHER, HOURLY_ITEMS, DAILY_ITEMS, ALERTS_LIST } from './data/mockData';
import { UserMode, SyncLogEntry, ConnectivityStatus } from './types';

const DEFAULT_SYNC_LOGS: SyncLogEntry[] = [
  {
    id: 'sync-1',
    timestamp: '10:42:18 AM',
    timeAgo: 'Just now',
    trigger: 'Manual Sync',
    status: 'Success',
    location: 'Faridabad, Haryana',
    durationMs: 94,
    dataPoints: 24,
  },
  {
    id: 'sync-2',
    timestamp: '10:15:02 AM',
    timeAgo: '27m ago',
    trigger: 'Auto-Refresh',
    status: 'Success',
    location: 'Faridabad, Haryana',
    durationMs: 112,
    dataPoints: 24,
  },
  {
    id: 'sync-3',
    timestamp: '09:45:10 AM',
    timeAgo: '57m ago',
    trigger: 'Auto-Refresh',
    status: 'Success',
    location: 'Faridabad, Haryana',
    durationMs: 108,
    dataPoints: 24,
  },
  {
    id: 'sync-4',
    timestamp: '09:12:45 AM',
    timeAgo: '1h 30m ago',
    trigger: 'City Switched',
    status: 'Success',
    location: 'New Delhi, Delhi',
    durationMs: 135,
    dataPoints: 24,
  },
  {
    id: 'sync-5',
    timestamp: '08:30:00 AM',
    timeAgo: '2h 12m ago',
    trigger: 'Initial Boot',
    status: 'Success',
    location: 'Faridabad, Haryana',
    durationMs: 160,
    dataPoints: 24,
  },
];

export default function App() {
  const cityKeys = Object.keys(CITIES_WEATHER);
  const [selectedCity, setSelectedCity] = useState(cityKeys[0]);
  const [currentTab, setCurrentTab] = useState('Home');
  const [userMode, setUserMode] = useState<UserMode>('General User');
  const [language, setLanguage] = useState('English');
  const [isSimulatedOffline, setIsSimulatedOffline] = useState(false);
  const [chatInitialPrompt, setChatInitialPrompt] = useState<string | undefined>(undefined);
  const [weatherUpdates, setWeatherUpdates] = useState<Record<string, string>>({});
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncLogs, setSyncLogs] = useState<SyncLogEntry[]>(DEFAULT_SYNC_LOGS);
  const [syncStatus, setSyncStatus] = useState<ConnectivityStatus>('online');
  const [syncError, setSyncError] = useState<string | null>(null);

  const baseWeather = CITIES_WEATHER[selectedCity] || CITIES_WEATHER[cityKeys[0]];
  const currentWeather = {
    ...baseWeather,
    lastUpdated: weatherUpdates[selectedCity] || baseWeather.lastUpdated,
    isCached: isSimulatedOffline,
  };

  const handleRefreshCache = () => {
    setIsSyncing(true);
    setTimeout(() => {
      const now = new Date();
      const formattedShort = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const formattedWithSeconds = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      setWeatherUpdates((prev) => ({
        ...prev,
        [selectedCity]: formattedShort,
      }));

      // Successful refresh clears error state and restores online status
      setSyncStatus('online');
      setSyncError(null);

      const newEntry: SyncLogEntry = {
        id: `sync-${Date.now()}`,
        timestamp: formattedWithSeconds,
        timeAgo: 'Just now',
        trigger: isSimulatedOffline ? 'Network Reconnect' : 'Manual Sync',
        status: isSimulatedOffline ? 'Cached' : 'Success',
        location: selectedCity,
        durationMs: Math.floor(Math.random() * 60) + 85,
        dataPoints: 24,
      };

      setSyncLogs((prev) => [newEntry, ...prev.slice(0, 4)]);
      setIsSyncing(false);
    }, 600);
  };

  const handleSimulateError = () => {
    setIsSyncing(true);
    setTimeout(() => {
      const now = new Date();
      const formattedWithSeconds = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      const errorMessage = 'Doppler Radar Gateway Timeout (504)';
      setSyncStatus('error');
      setSyncError(errorMessage);

      const errorEntry: SyncLogEntry = {
        id: `sync-err-${Date.now()}`,
        timestamp: formattedWithSeconds,
        timeAgo: 'Just now',
        trigger: 'Simulated Network Error',
        status: 'Error',
        location: selectedCity,
        durationMs: 1420,
        dataPoints: 0,
        errorMessage,
      };

      setSyncLogs((prev) => [errorEntry, ...prev.slice(0, 4)]);
      setIsSyncing(false);
    }, 500);
  };

  const handleCitySelect = (newCity: string) => {
    setSelectedCity(newCity);
    const now = new Date();
    const formattedWithSeconds = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    if (syncStatus === 'error') {
      setSyncStatus('online');
      setSyncError(null);
    }

    const newEntry: SyncLogEntry = {
      id: `sync-${Date.now()}`,
      timestamp: formattedWithSeconds,
      timeAgo: 'Just now',
      trigger: 'City Switched',
      status: isSimulatedOffline ? 'Cached' : 'Success',
      location: newCity,
      durationMs: Math.floor(Math.random() * 50) + 95,
      dataPoints: 24,
    };

    setSyncLogs((prev) => [newEntry, ...prev.slice(0, 4)]);
  };

  const handleResetSyncLogs = () => {
    setSyncLogs(DEFAULT_SYNC_LOGS);
    setSyncStatus('online');
    setSyncError(null);
  };

  const handleAskQuestion = (prompt: string) => {
    setChatInitialPrompt(prompt);
    setCurrentTab('Ask AVANI');
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50 font-sans text-slate-900 antialiased selection:bg-sky-500 selection:text-white">
      {/* Sidebar / Top Navigation */}
      <Navigation
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setChatInitialPrompt(undefined);
          setCurrentTab(tab);
        }}
        selectedCity={selectedCity}
        setSelectedCity={handleCitySelect}
        cityList={cityKeys}
        userMode={userMode}
        isSimulatedOffline={isSimulatedOffline}
        setIsSimulatedOffline={setIsSimulatedOffline}
        lastUpdated={currentWeather.lastUpdated}
        onRefreshCache={handleRefreshCache}
        isSyncing={isSyncing}
        syncLogs={syncLogs}
        syncStatus={syncStatus}
        syncError={syncError}
        onSimulateError={handleSimulateError}
      />

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-y-auto max-h-screen">
        {currentTab === 'Home' && (
          <HomeDashboard
            weather={currentWeather}
            hourlyList={HOURLY_ITEMS}
            alerts={ALERTS_LIST}
            userMode={userMode}
            onAskQuestion={handleAskQuestion}
            onNavigate={(tab) => setCurrentTab(tab)}
          />
        )}

        {currentTab === 'Ask AVANI' && (
          <AskAvaniChat
            weather={currentWeather}
            hourlyList={HOURLY_ITEMS}
            initialPrompt={chatInitialPrompt}
          />
        )}

        {currentTab === 'Forecast' && (
          <ForecastView
            dailyList={DAILY_ITEMS}
            hourlyList={HOURLY_ITEMS}
            location={currentWeather.location}
          />
        )}

        {currentTab === 'Alerts & Safety' && (
          <AlertsView
            alerts={ALERTS_LIST}
            location={currentWeather.location}
          />
        )}

        {currentTab === 'Route Weather' && <RouteWeatherView />}

        {currentTab === 'Climate History' && (
          <HistoryView location={currentWeather.location} />
        )}

        {currentTab === 'Resilience Mode' && (
          <ResilienceView weather={currentWeather} />
        )}

        {currentTab === 'Settings' && (
          <SettingsView
            userMode={userMode}
            setUserMode={setUserMode}
            language={language}
            setLanguage={setLanguage}
            syncLogs={syncLogs}
            onRefreshCache={handleRefreshCache}
            isSyncing={isSyncing}
            isSimulatedOffline={isSimulatedOffline}
            onResetSyncLogs={handleResetSyncLogs}
            syncStatus={syncStatus}
            syncError={syncError}
            onSimulateError={handleSimulateError}
          />
        )}

        {currentTab === 'Python Explorer' && <PythonProjectExplorer />}
      </main>
    </div>
  );
}

