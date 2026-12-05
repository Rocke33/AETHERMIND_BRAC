import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Gauge,
  Layers,
  Recycle,
  ScanSearch,
} from 'lucide-react';
import { ModalDialog } from '../components/ModalDialog';
import {
  MACHINE_FLEET,
  SHIFT_TELEMETRY,
  type AppRoute,
  type FloorKey,
  type MaintenanceAlertItem,
  type ShiftKey,
} from '../data/demoData';

interface DashboardPageProps {
  onNavigate: (route: AppRoute) => void;
  alerts: MaintenanceAlertItem[];
  onScheduleAlert: (alertId: string, technician: string) => void;
}

export function DashboardPage({ onNavigate, alerts, onScheduleAlert }: DashboardPageProps) {
  const [shift, setShift] = useState<ShiftKey>('shift-a');
  const [floor, setFloor] = useState<FloorKey>('all');
  const [selectedAlert, setSelectedAlert] = useState<MaintenanceAlertItem | null>(null);
  const [techInput, setTechInput] = useState('Engr. Mahmudul Hasan');

  const kpi = SHIFT_TELEMETRY[shift][floor];
  const openCount = alerts.filter((a) => a.status === 'Open').length;

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">
            <Layers size={14} aria-hidden="true" />
            <span>Factory Command Center · Simulated Telemetry (Demo Data)</span>
          </div>
          <h1 className="page-title">Plant Operations &amp; Quality Overview</h1>
          <p className="page-lead">
            Unified view across optical fabric inspection lines and machine condition monitoring for Savar Composite Textile Unit (Demo Environment).
          </p>
        </div>

        <div className="toolbar" role="group" aria-label="Dashboard filters">
          <div className="segmented" role="group" aria-label="Select production shift">
            {(
              [
                ['shift-a', 'Shift A'],
                ['shift-b', 'Shift B'],
                ['day-total', '24h Rollup'],
              ] as [ShiftKey, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={shift === key}
                onClick={() => setShift(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <label htmlFor="floor-select" className="visually-hidden">
            Filter by production floor
          </label>
          <select
            id="floor-select"
            className="input-control"
            value={floor}
            onChange={(e) => setFloor(e.target.value as FloorKey)}
          >
            <option value="all">All Production Units</option>
            <option value="knitting">Floor 1 · Circular Knitting</option>
            <option value="weaving">Floor 2 · Air-Jet Weaving</option>
            <option value="dyeing">Floor 3 · Dyeing &amp; Finishing</option>
          </select>
        </div>
      </div>

      {/* KPI Row */}
      <section aria-label="Key production metrics" className="grid-kpi">
        <article className="card kpi-card">
          <div className="kpi-top">
            <span>Total Inspected Fabric</span>
            <ScanSearch size={17} style={{ color: 'var(--brand)' }} aria-hidden="true" />
          </div>
          <div className="kpi-value">{kpi.inspectedMeters.toLocaleString()} m</div>
          <div className="kpi-meta">
            Grade-A First Pass Yield: <strong style={{ color: 'var(--emerald)' }}>{kpi.gradeAPercent}%</strong>
          </div>
        </article>

        <article className="card kpi-card">
          <div className="kpi-top">
            <span>Defects Flagged (Demo)</span>
            <AlertTriangle size={17} style={{ color: 'var(--amber)' }} aria-hidden="true" />
          </div>
          <div className="kpi-value">{kpi.defectsFlagged}</div>
          <div className="kpi-meta">
            Est. fabric saved from cutting waste: <strong>{kpi.estimatedWasteSavedKg} kg</strong>
          </div>
        </article>

        <article className="card kpi-card">
          <div className="kpi-top">
            <span>Fleet Health Index</span>
            <Gauge size={17} style={{ color: 'var(--emerald)' }} aria-hidden="true" />
          </div>
          <div className="kpi-value">{kpi.fleetHealthScore}%</div>
          <div className="meter-track" aria-hidden="true">
            <div
              className="meter-fill"
              style={{
                inlineSize: `${kpi.fleetHealthScore}%`,
                background: kpi.fleetHealthScore >= 90 ? 'var(--emerald)' : 'var(--amber)',
              }}
            />
          </div>
        </article>

        <article className="card kpi-card">
          <div className="kpi-top">
            <span>Open Maintenance Alerts</span>
            <Activity size={17} style={{ color: openCount > 0 ? 'var(--danger)' : 'var(--emerald)' }} aria-hidden="true" />
          </div>
          <div className="kpi-value">{openCount} Open</div>
          <div className="kpi-meta">
            Est. unplanned stoppage avoided: <strong>{kpi.avoidedDowntimeHours} hrs</strong>
          </div>
        </article>
      </section>

      <div className="grid-2 grid-2-wide" style={{ marginBlockEnd: '1.5rem' }}>
        {/* Live Line & Machine Status Matrix */}
        <section className="card" aria-labelledby="fleet-matrix-heading">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBlockEnd: '1rem', flexWrap: 'wrap' }}>
            <div>
              <h2 id="fleet-matrix-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.15rem' }}>
                Machine Health &amp; Sensor Matrix
              </h2>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: 0 }}>
                Simulated sensor telemetry linked to ISO 10816 vibration limits
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('/predictive-maintenance')}
            >
              Inspect Sensors
            </button>
          </div>

          <div
            className="table-wrapper"
            tabIndex={0}
            role="region"
            aria-labelledby="fleet-table-caption"
          >
            <table className="data-table">
              <caption id="fleet-table-caption">
                Monitored factory machine fleet status (Demo Telemetry)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Machine</th>
                  <th scope="col">Floor</th>
                  <th scope="col">Status</th>
                  <th scope="col">Health</th>
                  <th scope="col">Vibration</th>
                  <th scope="col">Est. RUL</th>
                </tr>
              </thead>
              <tbody>
                {MACHINE_FLEET.map((m) => (
                  <tr key={m.id}>
                    <th scope="row">
                      <span className="mono">{m.code}</span> · {m.name}
                    </th>
                    <td data-label="Floor">{m.floor}</td>
                    <td data-label="Status">
                      <span
                        className={`badge ${
                          m.status === 'Critical'
                            ? 'badge-crit'
                            : m.status === 'Warning'
                              ? 'badge-warn'
                              : 'badge-ok'
                        }`}
                      >
                        {m.status}
                      </span>
                    </td>
                    <td data-label="Health" className="mono">
                      {m.healthScore}%
                    </td>
                    <td data-label="Vibration" className="mono">
                      {m.vibrationRms} mm/s
                    </td>
                    <td data-label="Est. RUL" className="mono">
                      {m.rulHours}h
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Active Predictive Alerts & Triage */}
        <section className="card" aria-labelledby="alerts-feed-heading">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBlockEnd: '1rem', flexWrap: 'wrap' }}>
            <div>
              <h2 id="alerts-feed-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.15rem' }}>
                Maintenance Alert Queue
              </h2>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: 0 }}>
                Click an alert to assign a floor engineer (stateful UI demo)
              </p>
            </div>
            <span className="badge badge-neutral">{alerts.length} Total</span>
          </div>

          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
            {alerts.map((alert) => (
              <li
                key={alert.id}
                className="card card-elevated"
                style={{ padding: '0.9rem', display: 'grid', gap: '0.45rem' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <strong className="mono" style={{ fontSize: '0.85rem' }}>
                    {alert.id} · {alert.machineCode}
                  </strong>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <span className={`badge ${alert.severity === 'Critical' ? 'badge-crit' : 'badge-warn'}`}>
                      {alert.severity}
                    </span>
                    <span className={`badge ${alert.status === 'Resolved' ? 'badge-ok' : alert.status === 'Scheduled' ? 'badge-brand' : 'badge-neutral'}`}>
                      {alert.status}
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {alert.anomalyType}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                  <span>RUL: {alert.rulEstimate} · Tech: {alert.assignedTech}</span>
                  {alert.status === 'Open' ? (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setSelectedAlert(alert)}
                    >
                      Schedule Repair
                    </button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* SDG 9.4 Production Quality Banner */}
      <section className="card card-elevated" aria-labelledby="sdg-banner-heading">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', maxInlineSize: '68ch' }}>
            <Recycle size={26} style={{ color: 'var(--emerald)', flexShrink: 0, marginBlockStart: '0.15rem' }} aria-hidden="true" />
            <div>
              <h2 id="sdg-banner-heading" style={{ fontSize: '1.08rem', marginBlockEnd: '0.25rem' }}>
                SDG 9.4 Resource Efficiency Snapshot (Simulated Daily Impact)
              </h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
                Early roll defect tagging prevents defective fabric from entering high-waste cutting tables, while proactive CK-04 bearing alerts protect knitting needle integrity and reduce rejected garment batches.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('/defect-detection')}
          >
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>Inspect Flagged Roll CK-04</span>
          </button>
        </div>
      </section>

      <ModalDialog
        open={selectedAlert !== null}
        onClose={() => setSelectedAlert(null)}
        title={selectedAlert ? `Schedule Work Order · ${selectedAlert.id}` : 'Schedule Work Order'}
        footer={
          selectedAlert ? (
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSelectedAlert(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onScheduleAlert(selectedAlert.id, techInput.trim() || 'Shift Maintenance Team');
                  setSelectedAlert(null);
                }}
              >
                Confirm Maintenance Schedule
              </button>
            </>
          ) : null
        }
      >
        {selectedAlert ? (
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              <strong>Machine:</strong> {selectedAlert.machineCode} — {selectedAlert.machineName}
            </p>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              <strong>Detected Anomaly:</strong> {selectedAlert.anomalyType}
            </p>
            <div className="field-group">
              <label htmlFor="assign-tech-input" className="field-label">
                Assign Floor Maintenance Engineer
              </label>
              <input
                id="assign-tech-input"
                type="text"
                className="input-control"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
              />
            </div>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Note: This action updates local frontend demonstration state only. Persistent CMMS work-order dispatch connects during Round 3.
            </p>
          </div>
        ) : null}
      </ModalDialog>
    </div>
  );
}
