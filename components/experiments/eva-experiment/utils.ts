import { GLITCH_CHARS } from "./data"

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

export function formatTimestamp(date: Date) {
  const parts = [date.getHours(), date.getMinutes(), date.getSeconds()].map(
    (value) => value.toString().padStart(2, "0")
  )
  const centiseconds = Math.floor(date.getMilliseconds() / 10)
    .toString()
    .padStart(2, "0")
  return `${parts.join(":")}.${centiseconds}`
}

export function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min)
}

export function jitter(value: number, amount: number, min: number, max: number) {
  return clamp(value + randomBetween(-amount, amount), min, max)
}

export function corruptText(value: string) {
  return value
    .split("")
    .map((char, index) =>
      char === " " ? " " : GLITCH_CHARS[index % GLITCH_CHARS.length]
    )
    .join("")
}
