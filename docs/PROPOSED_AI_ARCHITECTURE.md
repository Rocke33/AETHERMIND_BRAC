# Proposed Future AI Architecture (Planned for Round 3: Dec 11–20, 2026)

> **Rulebook Compliance Statement:** No AI/ML model weights, training scripts, or inference endpoints are present in this repository before December 11, 2026 at 12:00 PM. This document specifies the technical design to be built during Round 3.

---

## 1. Anti-Wrapper Engineering Design (Rulebook Section 7.2)

Bug Busters is engineered as a **domain-specific industrial AI pipeline** rather than a prompt wrapper around a general-purpose LLM API:

1. **VisionGuard AI (Computer Vision Fabric Defect Pipeline):**
   - **Image Pre-Processing (OpenCV):** Perspective deskew, illumination normalization (CLAHE) to handle variable factory lighting, and sliding-window tiling for wide 60"–72" fabric rolls.
   - **Defect Localization Model:** Fine-tuned **YOLOv8n / YOLOv8s** exported to **ONNX Runtime** for low-latency CPU/edge inference without expensive cloud GPU lock-in.
   - **Target Defect Classes:** `hole_drop_stitch`, `oil_stain`, `broken_pick`, `thick_slub`, `shade_streak`.
   - **Algorithmic Grading Engine (Deterministic Post-Processing):** Converts bounding-box pixel dimensions into physical millimeters via camera calibration (`mm/px`), computes **ASTM D5430 4-Point penalty points** (1, 2, 3, or 4 pts based on flaw length), and assigns roll status (`Grade A Pass`, `Grade B Review`, `Grade C Hold`).

2. **PulseSense PdM (Time-Series Predictive Maintenance Engine):**
   - **Sensor Modalities:** Tri-axial MEMS vibration (`mm/s RMS`), bearing housing temperature (`°C`), and 3-phase motor current (`A`).
   - **Feature Engineering:** Rolling RMS, kurtosis, crest factor, and **Fast Fourier Transform (FFT)** dominant frequency bands to isolate bearing inner/outer race harmonics from normal loom oscillation.
   - **Anomaly Scoring & RUL Estimation:** **Isolation Forest** + exponential degradation trend regression calibrated against **ISO 10816** vibration severity zones to estimate Remaining Useful Life (RUL) hours before failure.

3. **Closed-Loop Root-Cause Correlation:**
   - Correlates timestamped roll defect spikes (e.g., sudden drop-stitch density on Knitting Line A) with simultaneous vibration/thermal anomalies on the source machine (`CK-04`), surfacing actionable engineering alerts rather than isolated dashboards.
