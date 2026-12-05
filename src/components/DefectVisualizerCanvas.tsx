import { useEffect, useRef } from 'react';
import type { DefectAnnotation, FabricSample } from '../data/demoData';

interface DefectVisualizerCanvasProps {
  sample: FabricSample;
  uploadedPreviewUrl: string | null;
  uploadedFileName: string | null;
  showBoxes: boolean;
  showLabels: boolean;
  selectedDefectId: string | null;
  onSelectDefect: (defect: DefectAnnotation) => void;
}

const SEVERITY_COLORS: Record<DefectAnnotation['severity'], string> = {
  Critical: '#ef4444',
  Major: '#f59e0b',
  Minor: '#38bdf8',
};

export function DefectVisualizerCanvas({
  sample,
  uploadedPreviewUrl,
  uploadedFileName,
  showBoxes,
  showLabels,
  selectedDefectId,
  onSelectDefect,
}: DefectVisualizerCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (uploadedPreviewUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 960;
    const h = 600;
    canvas.width = w;
    canvas.height = h;

    // 1. Base textile substrate gradient
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, sample.baseHue);
    bgGrad.addColorStop(1, sample.accentHue);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Procedural woven / knit fiber micro-texture
    ctx.save();
    if (sample.weaveStyle === 'twill-woven') {
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 2;
      for (let i = -h; i < w + h; i += 10) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + h * 0.65, h);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(0,0,0,0.12)';
      for (let y = 0; y < h; y += 8) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    } else if (sample.weaveStyle === 'single-jersey' || sample.weaveStyle === 'fleece-knit') {
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      ctx.lineWidth = 1.4;
      for (let y = 4; y < h; y += 9) {
        for (let x = 4; x < w; x += 12) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 4, y + 6);
          ctx.lineTo(x + 8, y);
          ctx.stroke();
        }
      }
    } else {
      ctx.strokeStyle = 'rgba(15,23,42,0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 6) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 6) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }
    ctx.restore();

    // 3. Draw realistic defects matching sample annotations
    for (const d of sample.defects) {
      const rx = (d.xPct / 100) * w;
      const ry = (d.yPct / 100) * h;
      const rw = (d.wPct / 100) * w;
      const rh = (d.hPct / 100) * h;
      const cx = rx + rw / 2;
      const cy = ry + rh / 2;

      ctx.save();
      if (d.defectClass === 'Hole / Drop Stitch') {
        ctx.fillStyle = '#070b14';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rw * 0.28, rh * 0.3, 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Frayed yarn tails
        ctx.strokeStyle = 'rgba(226,232,240,0.55)';
        ctx.lineWidth = 1.5;
        for (let a = 0; a < 8; a++) {
          const ang = (a / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * rw * 0.22, cy + Math.sin(ang) * rh * 0.22);
          ctx.lineTo(cx + Math.cos(ang) * rw * 0.42, cy + Math.sin(ang) * rh * 0.42);
          ctx.stroke();
        }
      } else if (d.defectClass === 'Oil Stain') {
        const oilGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(rw, rh) * 0.48);
        oilGrad.addColorStop(0, 'rgba(30, 20, 8, 0.86)');
        oilGrad.addColorStop(0.55, 'rgba(72, 46, 12, 0.56)');
        oilGrad.addColorStop(1, 'rgba(72, 46, 12, 0)');
        ctx.fillStyle = oilGrad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rw * 0.46, rh * 0.44, -0.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (d.defectClass === 'Broken Pick') {
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(rx + 8, cy - 3, rw - 16, 4);
        ctx.fillStyle = 'rgba(10,10,15,0.65)';
        ctx.fillRect(rx + 12, cy + 2, rw - 24, 3);
      } else if (d.defectClass === 'Thick Slub') {
        ctx.strokeStyle = 'rgba(245, 240, 225, 0.78)';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(rx + 14, cy);
        ctx.quadraticCurveTo(cx, cy - 5, rx + rw - 14, cy + 2);
        ctx.stroke();
      } else if (d.defectClass === 'Shade Streak') {
        const streakGrad = ctx.createLinearGradient(rx, ry, rx, ry + rh);
        streakGrad.addColorStop(0, 'rgba(255,255,255,0)');
        streakGrad.addColorStop(0.5, 'rgba(215,245,235,0.34)');
        streakGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = streakGrad;
        ctx.fillRect(rx, ry, rw, rh);
      }
      ctx.restore();
    }

    // 4. Camera reticle overlay (subtle corners)
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(18, 18, w - 36, h - 36);
  }, [sample, uploadedPreviewUrl]);

  return (
    <div>
      <div className="inspector-stage" role="region" aria-label="Fabric inspection optical canvas">
        {uploadedPreviewUrl ? (
          <img
            src={uploadedPreviewUrl}
            alt={`Uploaded fabric image preview: ${uploadedFileName ?? 'local sample'}`}
          />
        ) : (
          <canvas
            ref={canvasRef}
            aria-label={`Simulated optical scan of ${sample.fabricType} roll ${sample.rollCode}`}
          />
        )}

        {!uploadedPreviewUrl &&
          showBoxes &&
          sample.defects.map((defect) => {
            const color = SEVERITY_COLORS[defect.severity];
            const isSelected = selectedDefectId === defect.id;
            return (
              <button
                key={defect.id}
                type="button"
                className={`defect-box ${isSelected ? 'is-selected' : ''}`}
                style={{
                  left: `${defect.xPct}%`,
                  top: `${defect.yPct}%`,
                  width: `${defect.wPct}%`,
                  height: `${defect.hPct}%`,
                  borderColor: color,
                }}
                aria-label={`Inspect ${defect.defectClass}, ${defect.severity} severity, ${defect.confidence}% demo confidence`}
                onClick={() => onSelectDefect(defect)}
              >
                {showLabels ? (
                  <span className="defect-box-tag" style={{ backgroundColor: color }}>
                    {defect.defectClass} · {defect.confidence}%
                  </span>
                ) : null}
              </button>
            );
          })}
      </div>

      {uploadedPreviewUrl ? (
        <div
          role="status"
          className="card card-elevated"
          style={{ marginBlockStart: '0.75rem', padding: '0.85rem 1rem', borderColor: 'var(--amber)' }}
        >
          <strong style={{ color: 'var(--amber)' }}>
            Frontend UI Preview Only — Local Upload: {uploadedFileName}
          </strong>
          <p style={{ marginBlockStart: '0.25rem', marginBlockEnd: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Per Aethermind 2026 Round 1 rules, live AI inference is intentionally disabled before December 11, 2026 (12:00 PM). Switch back to any pre-loaded factory roll sample above to test interactive bounding-box overlays and ASTM 4-point grading.
          </p>
        </div>
      ) : null}
    </div>
  );
}
