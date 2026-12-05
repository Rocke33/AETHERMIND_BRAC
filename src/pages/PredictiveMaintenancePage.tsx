import { useState } from 'react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Cpu,
  Flame,
  Gauge,
  Wrench,
} from 'lucide-react';
import { ModalDialog } from '../components/ModalDialog';
import { SensorTrendChart } from '../components/SensorTrendChart';
import {
  MACHINE_FLEET,
  type MachineTelemetry,
  type MaintenanceAlertItem,
} from '../data/demoData';

interface PredictiveMaintenancePageProps {
  alerts: MaintenanceAlertItem[];
  onScheduleAlert: (alertId: string, technician: string) => void;
  onResolveAlert: (alertId: string) => void;
}

export function PredictiveMaintenancePage({
  alerts,
  onScheduleAlert,
  onResolveAlert,
}: PredictiveMaintenancePageProps) {
  const [selectedMachine, setSelectedMachine] = useState<MachineTelemetry>(MACHINE_FLEET[0]);
  const [statusFilter, setStatusFilter] = useState<'All' | MaintenanceAlertItem['status']>('All');
  const [workOrderTarget, setWorkOrderTarget] = useState<MaintenanceAlertItem | null>(null);
  const [techName, setTechName] = useState('Engr. Tariqul Islam');

  const filteredAlerts =
    statusFilter === 'All' ? alerts : alerts.filter((a) => a.status === statusFilter);

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">
            <Activity size={14} aria-hidden="true" />
            <span>PulseSense PdM · Condition Monitoring UI (Demo Data)</span>
          </div>
          <h1 className="page-title">Predictive Maintenance &amp; Sensor Telemetry</h1>
          <p className="page-lead">
            Monitor simulated vibration RMS, bearing temperature, motor load current, and Remaining Useful Life (RUL) across spinning, knitting, weaving, and dyeing lines.
          </p>
        </div>
      </div>

      {/* Machine Fleet Cards */}
      <section aria-labelledby="machine-grid-heading" style={{ marginBlockEnd: '1.5rem' }}>
        <h2 id="machine-grid-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.85rem' }}>
          Select Machine to Inspect 24-Hour Sensor Telemetry
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '0.9rem',
          }}
        >
          {MACHINE_FLEET.map((machine) => {
            const isSelected = machine.id === selectedMachine.id;
            return (
              <button
                key={machine.id}
                type="button"
                className="card"
                aria-pressed={isSelected}
                onClick={() => setSelectedMachine(machine)}
                style={{
                  textAlign: 'start',
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--brand)' : 'var(--border-subtle)',
                  background: isSelected
                    ? 'color-mix(in srgb, var(--brand-soft) 35%, var(--bg-surface))'
                    : 'var(--bg-surface)',
                  display: 'grid',
                  gap: '0.55rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <strong className="mono" style={{ fontSize: '0.95rem' }}>
                    {machine.code}
                  </strong>
                  <span
                    className={`badge ${
                      machine.status === 'Critical'
                        ? 'badge-crit'
                        : machine.status === 'Warning'
                          ? 'badge-warn'
                          : 'badge-ok'
                    }`}
                  >
                    {machine.status}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{machine.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{machine.floor}</div>
                <div className="meter-track" aria-hidden="true">
                  <div
                    className="meter-fill"
                    style={{
                      inlineSize: `${machine.healthScore}%`,
                      background:
                        machine.status === 'Critical'
                          ? 'var(--danger)'
                          : machine.status === 'Warning'
                            ? 'var(--amber)'
                            : 'var(--emerald)',
                    }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <span className="mono">Health: {machine.healthScore}%</span>
                  <span className="mono">RUL: {machine.rulHours}h</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Machine Deep Telemetry */}
      <div className="grid-2 grid-2-wide" style={{ marginBlockEnd: '1.5rem' }}>
        <section className="card" aria-labelledby="telemetry-chart-heading">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBlockEnd: '0.85rem', flexWrap: 'wrap' }}>
            <div>
              <h2 id="telemetry-chart-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.15rem' }}>
                {selectedMachine.code} · {selectedMachine.name}
              </h2>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: 0 }}>
                {selectedMachine.floor} · 24h Simulated Sensor Trend
              </p>
            </div>
            <span className="badge badge-neutral mono">Demo RUL: {selectedMachine.rulHours} hrs</span>
          </div>

          <SensorTrendChart machine={selectedMachine} />
        </section>

        <aside className="card" aria-labelledby="sensor-indicators-heading" style={{ display: 'grid', gap: '0.85rem', alignContent: 'start' }}>
          <h2 id="sensor-indicators-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
            Condition Indicators &amp; Fault Diagnosis
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
            <div className="stat-tile">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                <Gauge size={14} aria-hidden="true" />
                <span>Vibration</span>
              </div>
              <strong className="mono" style={{ fontSize: '1.1rem' }}>
                {selectedMachine.vibrationRms} mm/s
              </strong>
              <span>Limit: {selectedMachine.vibrationLimit}</span>
            </div>

            <div className="stat-tile">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                <Flame size={14} aria-hidden="true" />
                <span>Bearing</span>
              </div>
              <strong className="mono" style={{ fontSize: '1.1rem' }}>
                {selectedMachine.bearingTempC}°C
              </strong>
              <span>Limit: {selectedMachine.tempLimitC}°C</span>
            </div>

            <div className="stat-tile">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                <Cpu size={14} aria-hidden="true" />
                <span>Motor</span>
              </div>
              <strong className="mono" style={{ fontSize: '1.1rem' }}>
                {selectedMachine.motorCurrentA} A
              </strong>
              <span>3-Phase RMS</span>
            </div>
          </div>

          <div className="card card-elevated" style={{ padding: '0.95rem', display: 'grid', gap: '0.45rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.9rem' }}>
              <AlertCircle size={16} style={{ color: 'var(--amber)' }} aria-hidden="true" />
              <span>Demo Diagnostic Summary</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {selectedMachine.lastPrediction}
            </p>
          </div>

          <div className="card card-elevated" style={{ padding: '0.95rem', display: 'grid', gap: '0.45rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.9rem' }}>
              <Wrench size={16} style={{ color: 'var(--emerald)' }} aria-hidden="true" />
              <span>Recommended Engineering Action</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {selectedMachine.recommendedAction}
            </p>
          </div>
        </aside>
      </div>

      {/* Predictive Maintenance History & Work Order Table */}
      <section className="card" aria-labelledby="pdm-history-heading">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBlockEnd: '1rem' }}>
          <h2 id="pdm-history-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
            Predictive Maintenance Alerts &amp; Work Order Log
          </h2>

          <div className="segmented" role="group" aria-label="Filter maintenance alerts by status">
            {(['All', 'Open', 'Scheduled', 'Resolved'] as const).map((status) => (
              <button
                key={status}
                type="button"
                aria-pressed={statusFilter === status}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrapper" tabIndex={0} role="region" aria-labelledby="pdm-table-caption">
          <table className="data-table">
            <caption id="pdm-table-caption">
              Predictive maintenance work orders and early warning timestamps (Demo State)
            </caption>
            <thead>
              <tr>
                <th scope="col">Work Order</th>
                <th scope="col">Machine</th>
                <th scope="col">Severity</th>
                <th scope="col">Anomaly Signal</th>
                <th scope="col">Est. RUL</th>
                <th scope="col">Status</th>
                <th scope="col">Technician</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredAlerts.map((alert) => (
                <tr key={alert.id}>
                  <th scope="row" className="mono">{alert.id}</th>
                  <td data-label="Machine">
                    <strong className="mono">{alert.machineCode}</strong> · {alert.machineName}
                  </td>
                  <td data-label="Severity">
                    <span className={`badge ${alert.severity === 'Critical' ? 'badge-crit' : 'badge-warn'}`}>
                      {alert.severity}
                    </span>
                  </td>
                  <td data-label="Anomaly Signal">{alert.anomalyType}</td>
                  <td data-label="Est. RUL" className="mono">{alert.rulEstimate}</td>
                  <td data-label="Status">
                    <span className={`badge ${alert.status === 'Resolved' ? 'badge-ok' : alert.status === 'Scheduled' ? 'badge-brand' : 'badge-neutral'}`}>
                      {alert.status}
                    </span>
                  </td>
                  <td data-label="Technician">{alert.assignedTech}</td>
                  <td data-label="Action">
                    {alert.status === 'Open' ? (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setWorkOrderTarget(alert)}
                      >
                        Schedule
                      </button>
                    ) : alert.status === 'Scheduled' ? (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onResolveAlert(alert.id)}
                      >
                        Mark Resolved
                      </button>
                    ) : (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--emerald)', fontSize: '0.8rem', fontWeight: 600 }}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        Closed
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ModalDialog
        open={workOrderTarget !== null}
        onClose={() => setWorkOrderTarget(null)}
        title={workOrderTarget ? `Dispatch Work Order · ${workOrderTarget.id}` : 'Dispatch Work Order'}
        footer={
          workOrderTarget ? (
            <>
              <button type="button" className="btn btn-secondary" onClick={() => setWorkOrderTarget(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onScheduleAlert(workOrderTarget.id, techName.trim() || 'Floor Maintenance Crew');
                  setWorkOrderTarget(null);
                }}
              >
                Assign &amp; Schedule
              </button>
            </>
          ) : null
        }
      >
        {workOrderTarget ? (
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            <p style={{ margin: 0 }}>
              <strong>Target Asset:</strong> {workOrderTarget.machineCode} — {workOrderTarget.machineName}
            </p>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              <strong>Signal:</strong> {workOrderTarget.anomalyType}
            </p>
            <div className="field-group">
              <label htmlFor="pdm-tech-input" className="field-label">
                Assigned Maintenance Engineer
              </label>
              <input
                id="pdm-tech-input"
                type="text"
                className="input-control"
                value={techName}
                onChange={(e) => setTechName(e.target.value)}
              />
            </div>
          </div>
        ) : null}
      </ModalDialog>
    </div>
  );
}
