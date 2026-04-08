"use client"

import { HtmlInCanvasSurface } from "./html-in-canvas-surface"
import styles from "./index.module.css"
import {
  CombatFeedPanel,
  PrimaryDisplayPanel,
  StatusFooter,
  TelemetryPanel,
  TopBar,
} from "./panels"
import { useEvaDashboard } from "./use-eva-dashboard"

export default function EvaExperiment() {
  const {
    now,
    telemetry,
    gauges,
    blocks,
    logs,
    statusMessage,
    typedLength,
    glitchTarget,
    designation,
  } = useEvaDashboard()

  return (
    <div className={styles.screen}>
      <HtmlInCanvasSurface>
        <div className={styles.ui}>
          <TopBar now={now} />

          <main className={styles.mainGrid}>
            <TelemetryPanel
              telemetry={telemetry}
              glitchTarget={glitchTarget}
            />
            <PrimaryDisplayPanel
              designation={designation}
              statusMessage={statusMessage}
              typedLength={typedLength}
            />
            <CombatFeedPanel
              logs={logs}
              gauges={gauges}
              glitchTarget={glitchTarget}
            />
          </main>

          <StatusFooter blocks={blocks} glitchTarget={glitchTarget} />
        </div>
      </HtmlInCanvasSurface>
    </div>
  )
}
