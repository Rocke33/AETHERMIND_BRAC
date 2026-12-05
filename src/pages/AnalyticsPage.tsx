import { useState } from 'react';
import { BarChart3, Download, FileText, Printer } from 'lucide-react';
import { ModalDialog } from '../components/ModalDialog';
import {
  DEFECT_DISTRIBUTION_DATA,
  INSPECTION_HISTORY,
  WEEKLY_OEE_TREND,
} from '../data/demoData';

export function AnalyticsPage() {
  const [gradeFilter, setGradeFilter] = useState<'All' | 'Pass (Grade A)' | 'Review (Grade B)' | 'Hold (Grade C)'>('All');
  const [previewOpen, setPreviewOpen] = useState(false);

  const filteredHistory =
    gradeFilter === 'All'
      ? INSPECTION_HISTORY
      : INSPECTION_HISTORY.filter((row) => row.grade === gradeFilter);

  const handleExportCsv = () => {
    const header = ['Roll ID', 'Timestamp', 'Unit / Machine', 'Fabric Spec', 'Meters', 'Defects', 'ASTM Score', 'Grade (Demo)'];
    const rows = filteredHistory.map((r) => [
      r.rollId,
      r.date,
      r.unit,
      r.fabric,
      String(r.meters),
      String(r.defects),
      String(r.astmScore),
      r.grade,
    ]);
    const csvContent = [header, ...rows]
      .map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bug-busters-demo-inspection-report.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">
            <BarChart3 size={14} aria-hidden="true" />
            <span>Quality Intelligence &amp; Audit Reporting (Demo Data)</span>
          </div>
          <h1 className="page-title">Analytics, Defect Pareto &amp; Export Reports</h1>
          <p className="page-lead">
            Analyze defect class frequencies, weekly plant OEE trends, and export simulated ASTM D5430 inspection summaries for buyer compliance documentation.
          </p>
        </div>

        <div className="toolbar no-print">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPreviewOpen(true)}>
            <FileText size={15} aria-hidden="true" />
            <span>Preview Certificate</span>
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()}>
            <Printer size={15} aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={handleExportCsv}>
            <Download size={15} aria-hidden="true" />
            <span>Download CSV</span>
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ marginBlockEnd: '1.5rem' }}>
        {/* Defect Distribution Pareto */}
        <section className="card" aria-labelledby="pareto-heading">
          <h2 id="pareto-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.25rem' }}>
            Defect Distribution by Class (24h Demo Cohort)
          </h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBlockEnd: '1rem' }}>
            Total 389 flagged defects across Knit &amp; Woven inspection frames
          </p>

          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {DEFECT_DISTRIBUTION_DATA.map((item) => (
              <div key={item.type} style={{ display: 'grid', gap: '0.3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', fontWeight: 600 }}>
                  <span>{item.type}</span>
                  <span className="mono">
                    {item.count} ({item.sharePct}%)
                  </span>
                </div>
                <div className="meter-track" role="presentation">
                  <div
                    className="meter-fill"
                    style={{
                      inlineSize: `${item.sharePct * 2.5}%`,
                      maxInlineSize: '100%',
                      background: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Weekly OEE & Defect Trend */}
        <section className="card" aria-labelledby="oee-trend-heading">
          <h2 id="oee-trend-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.25rem' }}>
            7-Day Simulated OEE vs. Defect Rate Trend
          </h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBlockEnd: '1rem' }}>
            Demonstrating expected operational trajectory when PdM alerts prevent micro-stoppages
          </p>

          <figure style={{ margin: 0 }}>
            <svg
              viewBox="0 0 560 210"
              role="img"
              aria-label="7-day simulated OEE percentage bar chart rising from 78.4% to 89.4%"
              style={{
                inlineSize: '100%',
                blockSize: 'auto',
                background: 'var(--bg-elevated)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {WEEKLY_OEE_TREND.map((d, i) => {
                const x = 44 + i * 72;
                const barH = (d.oeePct / 100) * 135;
                const y = 165 - barH;
                return (
                  <g key={d.day}>
                    <rect
                      x={x}
                      y={y}
                      width="36"
                      height={barH}
                      rx="6"
                      fill="var(--brand)"
                      opacity="0.88"
                    />
                    <text x={x + 18} y={y - 6} textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700">
                      {d.oeePct}%
                    </text>
                    <text x={x + 18} y={188} textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                      {d.day}
                    </text>
                  </g>
                );
              })}
            </svg>
            <figcaption style={{ marginBlockStart: '0.55rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              Simulated target trajectory: OEE improves from 78.4% to 89.4% as defect rate drops from 4.8% to 2.4%.
            </figcaption>
          </figure>
        </section>
      </div>

      {/* Inspection History Table */}
      <section className="card" aria-labelledby="history-heading">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBlockEnd: '1rem' }}>
          <h2 id="history-heading" style={{ fontSize: '1.15rem', margin: 0 }}>
            Roll Inspection Audit Log (Demo Dataset)
          </h2>

          <div className="segmented no-print" role="group" aria-label="Filter rolls by ASTM grade">
            {(['All', 'Pass (Grade A)', 'Review (Grade B)', 'Hold (Grade C)'] as const).map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={gradeFilter === g}
                onClick={() => setGradeFilter(g)}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrapper" tabIndex={0} role="region" aria-labelledby="history-caption">
          <table className="data-table">
            <caption id="history-caption">
              Completed roll inspection records with ASTM D5430 scores
            </caption>
            <thead>
              <tr>
                <th scope="col">Roll ID</th>
                <th scope="col">Timestamp</th>
                <th scope="col">Production Unit</th>
                <th scope="col">Fabric Spec</th>
                <th scope="col">Length</th>
                <th scope="col">Defects</th>
                <th scope="col">ASTM Score</th>
                <th scope="col">Grade</th>
              </tr>
            </thead>
            <tbody>
              {filteredHistory.map((row) => (
                <tr key={row.rollId}>
                  <th scope="row" className="mono">{row.rollId}</th>
                  <td data-label="Timestamp" className="mono">{row.date}</td>
                  <td data-label="Production Unit">{row.unit}</td>
                  <td data-label="Fabric Spec">{row.fabric}</td>
                  <td data-label="Length" className="mono">{row.meters} m</td>
                  <td data-label="Defects" className="mono">{row.defects}</td>
                  <td data-label="ASTM Score" className="mono">{row.astmScore}</td>
                  <td data-label="Grade">
                    <span
                      className={`badge ${
                        row.grade.startsWith('Pass')
                          ? 'badge-ok'
                          : row.grade.startsWith('Review')
                            ? 'badge-warn'
                            : 'badge-crit'
                      }`}
                    >
                      {row.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ModalDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="ASTM D5430 Quality Summary Certificate (Demo)"
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setPreviewOpen(false)}>
              Close
            </button>
            <button type="button" className="btn btn-primary" onClick={handleExportCsv}>
              Download CSV Copy
            </button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.9rem' }}>
          <p style={{ margin: 0 }}>
            <strong>System:</strong> Bug Busters — AI Fabric Defect &amp; Predictive Maintenance Suite (Round 1 Prototype)
          </p>
          <p style={{ margin: 0 }}>
            <strong>Filter Applied:</strong> {gradeFilter} ({filteredHistory.length} rolls included)
          </p>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Total Inspected Yardage in Selection:{' '}
            <strong className="mono">
              {filteredHistory.reduce((acc, r) => acc + r.meters, 0)} meters
            </strong>
          </p>
          <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
            Notice: All metrics shown above are simulated Round 1 demonstration records. Live database audit trails and buyer-verifiable QR certificates are scheduled for Round 3 (Dec 11–20, 2026).
          </p>
        </div>
      </ModalDialog>
    </div>
  );
}
