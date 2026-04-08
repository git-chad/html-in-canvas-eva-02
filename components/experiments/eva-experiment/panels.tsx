import styles from "./index.module.css"
import type {
  GaugeMetric,
  LogEntry,
  StatusBlock,
  TelemetryMetric,
} from "./types"
import { formatTimestamp } from "./utils"
import {
  GlitchText,
  PsychographDisplay,
  SubjectBars,
  SyncChevrons,
  WaveformSpark,
} from "./widgets"

export function TopBar({ now }: { now: Date }) {
  return (
    <header className={`${styles.panel} ${styles.topBar}`}>
      <div className={styles.topMeta}>
        <span className={styles.systemId}>MAGI TACTICAL NETWORK / NODE 03</span>
        <span className={styles.pilotStamp}>
          PILOT ID: CLASSIFIED / UNIT-02 / ENTRY PLUG SEALED
        </span>
      </div>
      <div className={styles.topRight}>
        <span className={styles.alertDot} />
        <span className={styles.alertLabel}>LIVE TACTICAL SURFACE</span>
        <div className={styles.timerStack}>
          <span className={styles.timerTag}>
            INTERNAL / ACTIVE TIME REMAINING
          </span>
          <span className={styles.clock}>{formatTimestamp(now)}</span>
        </div>
      </div>
    </header>
  )
}

export function TelemetryPanel({
  telemetry,
  glitchTarget,
}: {
  telemetry: TelemetryMetric[]
  glitchTarget: string | null
}) {
  return (
    <section className={`${styles.panel} ${styles.leftPanel}`}>
      <div className={styles.panelHeader}>
        <h2 className={styles.panelTitle}>Telemetry Rails</h2>
        <span className={styles.panelCode}>HUD-L</span>
      </div>
      <div className={styles.telemetryColumn}>
        {telemetry.map((item) => {
          const ratio = item.id === "core" ? item.value / 4.4 : item.value

          return (
            <div className={styles.telemetryRow} key={item.id}>
              <div className={styles.telemetryMeta}>
                <span className={styles.telemetryLabel}>{item.label}</span>
                <span
                  className={`${styles.telemetryValue} ${
                    item.tone === "danger" ? styles.telemetryValueHot : ""
                  }`}
                >
                  <GlitchText active={glitchTarget === item.id}>
                    {`${item.value.toFixed(item.id === "core" ? 0 : 1)}${item.unit}`}
                  </GlitchText>
                </span>
              </div>
              <div className={styles.telemetryBar}>
                <div
                  className={styles.telemetryFill}
                  style={{ width: `${ratio}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
      <SubjectBars />
      <div className={`${styles.miniFrame} ${styles.pulseFrame}`}>
        <span className={styles.miniLabel}>STRUCTURAL TRACE</span>
        <WaveformSpark values={telemetry.map((item) => item.value)} />
      </div>
    </section>
  )
}

export function PrimaryDisplayPanel({
  designation,
  statusMessage,
  typedLength,
}: {
  designation: string
  statusMessage: string
  typedLength: number
}) {
  return (
    <section className={`${styles.panel} ${styles.centerPanel}`}>
      <div className={styles.panelHeader}>
        <h2 className={styles.panelTitle}>Primary Display</h2>
        <span className={styles.panelCode}>CTRL-C</span>
      </div>
      <div className={styles.centerContent}>
        <div className={styles.designationBlock}>
          <div className={styles.designationEyebrow}>
            TACTICAL HUD / INTERNAL DISPLAY
          </div>
          <div className={styles.designationValue}>SYNC {designation}%</div>
          <div className={styles.designationSubline}>
            CASPAR-2 / MELCHIOR-5 / BALTHASAR-1
          </div>
        </div>
        <PsychographDisplay />
        <div className={styles.typeLine}>
          <span className={styles.typePrefix}>STATUS</span>
          <span className={styles.typeMessage}>
            {statusMessage.slice(0, typedLength)}
            <span className={styles.cursor}>_</span>
          </span>
        </div>
        <div className={styles.codeStrip}>
          <span>AT-FIELD VECTOR 07</span>
          <span>RETICLE LOCK 93.2</span>
          <span>PHASE CHANNEL C</span>
        </div>
      </div>
    </section>
  )
}

export function CombatFeedPanel({
  logs,
  gauges,
  glitchTarget,
}: {
  logs: LogEntry[]
  gauges: GaugeMetric[]
  glitchTarget: string | null
}) {
  return (
    <section className={`${styles.panel} ${styles.rightPanel}`}>
      <div className={styles.panelHeader}>
        <h2 className={styles.panelTitle}>Combat Feed</h2>
        <span className={styles.panelCode}>HUD-R</span>
      </div>
      <div className={styles.logFeed}>
        {logs.map((entry) => (
          <div className={styles.logRow} key={entry.id}>
            <span className={styles.logTime}>{entry.timestamp}</span>
            <span className={styles.logText}>{entry.text}</span>
          </div>
        ))}
      </div>
      <div className={styles.gaugeStack}>
        {gauges.map((item) => (
          <div className={styles.gaugeCard} key={item.id}>
            <div className={styles.gaugeMeta}>
              <span>{item.label}</span>
              <span>
                <GlitchText active={glitchTarget === item.id}>
                  {item.value.toFixed(1)}
                </GlitchText>
              </span>
            </div>
            <div className={styles.gaugeTrack}>
              <div
                className={styles.gaugeFill}
                style={{ width: `${(item.value / item.max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <SyncChevrons />
    </section>
  )
}

export function StatusFooter({
  blocks,
  glitchTarget,
}: {
  blocks: StatusBlock[]
  glitchTarget: string | null
}) {
  return (
    <footer className={styles.bottomBar}>
      {blocks.map((item) => (
        <div className={styles.statusBlock} key={item.id}>
          <span className={styles.statusLabel}>{item.label}</span>
          <span className={styles.statusValue}>
            <GlitchText active={glitchTarget === item.id}>
              {item.value}
            </GlitchText>
          </span>
        </div>
      ))}
    </footer>
  )
}
