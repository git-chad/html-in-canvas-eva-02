import {
  LEFT_CHEVRON_CODES,
  RIGHT_CHEVRON_CODES,
  SUBJECT_BAR_IDS,
  SUBJECT_CODES,
} from "./data"
import styles from "./index.module.css"
import { corruptText } from "./utils"

export function GlitchText({
  active,
  children,
}: {
  active: boolean
  children: string
}) {
  return <>{active ? corruptText(children) : children}</>
}

export function WaveformSpark({ values }: { values: number[] }) {
  const max = Math.max(...values, 1)
  const path = values
    .map((value, index) => {
      const x = (index / Math.max(values.length - 1, 1)) * 100
      const y = 100 - (value / max) * 100
      return `${index === 0 ? "M" : "L"} ${x} ${y}`
    })
    .join(" ")

  return (
    <svg
      className={styles.sparkSvg}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={path} className={styles.sparkLine} />
    </svg>
  )
}

export function PsychographDisplay() {
  return (
    <div className={styles.psychographFrame} aria-hidden="true">
      <div className={styles.psychographBadge}>
        PSYCHOGRAPHIC DISPLAY / PHASE 4 / LINK A
      </div>
      <svg
        className={styles.psychographSvg}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g className={styles.psychographGrid}>
          {[10, 18, 26, 34, 42, 50, 58, 66, 74, 82].map((step) => (
            <g key={step}>
              <line x1={step} y1="4" x2={step} y2="96" />
              <line x1="4" y1={step} x2="96" y2={step} />
            </g>
          ))}
        </g>
        <g className={styles.psychographMotionA}>
          <path
            d="M8 92 C16 88, 18 72, 24 40 S34 12, 42 10"
            className={`${styles.psychographTrace} ${styles.psychographTraceA}`}
          />
        </g>
        <g className={styles.psychographMotionB}>
          <path
            d="M10 90 C18 84, 20 66, 28 34 S38 10, 44 14"
            className={`${styles.psychographTrace} ${styles.psychographTraceB}`}
          />
        </g>
        <g className={styles.psychographMotionC}>
          <path
            d="M42 10 C46 18, 38 28, 47 38 S57 62, 46 74 S38 94, 50 92"
            className={`${styles.psychographTrace} ${styles.psychographTraceC}`}
          />
        </g>
        <g className={styles.psychographMotionD}>
          <path
            d="M48 12 C56 24, 44 40, 58 52 S70 72, 47 88"
            className={`${styles.psychographTrace} ${styles.psychographTraceD}`}
          />
        </g>
        <g className={styles.psychographMotionE}>
          <path
            d="M50 10 C64 22, 55 35, 70 42 S80 56, 74 64 S83 78, 90 92"
            className={`${styles.psychographTrace} ${styles.psychographTraceE}`}
          />
        </g>
        <g className={styles.psychographMotionF}>
          <path
            d="M52 10 C68 20, 60 32, 77 40 S89 62, 80 72 S90 84, 94 91"
            className={`${styles.psychographTrace} ${styles.psychographTraceF}`}
          />
        </g>
        <g className={styles.psychographMotionAuxA}>
          <path
            d="M40 12 C44 46, 42 62, 46 90"
            className={`${styles.psychographAux} ${styles.psychographAuxA}`}
          />
        </g>
        <g className={styles.psychographMotionAuxB}>
          <path
            d="M55 16 C58 42, 52 66, 60 92"
            className={`${styles.psychographAux} ${styles.psychographAuxB}`}
          />
        </g>
        <g className={styles.psychographMotionAuxC}>
          <path
            d="M46 14 C46 34, 50 54, 52 90"
            className={`${styles.psychographAux} ${styles.psychographAuxC}`}
          />
        </g>
      </svg>
      <div className={styles.psychographLegend}>
        <span>SUBJECT VECTOR / CASPAR</span>
        <span>PILOT ID / CLASSIFIED</span>
      </div>
    </div>
  )
}

export function SubjectBars() {
  return (
    <div className={styles.subjectPanel} aria-hidden="true">
      {SUBJECT_CODES.map((subject, index) => (
        <div className={styles.subjectRow} key={subject}>
          <div className={styles.subjectLabelBlock}>
            <span className={styles.subjectTag}>SUBJECT</span>
            <span className={styles.subjectCode}>{subject}</span>
          </div>
          <div className={styles.subjectBars}>
            {SUBJECT_BAR_IDS.map((barId, barIndex) => (
              <span
                key={`${subject}-${barId}`}
                className={styles.subjectBar}
                style={{
                  opacity: 1 - barIndex * 0.03,
                  animationDelay: `${index * 55 + barIndex * 18}ms`,
                  background:
                    index === 2
                      ? `linear-gradient(180deg, #8ee7ff, ${barIndex > 13 ? "#ff2b5b" : "#2255ff"})`
                      : `linear-gradient(180deg, #a5f4ff, ${barIndex > 12 ? "#1f2dff" : "#47b6ff"})`,
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function SyncChevrons() {
  return (
    <div className={styles.chevronField} aria-hidden="true">
      <div className={styles.chevronColumn}>
        {LEFT_CHEVRON_CODES.map((code) => (
          <div key={code} className={`${styles.chevron} ${styles.chevronCool}`}>
            <span>{code}</span>
          </div>
        ))}
      </div>
      <div className={styles.chevronDivider}>SYNC BORDER-LINE</div>
      <div className={styles.chevronColumn}>
        {RIGHT_CHEVRON_CODES.map((code) => (
          <div key={code} className={`${styles.chevron} ${styles.chevronHot}`}>
            <span>{code}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
