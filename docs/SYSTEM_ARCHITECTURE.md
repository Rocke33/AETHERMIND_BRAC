# System Architecture — Bug Busters (Round 1 Static vs. Round 3 Build Plan)

## 1. Round 1 Architecture (Active Now — Prior to Dec 11, 2026 12:00 PM)

Per Aethermind 2026 Rulebook Section 5.3, Round 1 strictly comprises a **static, client-only frontend prototype** with zero server code, zero database schemas, zero live API integrations, and zero ML implementation.

```mermaid
flowchart LR
  User["Factory QC / Engineer Browser"] --> CF["Cloudflare Pages Edge CDN (Static dist/)"]
  CF --> SPA["React 19 + TypeScript SPA"]
  SPA --> Demo["Static Simulated Telemetry (demoData.ts)"]
  SPA --> Canvas["HTML5 Canvas Defect Visualizer"]
  SPA --> Export["Client-Side CSV & Print PDF Generator"]
```

---

## 2. Planned Round 3 Production Architecture (Dec 11 – Dec 20, 2026)

During the 10-day building round, the static demo data layer (`demoData.ts`) will be cleanly replaced by a modular backend, time-series database, and dual AI inference engines:

```mermaid
flowchart TB
  subgraph Edge["Factory Floor Edge Layer"]
    Cam["Overhead Inspection Camera (LED + Frame)"]
    ESP["ESP32 / Industrial Sensor Nodes (Vibration, Temp, Current)"]
  end

  subgraph Ingest["Ingestion & API Gateway (Round 3)"]
    API["FastAPI Service (REST + WebSocket)"]
    MQTT["MQTT Broker (Mosquitto)"]
  end

  subgraph AI["Dual Domain AI Engines (Round 3)"]
    CV["VisionGuard CV Pipeline (YOLOv8 / ONNX + OpenCV ASTM 4-Pt)"]
    PdM["PulseSense PdM Engine (Isolation Forest + FFT Spectral Scorer)"]
  end

  subgraph Data["Persistence Layer (Round 3)"]
    PG["PostgreSQL (Rolls, Defect Logs, Work Orders)"]
    TS["TimescaleDB (24/7 Sensor Telemetry Hypertables)"]
  end

  Cam -->|Frame Stream / Upload| API
  ESP -->|10 Hz Telemetry| MQTT --> API
  API --> CV --> PG
  API --> PdM --> TS
  API -->|Live WebSocket Alerts| UI["React 19 Operations Dashboard"]
```

---

## 3. Realistic 10-Day Build Execution Schedule (Dec 11–20, 2026)

| Window | Milestone | Primary Owner(s) |
| :--- | :--- | :--- |
| **Days 1–3 (Dec 11–13)** | Initialize FastAPI service, PostgreSQL + TimescaleDB schema migrations, roll/machine REST endpoints, and MQTT sensor simulator | Md Rocke Ahmed & Istiyak Raz Apurbo |
| **Days 4–6 (Dec 14–16)** | Fine-tune YOLOv8 / ONNX fabric defect detector on public textile defect benchmarks; build OpenCV physical dimension & ASTM D5430 4-Point scorer | Nadia Akter Mou |
| **Days 4–6 (Dec 14–16)** | Implement FFT vibration & thermal drift feature extractor + Isolation Forest RUL anomaly scorer with cross-asset defect correlation | Istiyak Raz Apurbo |
| **Days 7–8 (Dec 17–18)** | Replace static Round 1 demo providers in React UI with live REST + WebSocket streams, live image upload inference, and persistent work-order dispatch | Md Rocke Ahmed & Nadia Akter Mou |
| **Days 9–10 (Dec 19–20)** | End-to-end load & integration tests, Docker/cloud staging, SDG 9.4 calculation audit, and Demo Day preparation | All 4 Members (incl. Asma Akter Lupa) |
