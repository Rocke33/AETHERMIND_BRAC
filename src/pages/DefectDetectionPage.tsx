import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FileWarning,
  ScanSearch,
  Upload,
} from 'lucide-react';
import { DefectVisualizerCanvas } from '../components/DefectVisualizerCanvas';
import { ModalDialog } from '../components/ModalDialog';
import {
  FABRIC_DEMO_SAMPLES,
  type DefectAnnotation,
  type FabricSample,
} from '../data/demoData';

export function DefectDetectionPage() {
  const [activeSample, setActiveSample] = useState<FabricSample>(FABRIC_DEMO_SAMPLES[0]);
  const [selectedDefect, setSelectedDefect] = useState<DefectAnnotation | null>(
    FABRIC_DEMO_SAMPLES[0].defects[0] ?? null,
  );
  const [showBoxes, setShowBoxes] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [inspectedDefectModal, setInspectedDefectModal] = useState<DefectAnnotation | null>(null);

  useEffect(() => {
    return () => {
      if (uploadedPreviewUrl) {
        URL.revokeObjectURL(uploadedPreviewUrl);
      }
    };
  }, [uploadedPreviewUrl]);

  const handleSelectSample = (sample: FabricSample) => {
    if (uploadedPreviewUrl) {
      URL.revokeObjectURL(uploadedPreviewUrl);
      setUploadedPreviewUrl(null);
      setUploadedFileName(null);
    }
    setActiveSample(sample);
    setSelectedDefect(sample.defects[0] ?? null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (uploadedPreviewUrl) {
      URL.revokeObjectURL(uploadedPreviewUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setUploadedPreviewUrl(nextUrl);
    setUploadedFileName(file.name);
    setSelectedDefect(null);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">
            <ScanSearch size={14} aria-hidden="true" />
            <span>VisionGuard AI · Optical Inspection UI (Demo Data)</span>
          </div>
          <h1 className="page-title">AI Fabric Defect Detection &amp; 4-Point Grading</h1>
          <p className="page-lead">
            Explore pre-annotated factory roll samples with bounding-box defect localization and ASTM D5430 grading, or preview a local textile image in the frontend dropzone.
          </p>
        </div>

        <div className="toolbar">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            aria-pressed={showBoxes}
            onClick={() => setShowBoxes((v) => !v)}
          >
            {showBoxes ? <Eye size={15} aria-hidden="true" /> : <EyeOff size={15} aria-hidden="true" />}
            <span>{showBoxes ? 'Hide Bounding Boxes' : 'Show Bounding Boxes'}</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            aria-pressed={showLabels}
            onClick={() => setShowLabels((v) => !v)}
          >
            <span>{showLabels ? 'Hide Confidence Tags' : 'Show Confidence Tags'}</span>
          </button>
        </div>
      </div>

      {/* Roll Selector & Local Upload */}
      <section className="card" aria-label="Sample roll selection and local upload" style={{ marginBlockEnd: '1.25rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'grid', gap: '0.45rem' }}>
            <span className="field-label">Select Pre-Loaded Factory Roll Demo</span>
            <div className="segmented" role="group" aria-label="Pre-loaded fabric roll samples">
              {FABRIC_DEMO_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  aria-pressed={!uploadedPreviewUrl && activeSample.id === sample.id}
                  onClick={() => handleSelectSample(sample)}
                >
                  {sample.rollCode}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: '0.35rem' }}>
            <label htmlFor="fabric-upload-input" className="field-label">
              Local Image Dropzone (UI Preview Only)
            </label>
            <label
              htmlFor="fabric-upload-input"
              className="btn btn-primary btn-sm"
              style={{ cursor: 'pointer' }}
            >
              <Upload size={15} aria-hidden="true" />
              <span>Upload Fabric Image</span>
            </label>
            <input
              id="fabric-upload-input"
              type="file"
              accept="image/*"
              className="visually-hidden"
              onChange={handleFileUpload}
            />
          </div>
        </div>
      </section>

      {/* Main Optical Stage + Grading Details */}
      <div className="grid-2 grid-2-wide" style={{ marginBlockEnd: '1.5rem' }}>
        <section className="card" aria-labelledby="optical-stage-heading">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBlockEnd: '0.85rem', flexWrap: 'wrap' }}>
            <div>
              <h2 id="optical-stage-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.15rem' }}>
                {uploadedPreviewUrl ? `Uploaded Preview: ${uploadedFileName}` : activeSample.fabricType}
              </h2>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: 0 }}>
                {uploadedPreviewUrl
                  ? 'Client-side preview only — AI inference model connects in Round 3'
                  : `${activeSample.lineName} · ${activeSample.gsm} GSM · ${activeSample.rollWidthInches}" Width`}
              </p>
            </div>
            {!uploadedPreviewUrl ? (
              <span
                className={`badge ${
                  activeSample.grade.startsWith('Pass')
                    ? 'badge-ok'
                    : activeSample.grade.startsWith('Review')
                      ? 'badge-warn'
                      : 'badge-crit'
                }`}
              >
                {activeSample.grade}
              </span>
            ) : null}
          </div>

          <DefectVisualizerCanvas
            sample={activeSample}
            uploadedPreviewUrl={uploadedPreviewUrl}
            uploadedFileName={uploadedFileName}
            showBoxes={showBoxes}
            showLabels={showLabels}
            selectedDefectId={selectedDefect?.id ?? null}
            onSelectDefect={(defect) => setSelectedDefect(defect)}
          />
        </section>

        {/* Grading & Selected Defect Inspector */}
        <aside className="card" aria-labelledby="inspection-summary-heading" style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
          <div>
            <h2 id="inspection-summary-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.25rem' }}>
              ASTM D5430 4-Point Roll Scorecard
            </h2>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: 0 }}>
              Simulated optical pass metrics for export quality assurance
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
            <div className="stat-tile">
              <strong className="mono">{activeSample.astmPointsPer100SqYd}</strong>
              <span>Penalty Pts / 100 sq.yd.</span>
            </div>
            <div className="stat-tile">
              <strong className="mono">{activeSample.inspectedMeters} m</strong>
              <span>Roll Length Scanned</span>
            </div>
          </div>

          {selectedDefect && !uploadedPreviewUrl ? (
            <div className="card card-elevated" style={{ padding: '1rem', display: 'grid', gap: '0.55rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <strong style={{ fontSize: '0.95rem' }}>
                  {selectedDefect.id} · {selectedDefect.defectClass}
                </strong>
                <span className={`badge ${selectedDefect.severity === 'Critical' ? 'badge-crit' : selectedDefect.severity === 'Major' ? 'badge-warn' : 'badge-brand'}`}>
                  {selectedDefect.severity}
                </span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'grid', gap: '0.25rem' }}>
                <span>
                  Demo Confidence: <strong className="mono">{selectedDefect.confidence}%</strong> · Penalty:{' '}
                  <strong className="mono">{selectedDefect.astmPoints} pts</strong>
                </span>
                <span>
                  Measured Bounding Size: <strong className="mono">{selectedDefect.sizeMm}</strong>
                </span>
                <span>
                  Root-Cause Link: <strong>{selectedDefect.rootCauseHint}</strong>
                </span>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setInspectedDefectModal(selectedDefect)}
              >
                Open Full Defect Diagnostics
              </button>
            </div>
          ) : (
            <div className="card card-elevated" style={{ padding: '1rem', display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
              {uploadedPreviewUrl ? (
                <>
                  <FileWarning size={20} style={{ color: 'var(--amber)', flexShrink: 0 }} aria-hidden="true" />
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Local upload preview active. Click a roll ID above to examine pre-labelled demo defects.
                  </p>
                </>
              ) : (
                <>
                  <CheckCircle2 size={20} style={{ color: 'var(--emerald)', flexShrink: 0 }} aria-hidden="true" />
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Zero defects detected on this control roll. Approved for automated cutting floor release.
                  </p>
                </>
              )}
            </div>
          )}
        </aside>
      </div>

      {/* Defect Log Table */}
      <section className="card" aria-labelledby="defect-table-heading">
        <h2 id="defect-table-heading" style={{ fontSize: '1.15rem', marginBlockEnd: '0.85rem' }}>
          Detected Defect Breakdown ({activeSample.rollCode} · Demo Data)
        </h2>

        <div className="table-wrapper" tabIndex={0} role="region" aria-labelledby="defect-table-caption">
          <table className="data-table">
            <caption id="defect-table-caption">
              Detected fabric defect coordinates, severity, and ASTM penalty points
            </caption>
            <thead>
              <tr>
                <th scope="col">Defect ID</th>
                <th scope="col">Classification</th>
                <th scope="col">Severity</th>
                <th scope="col">Confidence (Demo)</th>
                <th scope="col">Dimensions</th>
                <th scope="col">ASTM Pts</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {activeSample.defects.length === 0 ? (
                <tr>
                  <th scope="row">NONE</th>
                  <td data-label="Classification" colSpan={6}>
                    No defects flagged in {activeSample.rollCode} — Pass (Grade A)
                  </td>
                </tr>
              ) : (
                activeSample.defects.map((d) => (
                  <tr key={d.id}>
                    <th scope="row" className="mono">{d.id}</th>
                    <td data-label="Classification">{d.defectClass}</td>
                    <td data-label="Severity">
                      <span className={`badge ${d.severity === 'Critical' ? 'badge-crit' : d.severity === 'Major' ? 'badge-warn' : 'badge-brand'}`}>
                        {d.severity}
                      </span>
                    </td>
                    <td data-label="Confidence" className="mono">{d.confidence}%</td>
                    <td data-label="Dimensions" className="mono">{d.sizeMm}</td>
                    <td data-label="ASTM Pts" className="mono">{d.astmPoints}</td>
                    <td data-label="Action">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setSelectedDefect(d);
                          setInspectedDefectModal(d);
                        }}
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <ModalDialog
        open={inspectedDefectModal !== null}
        onClose={() => setInspectedDefectModal(null)}
        title={inspectedDefectModal ? `Defect Report · ${inspectedDefectModal.id}` : 'Defect Report'}
        footer={
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setInspectedDefectModal(null)}
          >
            Done
          </button>
        }
      >
        {inspectedDefectModal ? (
          <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.92rem' }}>
            <p style={{ margin: 0 }}>
              <strong>Roll Code:</strong> <span className="mono">{activeSample.rollCode}</span>
            </p>
            <p style={{ margin: 0 }}>
              <strong>Classification:</strong> {inspectedDefectModal.defectClass} ({inspectedDefectModal.severity})
            </p>
            <p style={{ margin: 0 }}>
              <strong>Coordinates (Normalized Frame):</strong>{' '}
              <span className="mono">
                x={inspectedDefectModal.xPct}%, y={inspectedDefectModal.yPct}%, size={inspectedDefectModal.sizeMm}
              </span>
            </p>
            <p style={{ margin: 0 }}>
              <strong>ASTM D5430 Penalty:</strong> {inspectedDefectModal.astmPoints} points (Demo confidence{' '}
              {inspectedDefectModal.confidence}%)
            </p>
            <div className="card card-elevated" style={{ padding: '0.85rem' }}>
              <strong>Recommended Floor Action:</strong>
              <p style={{ marginBlockStart: '0.25rem', marginBlockEnd: 0, color: 'var(--text-secondary)' }}>
                {inspectedDefectModal.rootCauseHint}
              </p>
            </div>
          </div>
        ) : null}
      </ModalDialog>
    </div>
  );
}
