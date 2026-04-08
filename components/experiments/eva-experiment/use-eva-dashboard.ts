"use client"

import { startTransition, useEffect, useRef, useState } from "react"
import {
  createInitialBlocks,
  createInitialGauges,
  createInitialLogs,
  createInitialTelemetry,
  LOG_EVENTS,
  STATUS_MESSAGES,
} from "./data"
import type {
  GaugeMetric,
  LogEntry,
  StatusBlock,
  TelemetryMetric,
} from "./types"
import { formatTimestamp, jitter } from "./utils"

type EvaDashboardState = {
  now: Date
  telemetry: TelemetryMetric[]
  gauges: GaugeMetric[]
  blocks: StatusBlock[]
  logs: LogEntry[]
  statusMessage: string
  typedLength: number
  glitchTarget: string | null
  designation: string
}

export function useEvaDashboard(): EvaDashboardState {
  const [now, setNow] = useState(() => new Date())
  const [telemetry, setTelemetry] = useState(createInitialTelemetry)
  const [gauges, setGauges] = useState(createInitialGauges)
  const [blocks, setBlocks] = useState(createInitialBlocks)
  const [logs, setLogs] = useState(createInitialLogs)
  const [statusIndex, setStatusIndex] = useState(0)
  const [typedLength, setTypedLength] = useState(0)
  const [glitchTarget, setGlitchTarget] = useState<string | null>(null)
  const logIdRef = useRef(5)

  const statusMessage =
    STATUS_MESSAGES[statusIndex] ?? "SYNCHRONIZATION NOMINAL"
  const designation =
    telemetry.find((item) => item.id === "sync")?.value.toFixed(1) ?? "72.4"

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date())
    }, 100)

    return () => {
      window.clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      startTransition(() => {
        setTelemetry((current) =>
          current.map((item) => {
            if (item.id === "core") {
              return { ...item, value: jitter(item.value, 8, 372, 438) }
            }

            return { ...item, value: jitter(item.value, 5.5, 42, 99.8) }
          })
        )

        setGauges((current) =>
          current.map((item) => ({
            ...item,
            value: jitter(item.value, 5, 46, 99),
          }))
        )

        setBlocks((current) =>
          current.map((item) => {
            if (item.id === "uplink") {
              return {
                ...item,
                value: Math.random() > 0.12 ? "STABLE" : "REROUTING",
              }
            }

            if (item.id === "field") {
              return {
                ...item,
                value: Math.random() > 0.16 ? "ACTIVE" : "HARDENING",
              }
            }

            return item
          })
        )
      })
    }, 80)

    return () => {
      window.clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    if (typedLength >= statusMessage.length) {
      const hold = window.setTimeout(() => {
        setTypedLength(0)
        setStatusIndex((current) => (current + 1) % STATUS_MESSAGES.length)
      }, 400)

      return () => {
        window.clearTimeout(hold)
      }
    }

    const interval = window.setInterval(() => {
      setTypedLength((current) => Math.min(current + 1, statusMessage.length))
    }, 18)

    return () => {
      window.clearInterval(interval)
    }
  }, [statusMessage, typedLength])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLogs((current) => {
        const nextId = logIdRef.current++
        const nextEvent =
          LOG_EVENTS[Math.floor(Math.random() * LOG_EVENTS.length)] ??
          "TACTICAL EVENT RECEIVED"

        return [
          {
            id: nextId,
            timestamp: formatTimestamp(new Date()),
            text: nextEvent,
          },
          ...current,
        ].slice(0, 7)
      })
    }, 750)

    return () => {
      window.clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      const targets = [
        "sync",
        "bridge",
        "core",
        "uplink",
        "field",
        "caspar",
        "balthasar",
      ]
      const target = targets[Math.floor(Math.random() * targets.length)] ?? null

      setGlitchTarget(target)

      const timeout = window.setTimeout(() => {
        setGlitchTarget((current) => (current === target ? null : current))
      }, 45)

      return () => {
        window.clearTimeout(timeout)
      }
    }, 600)

    return () => {
      window.clearInterval(interval)
    }
  }, [])

  return {
    now,
    telemetry,
    gauges,
    blocks,
    logs,
    statusMessage,
    typedLength,
    glitchTarget,
    designation,
  }
}
