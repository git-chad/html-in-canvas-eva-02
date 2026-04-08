"use client"

import dynamic from "next/dynamic"

const EvaExperiment = dynamic(
  () => import("@/components/experiments/eva-experiment"),
  {
    ssr: false,
  }
)

export default function Home() {
  return <EvaExperiment />
}
