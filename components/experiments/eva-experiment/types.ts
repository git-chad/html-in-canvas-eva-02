export type TelemetryMetric = {
  id: string
  label: string
  value: number
  unit: string
  tone?: "normal" | "danger"
}

export type GaugeMetric = {
  id: string
  label: string
  value: number
  max: number
}

export type StatusBlock = {
  id: string
  label: string
  value: string
}

export type LogEntry = {
  id: number
  timestamp: string
  text: string
}
