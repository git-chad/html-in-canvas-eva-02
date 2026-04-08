import type {
  GaugeMetric,
  LogEntry,
  StatusBlock,
  TelemetryMetric,
} from "./types"

export const STATUS_MESSAGES = [
  "SYNCHRONIZATION NOMINAL",
  "PATTERN BLUE DETECTED",
  "AT-FIELD ACTIVE",
  "LINK ESTABLISHED",
]

export const LOG_EVENTS = [
  "HOSTILE CONTACT VECTOR UPDATED",
  "PATTERN SHIFT RESOLVED ON RING C",
  "UMBILICAL LOAD REDISTRIBUTED",
  "ENTRY PLUG PRESSURE SEALED",
  "MAGI NODE CONSENSUS RETURNED",
  "FORWARD BARRIER PHASE STABILIZED",
  "TACTICAL RETICLE TRACKING NEW ARC",
  "THERMAL BLEED ROUTED TO PORT BANK",
]

export const GLITCH_CHARS = ["▓", "░", "▒", "▓", "▒", "░"]

export const SUBJECT_CODES = ["00", "01", "02"]
export const SUBJECT_BAR_IDS = [
  "bar-00",
  "bar-01",
  "bar-02",
  "bar-03",
  "bar-04",
  "bar-05",
  "bar-06",
  "bar-07",
  "bar-08",
  "bar-09",
  "bar-10",
  "bar-11",
  "bar-12",
  "bar-13",
  "bar-14",
  "bar-15",
  "bar-16",
  "bar-17",
]

export const LEFT_CHEVRON_CODES = [
  "MT-01353",
  "MT-01354",
  "MT-01355",
  "MT-01356",
  "MT-01357",
  "MT-01358",
]

export const RIGHT_CHEVRON_CODES = [
  "MT-2353",
  "MT-2354",
  "MT-2355",
  "MT-2356",
  "MT-2357",
  "MT-2358",
]

export function createInitialTelemetry(): TelemetryMetric[] {
  return [
    { id: "sync", label: "SYNC RATIO", value: 72.4, unit: "%" },
    { id: "bridge", label: "NEURAL BRIDGE", value: 68.1, unit: "%" },
    { id: "core", label: "CORE TEMP", value: 401, unit: "K", tone: "danger" },
    { id: "umbilical", label: "UMBILICAL STATUS", value: 91.2, unit: "%" },
    { id: "armor", label: "ARMOR INTEGRITY", value: 84.6, unit: "%" },
  ]
}

export function createInitialGauges(): GaugeMetric[] {
  return [
    { id: "caspar", label: "CASPAR-2", value: 86, max: 100 },
    { id: "melchior", label: "MELCHIOR-5", value: 78, max: 100 },
    { id: "balthasar", label: "BALTHASAR-1", value: 82, max: 100 },
  ]
}

export function createInitialBlocks(): StatusBlock[] {
  return [
    { id: "pilot", label: "PILOT ID", value: "CLASSIFIED" },
    { id: "unit", label: "PLATFORM", value: "UNIT-02" },
    { id: "seal", label: "ENTRY PLUG", value: "SEALED" },
    { id: "field", label: "AT-FIELD", value: "ACTIVE" },
    { id: "uplink", label: "UPLINK", value: "STABLE" },
  ]
}

export function createInitialLogs(): LogEntry[] {
  return [
    { id: 1, timestamp: "23:14:09.10", text: "TACTICAL NETWORK INITIALIZED" },
    {
      id: 2,
      timestamp: "23:14:10.24",
      text: "NODE 03 ACCEPTING LIVE TELEMETRY",
    },
    {
      id: 3,
      timestamp: "23:14:12.03",
      text: "FORWARD SENSORS REPORT CLEAN VECTOR",
    },
    { id: 4, timestamp: "23:14:13.66", text: "EVA PLATFORM LINK ESTABLISHED" },
  ]
}
