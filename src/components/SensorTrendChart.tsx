import { useId } from 'react';
import type { MachineTelemetry } from '../data/demoData';

interface SensorTrendChartProps {
  machine: MachineTelemetry;
}

export function SensorTrendChart({ machine }: SensorTrendChartProps) {
  const captionId = useId();
  const points = machine.series24h;
  const width = 620;
  const height = 220;
  const padX = 46;
  const padY = 24;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const maxVib = Math.max(8, ...points.map((p) => p.vibration + 1));
  const maxTemp = 100;

  const vibCoords = points.map((p, idx) => {
    const x = padX + (idx / Math.max(1, points.length - 1)) * plotW;
    const y = padY + plotH - (p.vibration / maxVib) * plotH;
    return { x, y, p };
  });

  const tempCoords = points.map((p, idx) => {
    const x = padX + (idx / Math.max(1, points.length - 1)) * plotW;
    const y = padY + plotH - (p.temp / maxTemp) * plotH;
    return { x, y, p };
  });

  const vibPath = vibCoords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const tempPath = tempCoords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const thresholdY = padY + plotH - (machine.vibrationLimit / maxVib) * plotH;

  return (
    <figure style={{ margin: 0 }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby={captionId}
        style={{ inlineSize: '100%', blockSize: 'auto', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}
      >
        <title id={captionId}>
          24-hour vibration RMS and bearing temperature telemetry for {machine.code} ({machine.name})
        </title>

        {/* Gridlines */}
        {[0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = padY + plotH - ratio * plotH;
          return (
            <line
              key={ratio}
              x1={padX}
              y1={y}
              x2={width - padX}
              y2={y}
              stroke="var(--border-subtle)"
              strokeDasharray="4 4"
            />
          );
        })}

        {/* ISO Vibration Threshold */}
        <line
          x1={padX}
          y1={thresholdY}
          x2={width - padX}
          y2={thresholdY}
          stroke="#ef4444"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <text x={width - padX - 4} y={thresholdY - 6} textAnchor="end" fill="#ef4444" fontSize="11" fontWeight="700">
          ISO Limit {machine.vibrationLimit} mm/s
        </text>

        {/* Temperature Trend */}
        <path d={tempPath} fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        {/* Vibration Trend */}
        <path d={vibPath} fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />

        {/* Data Nodes & X-Axis Labels */}
        {vibCoords.map(({ x, y, p }, idx) => (
          <g key={p.hourLabel}>
            <circle cx={x} cy={y} r="4.5" fill="#38bdf8" stroke="var(--bg-surface)" strokeWidth="2" />
            <circle cx={tempCoords[idx].x} cy={tempCoords[idx].y} r="3.5" fill="#f59e0b" />
            <text
              x={x}
              y={height - 6}
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="11"
            >
              {p.hourLabel}
            </text>
          </g>
        ))}

        {/* Y-Axis Labels */}
        <text x={8} y={padY + 10} fill="#38bdf8" fontSize="11" fontWeight="700">
          mm/s
        </text>
        <text x={8} y={height - padY} fill="var(--text-muted)" fontSize="11">
          0
        </text>
      </svg>

      <figcaption style={{ marginBlockStart: '0.6rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ inlineSize: '12px', blockSize: '3px', background: '#38bdf8', display: 'inline-block' }} />
          Vibration RMS (mm/s) — Latest: <strong>{machine.vibrationRms} mm/s</strong>
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <span style={{ inlineSize: '12px', blockSize: '3px', background: '#f59e0b', display: 'inline-block' }} />
          Bearing Temp (°C) — Latest: <strong>{machine.bearingTempC}°C</strong>
        </span>
      </figcaption>
    </figure>
  );
}
