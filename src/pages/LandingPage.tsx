import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  VERIFIED_INDUSTRY_FACTS,
  type AppRoute,
} from '../data/demoData';

interface LandingPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div>
      <section className="hero-panel" aria-labelledby="hero-heading">
        <div>
          <div className="page-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>Aethermind 2026 · Industry &amp; Enterprise Automation · SDG 9.4</span>
          </div>
          <h1 id="hero-heading" className="hero-title">
            Zero Blind Spots on the Loom. Zero Surprise Breakdowns on the Floor.
          </h1>
          <p className="hero-lead">
            <strong>Bug Busters</strong> is a unified industrial AI platform designed for Bangladesh&apos;s Ready-Made Garment (RMG) and textile mills—combining automated optical fabric defect detection with IoT predictive maintenance to eliminate cutting waste and unplanned machine stoppages.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('/dashboard')}
            >
              <span>Open Operations Dashboard</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('/defect-detection')}
            >
              <ScanSearch size={16} aria-hidden="true" />
              <span>Try Defect Inspection Demo</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('/impact')}
            >
              <span>SDG 9.4 &amp; Architecture</span>
            </button>
          </div>

          <div className="stat-strip" role="list" aria-label="Key textile sector indicators">
            {VERIFIED_INDUSTRY_FACTS.map((item) => (
              <div key={item.metric} className="stat-tile" role="listitem">
                <strong>{item.metric}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="card card-elevated" aria-label="Live prototype capability summary">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBlockEnd: '1rem' }}>
            <span className="badge badge-brand">Round 1 Static UI Prototype</span>
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              v0.1-r1 · Demo Mode
            </span>
          </div>

          <div style={{ display: 'grid', gap: '0.85rem' }}>
            <div className="card" style={{ padding: '0.95rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBlockEnd: '0.35rem' }}>
                <ScanSearch size={18} style={{ color: 'var(--brand)' }} aria-hidden="true" />
                <h2 style={{ fontSize: '1rem', margin: 0 }}>1. VisionGuard Fabric Inspection</h2>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                Automated bounding-box localization for holes, oil stains, broken picks, slubs, and shade streaks with ASTM D5430 4-Point roll grading.
              </p>
            </div>

            <div className="card" style={{ padding: '0.95rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBlockEnd: '0.35rem' }}>
                <Activity size={18} style={{ color: 'var(--emerald)' }} aria-hidden="true" />
                <h2 style={{ fontSize: '1rem', margin: 0 }}>2. PulseSense Predictive Maintenance</h2>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                Continuous monitoring of spindle vibration (ISO 10816), bearing temperature, and motor current to flag Remaining Useful Life (RUL) before catastrophic failures.
              </p>
            </div>

            <div className="card" style={{ padding: '0.95rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBlockEnd: '0.35rem' }}>
                <ShieldCheck size={18} style={{ color: 'var(--amber)' }} aria-hidden="true" />
                <h2 style={{ fontSize: '1rem', margin: 0 }}>Closed-Loop Root-Cause Linking</h2>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                When VisionGuard spots recurring drop-stitches on Line A, PulseSense correlates it directly to Circular Knitter CK-04 bearing wear.
              </p>
            </div>
          </div>
        </aside>
      </section>

      <section aria-labelledby="pillars-heading" style={{ marginBlockEnd: '1.75rem' }}>
        <div className="page-header" style={{ marginBlockEnd: '1rem' }}>
          <div>
            <h2 id="pillars-heading" style={{ fontSize: '1.45rem', marginBlockEnd: '0.25rem' }}>
              Designed for Bangladesh&apos;s Export RMG &amp; Textile Floors
            </h2>
            <p className="page-lead">
              Built by Team Bug Busters (Jahangirnagar University CSE) to bridge the cost gap between $50k–$150k+ turnkey European inspection machines and local mills.
            </p>
          </div>
        </div>

        <div className="grid-cards">
          <article className="card subgrid-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Cpu size={20} style={{ color: 'var(--brand)' }} aria-hidden="true" />
              <h3 style={{ fontSize: '1.08rem', margin: 0 }}>Retrofit Edge Compatibility</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
              Planned architecture retrofits onto existing manual inspection tables and circular/air-jet looms using industrial cameras and ESP32/MQTT vibration &amp; temperature nodes—avoiding $100k+ machine replacement.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8125rem', color: 'var(--emerald)', fontWeight: 600 }}>
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>Planned Round 3 Build (Dec 11–20)</span>
            </div>
          </article>

          <article className="card subgrid-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Layers size={20} style={{ color: 'var(--emerald)' }} aria-hidden="true" />
              <h3 style={{ fontSize: '1.08rem', margin: 0 }}>ASTM D5430 4-Point Standard</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
              Maps every detected defect by length and severity directly into internationally accepted 4-Point penalty scores (Grade A Pass, Grade B Review, Grade C Hold) ready for buyer compliance audits.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8125rem', color: 'var(--brand)', fontWeight: 600 }}>
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>Interactive Demo Live Now</span>
            </div>
          </article>

          <article className="card subgrid-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Activity size={20} style={{ color: 'var(--amber)' }} aria-hidden="true" />
              <h3 style={{ fontSize: '1.08rem', margin: 0 }}>B2B SaaS Unit Economics</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
              Accessible factory-tier subscriptions starting at 25,000 BDT/month per line rather than heavy upfront CapEx, aligning costs directly with fabric saved and unplanned downtime prevented.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8125rem', color: 'var(--brand)', fontWeight: 600 }}>
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>Full Pitch Deck Included</span>
            </div>
          </article>
        </div>
      </section>

      <section className="card card-elevated" aria-labelledby="transparency-heading">
        <h2 id="transparency-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.5rem' }}>
          Round 1 Scope Transparency (Rulebook Section 5.3 Compliance)
        </h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBlockEnd: '0.75rem' }}>
          In strict compliance with Aethermind 2026 guidelines, this repository and deployed prototype contain <strong>only static frontend UI views, interactive simulated demo datasets, and architecture documentation</strong> prior to December 11, 2026 at 12:00 PM.
        </p>
        <div className="toolbar">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('/defect-detection')}>
            Inspect Demo Fabric Rolls
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('/predictive-maintenance')}>
            Explore Machine Telemetry
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('/analytics')}>
            View Reports &amp; Export CSV
          </button>
        </div>
      </section>
    </div>
  );
}
