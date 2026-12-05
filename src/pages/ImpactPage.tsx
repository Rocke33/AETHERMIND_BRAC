import {
  CheckCircle2,
  Cpu,
  Globe2,
  Layers,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { TEAM_MEMBERS, VERIFIED_INDUSTRY_FACTS } from '../data/demoData';

export function ImpactPage() {
  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <div className="page-header" style={{ marginBlockEnd: 0 }}>
        <div>
          <div className="page-eyebrow">
            <Globe2 size={14} aria-hidden="true" />
            <span>UN Sustainable Development Goal 9.4 · Technical Blueprint</span>
          </div>
          <h1 className="page-title">SDG 9.4 Alignment, Architecture &amp; Team Bug Busters</h1>
          <p className="page-lead">
            Addressing structural inefficiencies in Bangladesh&apos;s $38.7B–$39.35B apparel &amp; textile sector through accessible retrofit vision AI and predictive maintenance.
          </p>
        </div>
      </div>

      {/* Problem vs Solution + SDG Target 9.4 */}
      <div className="grid-2">
        <section className="card" aria-labelledby="sdg-exact-heading">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBlockEnd: '0.65rem' }}>
            <Globe2 size={20} style={{ color: 'var(--emerald)' }} aria-hidden="true" />
            <h2 id="sdg-exact-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
              UN SDG Target 9.4 &amp; Indicator 9.4.1
            </h2>
          </div>
          <blockquote
            style={{
              margin: '0 0 0.85rem 0',
              padding: '0.85rem 1rem',
              borderInlineStart: '3px solid var(--emerald)',
              background: 'var(--bg-elevated)',
              borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
            }}
          >
            &ldquo;By 2030, upgrade infrastructure and retrofit industries to make them sustainable, with increased resource-use efficiency and greater adoption of clean and environmentally sound technologies and industrial processes...&rdquo;
          </blockquote>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            <strong>Official UN Indicator 9.4.1:</strong> CO₂ emission per unit of value added. Every meter of defective fabric caught <em>before</em> dyeing, cutting, and re-manufacturing avoids wasted cotton/yarn energy, chemical dye water, and steam power—directly lowering emissions per garment exported.
          </p>
        </section>

        <section className="card" aria-labelledby="sources-heading">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBlockEnd: '0.65rem' }}>
            <ShieldAlert size={20} style={{ color: 'var(--brand)' }} aria-hidden="true" />
            <h2 id="sources-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
              Verified Bangladesh Industry Context
            </h2>
          </div>
          <ul style={{ margin: 0, paddingInlineStart: '1.15rem', display: 'grid', gap: '0.55rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            {VERIFIED_INDUSTRY_FACTS.map((f) => (
              <li key={f.metric}>
                <strong>{f.metric}:</strong> {f.label}{' '}
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>({f.source})</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Measurable Impact Indicators Table */}
      <section className="card" aria-labelledby="indicators-heading">
        <h2 id="indicators-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.85rem' }}>
          Measurable SDG 9.4 Impact KPI Framework
        </h2>
        <div className="table-wrapper" tabIndex={0} role="region" aria-labelledby="indicators-caption">
          <table className="data-table">
            <caption id="indicators-caption">
              Target operational and environmental impact indicators mapped to SDG 9.4
            </caption>
            <thead>
              <tr>
                <th scope="col">Impact Indicator</th>
                <th scope="col">Industry Baseline</th>
                <th scope="col">Bug Busters Target</th>
                <th scope="col">Measurement Formula</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Defect Detection Recall</th>
                <td data-label="Industry Baseline">60%–75% (Manual human eye)</td>
                <td data-label="Bug Busters Target">&ge; 95% target (Automated CV)</td>
                <td data-label="Measurement Formula">TP / (TP + FN) on ASTM defect benchmarks</td>
              </tr>
              <tr>
                <th scope="row">Pre-Consumer Fabric Waste</th>
                <td data-label="Industry Baseline">~3%–6% cutting/defect scrap</td>
                <td data-label="Bug Busters Target">25%–40% scrap reduction target</td>
                <td data-label="Measurement Formula">kg jhoot waste / total fabric kg processed</td>
              </tr>
              <tr>
                <th scope="row">Unplanned Machine Downtime</th>
                <td data-label="Industry Baseline">3%–5% annual turnover loss</td>
                <td data-label="Bug Busters Target">20%–50% stoppage reduction target</td>
                <td data-label="Measurement Formula">Unplanned breakdown hrs / scheduled runtime hrs</td>
              </tr>
              <tr>
                <th scope="row">Carbon Intensity (SDG 9.4.1)</th>
                <td data-label="Industry Baseline">Re-dye &amp; re-cut energy waste</td>
                <td data-label="Bug Busters Target">Lower kWh &amp; CO₂e per compliant roll</td>
                <td data-label="Measurement Formula">Total kWh + steam CO₂e / Grade-A meters shipped</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Round 1 vs Round 3 Architecture Roadmap */}
      <section className="card" aria-labelledby="arch-heading">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBlockEnd: '0.85rem' }}>
          <Layers size={20} style={{ color: 'var(--brand)' }} aria-hidden="true" />
          <h2 id="arch-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
            Rulebook-Compliant Architecture: Round 1 (Now) vs. Round 3 (Dec 11–20)
          </h2>
        </div>

        <div className="grid-2">
          <div className="card card-elevated">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBlockEnd: '0.6rem' }}>
              <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Round 1 · Static Frontend Prototype</h3>
              <span className="badge badge-ok">Demonstrated Now</span>
            </div>
            <ul style={{ margin: 0, paddingInlineStart: '1.15rem', display: 'grid', gap: '0.45rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <li>React 19 + TypeScript + Vite SPA hosted statically on Cloudflare Pages.</li>
              <li>Interactive Canvas optical defect visualizer with ASTM D5430 4-point logic.</li>
              <li>Stateful machine fleet telemetry explorer &amp; work-order triage dialogs.</li>
              <li>Client-side CSV export &amp; print-ready PDF quality certificate.</li>
              <li><strong>Zero backend, zero DB schemas, zero pre-written ML code</strong> prior to Dec 11.</li>
            </ul>
          </div>

          <div className="card card-elevated">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBlockEnd: '0.6rem' }}>
              <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Round 3 · 10-Day Full Build (Dec 11–20)</h3>
              <span className="badge badge-brand">Planned Build</span>
            </div>
            <ul style={{ margin: 0, paddingInlineStart: '1.15rem', display: 'grid', gap: '0.45rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <li><strong>Backend API:</strong> FastAPI (Python) REST &amp; WebSocket telemetry gateway.</li>
              <li><strong>Computer Vision:</strong> Fine-tuned YOLOv8 / ONNX Runtime + OpenCV tiling pipeline trained on TILDA / MVTec textile defect classes.</li>
              <li><strong>Predictive Maintenance:</strong> Isolation Forest + rolling FFT vibration &amp; thermal drift scorer ingested via MQTT / simulated ESP32 nodes.</li>
              <li><strong>Database:</strong> PostgreSQL + TimescaleDB for roll inspections, machine time-series, and work orders.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="card" aria-labelledby="team-heading">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBlockEnd: '0.85rem' }}>
          <Users size={20} style={{ color: 'var(--brand)' }} aria-hidden="true" />
          <h2 id="team-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
            Team Bug Busters · Jahangirnagar University (Dept. of CSE)
          </h2>
        </div>

        <div className="grid-cards">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.id} className="card card-elevated subgrid-card" style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <h3 style={{ fontSize: '1rem', margin: 0 }}>{member.name}</h3>
                <span className="badge badge-brand mono">#{member.id}</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'grid', gap: '0.3rem' }}>
                <div><strong>{member.role}</strong></div>
                <div>{member.university} · {member.department}</div>
                <div style={{ color: 'var(--text-muted)' }}>{member.focus}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: 'var(--emerald)', fontWeight: 600 }}>
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Verified Undergraduate STEM Member</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="card card-elevated" aria-label="AI and open-source compliance note">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBlockEnd: '0.35rem' }}>
          <Cpu size={18} style={{ color: 'var(--brand)' }} aria-hidden="true" />
          <strong style={{ fontSize: '0.95rem' }}>Open Source &amp; Anti-Wrapper Commitment (Rulebook Section 7)</strong>
        </div>
        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Released under the MIT License. All proposed Round 3 AI components use domain-specific optical CNN/YOLO pipelines, OpenCV defect measurement, and time-series sensor anomaly detection—never a generic LLM prompt wrapper.
        </p>
      </section>
    </div>
  );
}
