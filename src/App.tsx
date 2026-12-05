import { useEffect, useState } from 'react';
import { HeaderNav, type ThemePreference } from './components/HeaderNav';
import {
  INITIAL_MAINTENANCE_ALERTS,
  type AppRoute,
  type MaintenanceAlertItem,
} from './data/demoData';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { DashboardPage } from './pages/DashboardPage';
import { DefectDetectionPage } from './pages/DefectDetectionPage';
import { ImpactPage } from './pages/ImpactPage';
import { LandingPage } from './pages/LandingPage';
import { PredictiveMaintenancePage } from './pages/PredictiveMaintenancePage';

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'Bug Busters | AI Fabric Defect & Predictive Maintenance',
  '/dashboard': 'Operations Dashboard | Bug Busters',
  '/defect-detection': 'Fabric Defect Detection | Bug Busters',
  '/predictive-maintenance': 'Predictive Maintenance | Bug Busters',
  '/analytics': 'Analytics & Reports | Bug Busters',
  '/impact': 'SDG 9.4 & Architecture | Bug Busters',
};

function parseRouteFromHash(): AppRoute {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  if (raw in ROUTE_TITLES) {
    return raw as AppRoute;
  }
  return '/';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromHash());
  const [theme, setTheme] = useState<ThemePreference>('auto');
  const [alerts, setAlerts] = useState<MaintenanceAlertItem[]>(INITIAL_MAINTENANCE_ALERTS);

  useEffect(() => {
    const onHashChange = () => setRoute(parseRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'auto') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
  }, [theme]);

  const handleNavigate = (next: AppRoute) => {
    if (window.location.hash !== `#${next}`) {
      window.location.hash = next;
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCycleTheme = () => {
    setTheme((prev) => (prev === 'auto' ? 'dark' : prev === 'dark' ? 'light' : 'auto'));
  };

  const handleScheduleAlert = (alertId: string, technician: string) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === alertId ? { ...a, status: 'Scheduled', assignedTech: technician } : a,
      ),
    );
  };

  const handleResolveAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: 'Resolved' } : a)),
    );
  };

  return (
    <div className="app-shell">
      <HeaderNav
        currentRoute={route}
        onNavigate={handleNavigate}
        theme={theme}
        onCycleTheme={handleCycleTheme}
      />

      <main id="main-content" className="main-content container" tabIndex={-1}>
        {route === '/' && <LandingPage onNavigate={handleNavigate} />}
        {route === '/dashboard' && (
          <DashboardPage
            onNavigate={handleNavigate}
            alerts={alerts}
            onScheduleAlert={handleScheduleAlert}
          />
        )}
        {route === '/defect-detection' && <DefectDetectionPage />}
        {route === '/predictive-maintenance' && (
          <PredictiveMaintenancePage
            alerts={alerts}
            onScheduleAlert={handleScheduleAlert}
            onResolveAlert={handleResolveAlert}
          />
        )}
        {route === '/analytics' && <AnalyticsPage />}
        {route === '/impact' && <ImpactPage />}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>Bug Busters</strong> — Aethermind 2026 Preliminary Submission (Industry &amp; Enterprise Automation · SDG 9.4)
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <span>Jahangirnagar University · Dept. of CSE</span>
            <span>MIT License · Static Frontend Prototype (Demo Data)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
