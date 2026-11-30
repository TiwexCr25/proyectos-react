const SOUND_NOTES = {
  move: [[220, 0.045, 'triangle', 0]],
  bump: [[105, 0.09, 'square', 0]],
  jump: [[260, 0.09, 'triangle', 0], [390, 0.12, 'sine', 0.04]],
  fall: [[145, 0.12, 'triangle', 0]],
  land: [[115, 0.07, 'square', 0]],
  hit: [[185, 0.07, 'square', 0]],
  break: [[330, 0.08, 'triangle', 0], [494, 0.12, 'sine', 0.055]],
  surface: [[440, 0.1, 'triangle', 0], [587, 0.12, 'sine', 0.08]],
  upgrade: [[440, 0.1, 'triangle', 0], [587, 0.12, 'triangle', 0.08], [740, 0.16, 'sine', 0.16]],
  denied: [[180, 0.08, 'sawtooth', 0], [130, 0.11, 'sawtooth', 0.08]],
  ui: [[390, 0.055, 'sine', 0]],
}

let audioContext

export function playSound(action, enabled = true) {
  if (!enabled || typeof window === 'undefined') return

  const AudioContext = window.AudioContext
  if (!AudioContext) return

  audioContext ??= new AudioContext()
  const now = audioContext.currentTime

  for (const [frequency, duration, waveform, delay] of SOUND_NOTES[action] || []) {
    const oscillator = audioContext.createOscillator()
    const gain = audioContext.createGain()
    const start = now + delay
    const end = start + duration

    oscillator.type = waveform
    oscillator.frequency.setValueAtTime(frequency, start)
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(0.045, start + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, end)
    oscillator.connect(gain)
    gain.connect(audioContext.destination)
    oscillator.start(start)
    oscillator.stop(end + 0.01)
  }
}
