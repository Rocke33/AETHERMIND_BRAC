export type AppRoute =
  | '/'
  | '/dashboard'
  | '/defect-detection'
  | '/predictive-maintenance'
  | '/analytics'
  | '/impact';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  university: string;
  department: string;
  focus: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '01',
    name: 'Md Rocke Ahmed',
    role: 'Team Leader · Systems & Full-Stack Lead',
    university: 'Jahangirnagar University',
    department: 'Computer Science & Engineering (CSE)',
    focus: 'System architecture, dashboard orchestration, and IoT edge telemetry pipeline',
  },
  {
    id: '02',
    name: 'Nadia Akter Mou',
    role: 'Member 2 · Computer Vision & UI/UX Lead',
    university: 'Jahangirnagar University',
    department: 'Computer Science & Engineering (CSE)',
    focus: 'Fabric defect taxonomy, ASTM 4-point visualization, and operator ergonomics',
  },
  {
    id: '03',
    name: 'Istiyak Raz Apurbo',
    role: 'Member 3 · Predictive Maintenance & Data Lead',
    university: 'Jahangirnagar University',
    department: 'Computer Science & Engineering (CSE)',
    focus: 'Sensor anomaly scoring, OEE modeling, and vibration/thermal threshold analytics',
  },
  {
    id: '04',
    name: 'Asma Akter Lupa',
    role: 'Member 4 · Product Strategy & SDG Impact Lead',
    university: 'Jahangirnagar University',
    department: 'Computer Science & Engineering (CSE)',
    focus: 'Bangladesh RMG market research, B2B SaaS unit economics, and SDG 9.4 metrics',
  },
];

export const VERIFIED_INDUSTRY_FACTS = [
  {
    metric: '$39.35B',
    label: 'Bangladesh FY25 RMG Exports (81.49% of national merchandise exports)',
    source: 'BGMEA / Export Promotion Bureau (EPB), FY2024–25; FY26: $38.70B (80.62%)',
  },
  {
    metric: '60%–75%',
    label: 'Manual fabric inspection accuracy vs. 95%+ benchmark for automated CV',
    source: 'Textile engineering inspection literature (10–20 m/min manual speed cap)',
  },
  {
    metric: '~600,000 t',
    label: 'Annual pre-consumer textile waste generated in Bangladesh RMG & textile mills',
    source: 'BGMEA / Circular Fashion Partnership & Reverse Resources assessments',
  },
  {
    metric: '20%–65%',
    label: 'Potential reduction in unplanned downtime via predictive maintenance',
    source: 'Industrial textile OEE benchmarks (unplanned downtime consumes 3%–5% annual turnover)',
  },
];

export type ShiftKey = 'shift-a' | 'shift-b' | 'day-total';
export type FloorKey = 'all' | 'knitting' | 'weaving' | 'dyeing';

export interface ShiftMetrics {
  inspectedMeters: number;
  defectsFlagged: number;
  gradeAPercent: number;
  fleetHealthScore: number;
  activeAlerts: number;
  avoidedDowntimeHours: number;
  estimatedWasteSavedKg: number;
}

export const SHIFT_TELEMETRY: Record<ShiftKey, Record<FloorKey, ShiftMetrics>> = {
  'shift-a': {
    all: {
      inspectedMeters: 18420,
      defectsFlagged: 142,
      gradeAPercent: 96.4,
      fleetHealthScore: 91.8,
      activeAlerts: 3,
      avoidedDowntimeHours: 4.5,
      estimatedWasteSavedKg: 128,
    },
    knitting: {
      inspectedMeters: 7850,
      defectsFlagged: 64,
      gradeAPercent: 95.8,
      fleetHealthScore: 89.2,
      activeAlerts: 2,
      avoidedDowntimeHours: 2.5,
      estimatedWasteSavedKg: 58,
    },
    weaving: {
      inspectedMeters: 6910,
      defectsFlagged: 52,
      gradeAPercent: 96.9,
      fleetHealthScore: 94.1,
      activeAlerts: 1,
      avoidedDowntimeHours: 1.5,
      estimatedWasteSavedKg: 46,
    },
    dyeing: {
      inspectedMeters: 3660,
      defectsFlagged: 26,
      gradeAPercent: 96.7,
      fleetHealthScore: 92.0,
      activeAlerts: 0,
      avoidedDowntimeHours: 0.5,
      estimatedWasteSavedKg: 24,
    },
  },
  'shift-b': {
    all: {
      inspectedMeters: 16980,
      defectsFlagged: 158,
      gradeAPercent: 95.6,
      fleetHealthScore: 88.9,
      activeAlerts: 4,
      avoidedDowntimeHours: 3.8,
      estimatedWasteSavedKg: 114,
    },
    knitting: {
      inspectedMeters: 7120,
      defectsFlagged: 73,
      gradeAPercent: 94.9,
      fleetHealthScore: 85.4,
      activeAlerts: 2,
      avoidedDowntimeHours: 2.0,
      estimatedWasteSavedKg: 49,
    },
    weaving: {
      inspectedMeters: 6420,
      defectsFlagged: 58,
      gradeAPercent: 96.1,
      fleetHealthScore: 91.5,
      activeAlerts: 1,
      avoidedDowntimeHours: 1.2,
      estimatedWasteSavedKg: 42,
    },
    dyeing: {
      inspectedMeters: 3440,
      defectsFlagged: 27,
      gradeAPercent: 96.2,
      fleetHealthScore: 89.8,
      activeAlerts: 1,
      avoidedDowntimeHours: 0.6,
      estimatedWasteSavedKg: 23,
    },
  },
  'day-total': {
    all: {
      inspectedMeters: 48650,
      defectsFlagged: 389,
      gradeAPercent: 96.1,
      fleetHealthScore: 90.6,
      activeAlerts: 4,
      avoidedDowntimeHours: 11.2,
      estimatedWasteSavedKg: 342,
    },
    knitting: {
      inspectedMeters: 20480,
      defectsFlagged: 174,
      gradeAPercent: 95.4,
      fleetHealthScore: 87.6,
      activeAlerts: 2,
      avoidedDowntimeHours: 5.4,
      estimatedWasteSavedKg: 151,
    },
    weaving: {
      inspectedMeters: 18390,
      defectsFlagged: 141,
      gradeAPercent: 96.5,
      fleetHealthScore: 93.0,
      activeAlerts: 1,
      avoidedDowntimeHours: 4.1,
      estimatedWasteSavedKg: 126,
    },
    dyeing: {
      inspectedMeters: 9780,
      defectsFlagged: 74,
      gradeAPercent: 96.6,
      fleetHealthScore: 91.2,
      activeAlerts: 1,
      avoidedDowntimeHours: 1.7,
      estimatedWasteSavedKg: 65,
    },
  },
};

export interface DefectAnnotation {
  id: string;
  defectClass: 'Hole / Drop Stitch' | 'Oil Stain' | 'Broken Pick' | 'Thick Slub' | 'Shade Streak';
  severity: 'Critical' | 'Major' | 'Minor';
  confidence: number;
  astmPoints: 1 | 2 | 3 | 4;
  sizeMm: string;
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
  rootCauseHint: string;
}

export interface FabricSample {
  id: string;
  rollCode: string;
  fabricType: string;
  gsm: number;
  lineName: string;
  weaveStyle: 'single-jersey' | 'twill-woven' | 'fleece-knit' | 'poplin-dyed';
  baseHue: string;
  accentHue: string;
  rollWidthInches: number;
  inspectedMeters: number;
  astmPointsPer100SqYd: number;
  grade: 'Pass (Grade A)' | 'Review (Grade B)' | 'Hold (Grade C)';
  defects: DefectAnnotation[];
}

export const FABRIC_DEMO_SAMPLES: FabricSample[] = [
  {
    id: 'sample-knit-01',
    rollCode: 'ROLL-SAV-2026-8841',
    fabricType: '100% Combed Cotton Single Jersey (Export Knit)',
    gsm: 180,
    lineName: 'Line A · Circular Knitting CK-04',
    weaveStyle: 'single-jersey',
    baseHue: '#1f3b5c',
    accentHue: '#2b5078',
    rollWidthInches: 72,
    inspectedMeters: 120,
    astmPointsPer100SqYd: 31.4,
    grade: 'Hold (Grade C)',
    defects: [
      {
        id: 'DF-101',
        defectClass: 'Hole / Drop Stitch',
        severity: 'Critical',
        confidence: 97.4,
        astmPoints: 4,
        sizeMm: '14.2 × 11.8 mm',
        xPct: 28,
        yPct: 32,
        wPct: 16,
        hPct: 18,
        rootCauseHint: 'Likely latch needle fatigue on Feeder #14 (cross-link to CK-04 vibration spike)',
      },
      {
        id: 'DF-102',
        defectClass: 'Oil Stain',
        severity: 'Major',
        confidence: 94.1,
        astmPoints: 3,
        sizeMm: '38.0 × 21.5 mm',
        xPct: 62,
        yPct: 54,
        wPct: 21,
        hPct: 19,
        rootCauseHint: 'Lubrication mist leak near cam-box seal; inspect needle oil dosing valve',
      },
    ],
  },
  {
    id: 'sample-woven-02',
    rollCode: 'ROLL-GZP-2026-4419',
    fabricType: '3/1 Twill Cotton-Elastane Chino',
    gsm: 265,
    lineName: 'Line B · Air-Jet Loom AJ-12',
    weaveStyle: 'twill-woven',
    baseHue: '#8b6e4e',
    accentHue: '#73583c',
    rollWidthInches: 60,
    inspectedMeters: 150,
    astmPointsPer100SqYd: 18.2,
    grade: 'Review (Grade B)',
    defects: [
      {
        id: 'DF-201',
        defectClass: 'Broken Pick',
        severity: 'Major',
        confidence: 95.8,
        astmPoints: 4,
        sizeMm: '245.0 × 4.5 mm',
        xPct: 14,
        yPct: 44,
        wPct: 72,
        hPct: 9,
        rootCauseHint: 'Weft insertion air-relay pressure drop on sub-nozzle bank 3',
      },
      {
        id: 'DF-202',
        defectClass: 'Thick Slub',
        severity: 'Minor',
        confidence: 91.2,
        astmPoints: 2,
        sizeMm: '42.0 × 3.2 mm',
        xPct: 48,
        yPct: 21,
        wPct: 22,
        hPct: 8,
        rootCauseHint: 'Upstream yarn unevenness from Spinning Lot SP-19; flag supplier lot QC',
      },
    ],
  },
  {
    id: 'sample-dye-03',
    rollCode: 'ROLL-NRY-2026-7105',
    fabricType: 'Reactive-Dyed CVC Fleece (Brushed)',
    gsm: 310,
    lineName: 'Line C · Stenter & Finishing SF-02',
    weaveStyle: 'fleece-knit',
    baseHue: '#28473e',
    accentHue: '#345c51',
    rollWidthInches: 68,
    inspectedMeters: 110,
    astmPointsPer100SqYd: 22.8,
    grade: 'Review (Grade B)',
    defects: [
      {
        id: 'DF-301',
        defectClass: 'Shade Streak',
        severity: 'Major',
        confidence: 92.6,
        astmPoints: 3,
        sizeMm: '185.0 × 28.0 mm',
        xPct: 22,
        yPct: 62,
        wPct: 58,
        hPct: 16,
        rootCauseHint: 'Uneven padding mangle nip pressure across center-to-selvedge zone',
      },
    ],
  },
  {
    id: 'sample-clean-04',
    rollCode: 'ROLL-SAV-2026-8902',
    fabricType: '40s Compact Poplin (White Optic)',
    gsm: 135,
    lineName: 'Line B · Air-Jet Loom AJ-08',
    weaveStyle: 'poplin-dyed',
    baseHue: '#c8d3e0',
    accentHue: '#b1c0d1',
    rollWidthInches: 58,
    inspectedMeters: 180,
    astmPointsPer100SqYd: 4.1,
    grade: 'Pass (Grade A)',
    defects: [],
  },
];

export interface MachineTelemetry {
  id: string;
  code: string;
  name: string;
  floor: string;
  status: 'Critical' | 'Warning' | 'Healthy';
  healthScore: number;
  rulHours: number;
  vibrationRms: number;
  vibrationLimit: number;
  bearingTempC: number;
  tempLimitC: number;
  motorCurrentA: number;
  lastPrediction: string;
  recommendedAction: string;
  series24h: {
    hourLabel: string;
    vibration: number;
    temp: number;
    anomalyIndex: number;
  }[];
}

export const MACHINE_FLEET: MachineTelemetry[] = [
  {
    id: 'm-ck04',
    code: 'CK-04',
    name: 'Circular Knitter (30" 28G)',
    floor: 'Floor 1 · Knitting',
    status: 'Critical',
    healthScore: 62,
    rulHours: 18,
    vibrationRms: 6.4,
    vibrationLimit: 4.5,
    bearingTempC: 84.2,
    tempLimitC: 75.0,
    motorCurrentA: 14.8,
    lastPrediction: 'Cam-track bearing inner-race wear + feeder needle impact spike',
    recommendedAction: 'Schedule bearing & needle cam inspection before Shift B handover',
    series24h: [
      { hourLabel: '00:00', vibration: 2.9, temp: 62, anomalyIndex: 18 },
      { hourLabel: '04:00', vibration: 3.1, temp: 64, anomalyIndex: 22 },
      { hourLabel: '08:00', vibration: 3.8, temp: 68, anomalyIndex: 37 },
      { hourLabel: '12:00', vibration: 4.6, temp: 73, anomalyIndex: 58 },
      { hourLabel: '16:00', vibration: 5.5, temp: 79, anomalyIndex: 76 },
      { hourLabel: '20:00', vibration: 6.4, temp: 84, anomalyIndex: 89 },
    ],
  },
  {
    id: 'm-sf02',
    code: 'SF-02',
    name: 'Hot-Air Stenter Frame (8-Chamber)',
    floor: 'Floor 3 · Finishing',
    status: 'Warning',
    healthScore: 76,
    rulHours: 64,
    vibrationRms: 4.2,
    vibrationLimit: 4.5,
    bearingTempC: 77.8,
    tempLimitC: 75.0,
    motorCurrentA: 28.4,
    lastPrediction: 'Chamber-4 circulation fan thermal drift (+7.8°C above baseline)',
    recommendedAction: 'Clean lint filters & re-balance Chamber-4 blower impeller',
    series24h: [
      { hourLabel: '00:00', vibration: 3.2, temp: 69, anomalyIndex: 24 },
      { hourLabel: '04:00', vibration: 3.4, temp: 71, anomalyIndex: 29 },
      { hourLabel: '08:00', vibration: 3.7, temp: 73, anomalyIndex: 38 },
      { hourLabel: '12:00', vibration: 3.9, temp: 75, anomalyIndex: 47 },
      { hourLabel: '16:00', vibration: 4.1, temp: 77, anomalyIndex: 55 },
      { hourLabel: '20:00', vibration: 4.2, temp: 78, anomalyIndex: 61 },
    ],
  },
  {
    id: 'm-aj12',
    code: 'AJ-12',
    name: 'Air-Jet Weaving Loom (190 cm)',
    floor: 'Floor 2 · Weaving',
    status: 'Warning',
    healthScore: 81,
    rulHours: 96,
    vibrationRms: 3.9,
    vibrationLimit: 4.5,
    bearingTempC: 68.5,
    tempLimitC: 75.0,
    motorCurrentA: 11.9,
    lastPrediction: 'Main air-valve solenoid lag causing intermittent weft micro-stops',
    recommendedAction: 'Inspect pneumatic manifold pressure regulator during planned stop',
    series24h: [
      { hourLabel: '00:00', vibration: 2.7, temp: 61, anomalyIndex: 15 },
      { hourLabel: '04:00', vibration: 2.8, temp: 62, anomalyIndex: 19 },
      { hourLabel: '08:00', vibration: 3.2, temp: 64, anomalyIndex: 28 },
      { hourLabel: '12:00', vibration: 3.5, temp: 66, anomalyIndex: 35 },
      { hourLabel: '16:00', vibration: 3.7, temp: 67, anomalyIndex: 41 },
      { hourLabel: '20:00', vibration: 3.9, temp: 69, anomalyIndex: 46 },
    ],
  },
  {
    id: 'm-jd07',
    code: 'JD-07',
    name: 'HTHP Jet Dyeing Vessel (600 kg)',
    floor: 'Floor 3 · Dyeing',
    status: 'Healthy',
    healthScore: 95,
    rulHours: 420,
    vibrationRms: 1.9,
    vibrationLimit: 4.5,
    bearingTempC: 58.1,
    tempLimitC: 75.0,
    motorCurrentA: 18.2,
    lastPrediction: 'Pump cavitation index normal; heat exchanger ΔT within spec',
    recommendedAction: 'Continue standard predictive telemetry logging',
    series24h: [
      { hourLabel: '00:00', vibration: 1.8, temp: 57, anomalyIndex: 8 },
      { hourLabel: '04:00', vibration: 1.9, temp: 58, anomalyIndex: 9 },
      { hourLabel: '08:00', vibration: 1.9, temp: 58, anomalyIndex: 10 },
      { hourLabel: '12:00', vibration: 2.0, temp: 59, anomalyIndex: 11 },
      { hourLabel: '16:00', vibration: 1.9, temp: 58, anomalyIndex: 9 },
      { hourLabel: '20:00', vibration: 1.9, temp: 58, anomalyIndex: 9 },
    ],
  },
  {
    id: 'm-rs09',
    code: 'RS-09',
    name: 'Compact Ring Spinning Frame',
    floor: 'Floor 1 · Spinning',
    status: 'Healthy',
    healthScore: 93,
    rulHours: 360,
    vibrationRms: 2.2,
    vibrationLimit: 4.5,
    bearingTempC: 60.4,
    tempLimitC: 75.0,
    motorCurrentA: 24.1,
    lastPrediction: 'Spindle belt tension steady across 1,008 spindles',
    recommendedAction: 'Routine lubrication check at next 250-hour milestone',
    series24h: [
      { hourLabel: '00:00', vibration: 2.1, temp: 59, anomalyIndex: 11 },
      { hourLabel: '04:00', vibration: 2.1, temp: 60, anomalyIndex: 11 },
      { hourLabel: '08:00', vibration: 2.2, temp: 60, anomalyIndex: 13 },
      { hourLabel: '12:00', vibration: 2.3, temp: 61, anomalyIndex: 14 },
      { hourLabel: '16:00', vibration: 2.2, temp: 60, anomalyIndex: 12 },
      { hourLabel: '20:00', vibration: 2.2, temp: 60, anomalyIndex: 12 },
    ],
  },
  {
    id: 'm-cf03',
    code: 'CF-03',
    name: 'Open-Width Compactor',
    floor: 'Floor 3 · Finishing',
    status: 'Healthy',
    healthScore: 97,
    rulHours: 510,
    vibrationRms: 1.4,
    vibrationLimit: 4.5,
    bearingTempC: 54.0,
    tempLimitC: 75.0,
    motorCurrentA: 9.6,
    lastPrediction: 'Steam felt tension & roller alignment nominal',
    recommendedAction: 'No intervention required',
    series24h: [
      { hourLabel: '00:00', vibration: 1.4, temp: 53, anomalyIndex: 5 },
      { hourLabel: '04:00', vibration: 1.4, temp: 54, anomalyIndex: 6 },
      { hourLabel: '08:00', vibration: 1.5, temp: 54, anomalyIndex: 6 },
      { hourLabel: '12:00', vibration: 1.4, temp: 55, anomalyIndex: 7 },
      { hourLabel: '16:00', vibration: 1.4, temp: 54, anomalyIndex: 6 },
      { hourLabel: '20:00', vibration: 1.4, temp: 54, anomalyIndex: 5 },
    ],
  },
];

export interface MaintenanceAlertItem {
  id: string;
  machineCode: string;
  machineName: string;
  severity: 'Critical' | 'Warning';
  timestamp: string;
  anomalyType: string;
  rulEstimate: string;
  status: 'Open' | 'Scheduled' | 'Resolved';
  assignedTech: string;
}

export const INITIAL_MAINTENANCE_ALERTS: MaintenanceAlertItem[] = [
  {
    id: 'WO-2026-411',
    machineCode: 'CK-04',
    machineName: 'Circular Knitter (30" 28G)',
    severity: 'Critical',
    timestamp: '2026-12-05 14:22 BST',
    anomalyType: 'Bearing vibration 6.4 mm/s + correlated needle drop-stitch spike',
    rulEstimate: '~18 operating hours',
    status: 'Open',
    assignedTech: 'Unassigned',
  },
  {
    id: 'WO-2026-409',
    machineCode: 'SF-02',
    machineName: 'Hot-Air Stenter Frame',
    severity: 'Warning',
    timestamp: '2026-12-05 12:40 BST',
    anomalyType: 'Chamber-4 blower motor temp 77.8°C (>75°C threshold)',
    rulEstimate: '~64 operating hours',
    status: 'Open',
    assignedTech: 'Unassigned',
  },
  {
    id: 'WO-2026-406',
    machineCode: 'AJ-12',
    machineName: 'Air-Jet Weaving Loom',
    severity: 'Warning',
    timestamp: '2026-12-05 10:15 BST',
    anomalyType: 'Sub-nozzle pressure variance causing broken-pick defect cluster',
    rulEstimate: '~96 operating hours',
    status: 'Scheduled',
    assignedTech: 'Engr. Tariqul Islam',
  },
  {
    id: 'WO-2026-398',
    machineCode: 'RS-09',
    machineName: 'Compact Ring Spinning Frame',
    severity: 'Warning',
    timestamp: '2026-12-04 19:50 BST',
    anomalyType: 'Drive pulley belt slip acoustic signature (resolved after tensioning)',
    rulEstimate: 'Restored (360h)',
    status: 'Resolved',
    assignedTech: 'Engr. Rafiq Hasan',
  },
];

export const DEFECT_DISTRIBUTION_DATA = [
  { type: 'Hole / Drop Stitch', count: 118, sharePct: 30.3, color: '#ef4444' },
  { type: 'Oil Stain', count: 94, sharePct: 24.2, color: '#f59e0b' },
  { type: 'Broken Pick / Weft', count: 76, sharePct: 19.5, color: '#38bdf8' },
  { type: 'Thick Slub / Neps', count: 61, sharePct: 15.7, color: '#a78bfa' },
  { type: 'Shade Streak', count: 40, sharePct: 10.3, color: '#10b981' },
];

export const WEEKLY_OEE_TREND = [
  { day: 'Sat', oeePct: 78.4, defectRatePct: 4.8 },
  { day: 'Sun', oeePct: 80.1, defectRatePct: 4.3 },
  { day: 'Mon', oeePct: 82.6, defectRatePct: 3.9 },
  { day: 'Tue', oeePct: 84.0, defectRatePct: 3.5 },
  { day: 'Wed', oeePct: 86.2, defectRatePct: 3.1 },
  { day: 'Thu', oeePct: 87.9, defectRatePct: 2.8 },
  { day: 'Fri', oeePct: 89.4, defectRatePct: 2.4 },
];

export interface InspectionHistoryRow {
  rollId: string;
  date: string;
  unit: string;
  fabric: string;
  meters: number;
  defects: number;
  astmScore: number;
  grade: 'Pass (Grade A)' | 'Review (Grade B)' | 'Hold (Grade C)';
}

export const INSPECTION_HISTORY: InspectionHistoryRow[] = [
  {
    rollId: 'ROLL-SAV-2026-8841',
    date: '2026-12-05 14:15',
    unit: 'Knitting · CK-04',
    fabric: '180 GSM Single Jersey',
    meters: 120,
    defects: 2,
    astmScore: 31.4,
    grade: 'Hold (Grade C)',
  },
  {
    rollId: 'ROLL-GZP-2026-4419',
    date: '2026-12-05 13:05',
    unit: 'Weaving · AJ-12',
    fabric: '265 GSM 3/1 Twill',
    meters: 150,
    defects: 2,
    astmScore: 18.2,
    grade: 'Review (Grade B)',
  },
  {
    rollId: 'ROLL-NRY-2026-7105',
    date: '2026-12-05 11:40',
    unit: 'Finishing · SF-02',
    fabric: '310 GSM CVC Fleece',
    meters: 110,
    defects: 1,
    astmScore: 22.8,
    grade: 'Review (Grade B)',
  },
  {
    rollId: 'ROLL-SAV-2026-8902',
    date: '2026-12-05 10:20',
    unit: 'Weaving · AJ-08',
    fabric: '135 GSM Compact Poplin',
    meters: 180,
    defects: 0,
    astmScore: 4.1,
    grade: 'Pass (Grade A)',
  },
  {
    rollId: 'ROLL-SAV-2026-8807',
    date: '2026-12-04 17:50',
    unit: 'Knitting · CK-02',
    fabric: '200 GSM Pique Knit',
    meters: 140,
    defects: 1,
    astmScore: 9.4,
    grade: 'Pass (Grade A)',
  },
];
