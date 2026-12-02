/** Absolute elapsed seconds keep a delayed frame on the same musical timeline. */
export const MIN_BPM = 40
export const MAX_BPM = 180
export const STEP_BPM = 5
export const START_BPM = 90

export class BeatClock {
  bpm: number = START_BPM
  private originSeconds: number
  private originBeats = 0

  constructor(seconds: number) {
    this.originSeconds = seconds
  }

  private beatsAt(seconds: number): number {
    return this.originBeats + Math.max(0, seconds - this.originSeconds) * this.bpm / 60
  }

  changeTempo(steps: number, seconds: number): void {
    const next = Math.min(MAX_BPM, Math.max(MIN_BPM, this.bpm + steps * STEP_BPM))
    if (next === this.bpm) return
    this.originBeats = this.beatsAt(seconds)
    this.originSeconds = seconds
    this.bpm = next
  }

  startCountIn(seconds: number): void {
    if (this.sample(seconds).countIn > 0) return
    this.originSeconds = seconds
    this.originBeats = -2
  }

  sample(seconds: number) {
    const beats = this.beatsAt(seconds)
    // Subtracting the start timestamp can put an exact boundary just below an integer.
    const nearest = Math.round(beats)
    const snapped = Math.abs(nearest - beats) < 1e-10 ? nearest : beats
    const whole = Math.floor(snapped)
    const current = (whole % 4 + 4) % 4
    const countIn = Math.max(0, -whole)
    return { current, countIn, next: countIn ? 0 : (current + 1) % 4, phase: snapped - whole, bpm: this.bpm }
  }
}

// Positions are in centimetres from the center of the orbit, clockwise from the top.
export const SITES = [[0, 6, 0], [11, 0, 1], [0, -6, 2], [-11, 0, 1]]

export function beadAt(current: number, phase: number) {
  const from = SITES[current]
  const to = SITES[(current + 1) % 4]
  const lift = Math.sin(Math.PI * phase)
  return {
    x: from[0] + (to[0] - from[0]) * phase,
    y: from[1] + (to[1] - from[1]) * phase + 1.3 * lift,
    z: from[2] + (to[2] - from[2]) * phase + 3.2 * lift
  }
}
