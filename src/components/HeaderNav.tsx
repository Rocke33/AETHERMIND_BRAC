import { useRef } from 'react';
import {
  Activity,
  BarChart3,
  Cpu,
  Info,
  LayoutDashboard,
  Menu,
  Moon,
  ScanSearch,
  Sun,
  Monitor,
} from 'lucide-react';
import type { AppRoute } from '../data/demoData';

export type ThemePreference = 'auto' | 'light' | 'dark';

interface HeaderNavProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  theme: ThemePreference;
  onCycleTheme: () => void;
}

const NAV_ITEMS: { route: AppRoute; label: string; icon: typeof LayoutDashboard }[] = [
  { route: '/', label: 'Overview', icon: Cpu },
  { route: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { route: '/defect-detection', label: 'Defect Vision', icon: ScanSearch },
  { route: '/predictive-maintenance', label: 'Predictive PdM', icon: Activity },
  { route: '/analytics', label: 'Analytics', icon: BarChart3 },
  { route: '/impact', label: 'SDG 9.4 & Plan', icon: Info },
];

export function HeaderNav({ currentRoute, onNavigate, theme, onCycleTheme }: HeaderNavProps) {
  const menuRef = useRef<HTMLUListElement>(null);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
    const menuEl = menuRef.current as (HTMLUListElement & { hidePopover?: () => void }) | null;
    if (menuEl && menuEl.matches(':popover-open')) {
      menuEl.hidePopover?.();
    }
  };

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor;
  const themeLabel = theme === 'dark' ? 'Dark' : theme === 'light' ? 'Light' : 'Auto';

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="prototype-banner" role="note" aria-label="Round 1 prototype compliance notice">
        <div className="container prototype-banner-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span className="prototype-tag">AETHERMIND 2026 · ROUND 1 STATIC PROTOTYPE</span>
            <span>
              Interactive UI demonstration using simulated factory demo data. Backend, DB &amp; AI models launch in Round 3 (Dec 11–20).
            </span>
          </div>
          <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
            UN SDG Target 9.4 · Industry Automation
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#/"
            className="brand-link"
            onClick={(e) => handleLinkClick(e, '/')}
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <rect width="64" height="64" rx="14" fill="#0B1324" />
              <path d="M16 20H48M16 32H48M16 44H48" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M22 14V50M34 14V50M46 14V50" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="24" y="22" width="20" height="20" rx="3" stroke="#10B981" strokeWidth="3" />
              <circle cx="34" cy="32" r="4" fill="#F59E0B" />
              <path d="M14 14L20 14L20 20M50 14L44 14L44 20M14 50L20 50L20 44M50 50L44 50L44 44" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>
              Bug Busters
              <span className="brand-sub">RMG VISION &amp; PdM SUITE</span>
            </span>
          </a>

          <div className="header-controls">
            <nav className="site-nav" aria-label="Primary">
              <button
                type="button"
                className="menu-button"
                popoverTarget="site-menu"
                popoverTargetAction="toggle"
                aria-controls="site-menu"
              >
                <Menu size={16} aria-hidden="true" />
                <span>Menu</span>
              </button>

              <ul ref={menuRef} id="site-menu" className="site-menu" popover="auto">
                {NAV_ITEMS.map(({ route, label, icon: Icon }) => {
                  const isCurrent = currentRoute === route;
                  return (
                    <li key={route}>
                      <a
                        href={`#${route}`}
                        className="nav-link"
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={(e) => handleLinkClick(e, route)}
                      >
                        <Icon size={15} aria-hidden="true" />
                        <span>{label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <button
              type="button"
              className="theme-btn"
              onClick={onCycleTheme}
              aria-label={`Color theme: ${themeLabel}. Click to cycle theme`}
            >
              <ThemeIcon size={15} aria-hidden="true" />
              <span>{themeLabel}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
