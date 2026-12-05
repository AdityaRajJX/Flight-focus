import { useEffect, useRef, useState } from 'react'
import { MAX_CABIN_GAIN, CABIN_VOLUME_KEY, readStoredCabinVolume } from '../lib/theme'

export function useCabinAudio() {
  const [isCabinNoiseOn, setIsCabinNoiseOn] = useState(false)
  const [cabinVolume, setCabinVolume] = useState(readStoredCabinVolume)
  const audioContextRef = useRef<AudioContext | null>(null)
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null)
  const gainNodeRef = useRef<GainNode | null>(null)

  useEffect(() => {
    if (isCabinNoiseOn) return
    if (noiseNodeRef.current) {
      try {
        noiseNodeRef.current.stop()
      } catch {
        /* already stopped */
      }
      noiseNodeRef.current.disconnect()
      noiseNodeRef.current = null
    }
  }, [isCabinNoiseOn])

  useEffect(() => {
    if (!gainNodeRef.current) return
    gainNodeRef.current.gain.value = (cabinVolume / 100) * MAX_CABIN_GAIN
  }, [cabinVolume])

  useEffect(() => {
    return () => {
      if (noiseNodeRef.current) {
        try {
          noiseNodeRef.current.stop()
        } catch {
          /* already stopped */
        }
        noiseNodeRef.current.disconnect()
        noiseNodeRef.current = null
      }
      if (audioContextRef.current) {
        void audioContextRef.current.close().catch(() => {
          /* ignore */
        })
        audioContextRef.current = null
      }
      gainNodeRef.current = null
    }
  }, [])

  const setCabinVolumePersist = (value: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(value)))
    setCabinVolume(clamped)
    try {
      localStorage.setItem(CABIN_VOLUME_KEY, String(clamped))
    } catch {
      /* ignore */
    }
  }

  const startCabinNoise = async () => {
    if (isCabinNoiseOn) return

    const context = audioContextRef.current ?? new AudioContext()
    audioContextRef.current = context

    if (context.state === 'suspended') {
      await context.resume()
    }

    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate)
    const data = buffer.getChannelData(0)
    for (let index = 0; index < data.length; index += 1) {
      data[index] = (Math.random() * 2 - 1) * 0.65
    }

    const source = context.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const lowPass = context.createBiquadFilter()
    lowPass.type = 'lowpass'
    lowPass.frequency.value = 620

    const gain = gainNodeRef.current ?? context.createGain()
    gainNodeRef.current = gain
    gain.gain.value = (cabinVolume / 100) * MAX_CABIN_GAIN

    source.connect(lowPass)
    lowPass.connect(gain)
    gain.connect(context.destination)
    source.start()
    noiseNodeRef.current = source
    setIsCabinNoiseOn(true)
  }

  const stopCabinNoise = () => {
    if (!noiseNodeRef.current) {
      setIsCabinNoiseOn(false)
      return
    }
    try {
      noiseNodeRef.current.stop()
    } catch {
      /* already stopped */
    }
    noiseNodeRef.current.disconnect()
    noiseNodeRef.current = null
    setIsCabinNoiseOn(false)
  }

  /** Soft two-tone chime for landed completion (independent of cabin loop). */
  const playLandedChime = async () => {
    try {
      const context = audioContextRef.current ?? new AudioContext()
      audioContextRef.current = context
      if (context.state === 'suspended') await context.resume()

      const now = context.currentTime
      const cabinGain = gainNodeRef.current
      if (cabinGain) {
        const current = cabinGain.gain.value
        cabinGain.gain.cancelScheduledValues(now)
        cabinGain.gain.setValueAtTime(current, now)
        cabinGain.gain.linearRampToValueAtTime(current * 0.25, now + 0.05)
        cabinGain.gain.linearRampToValueAtTime(current, now + 0.85)
      }

      const master = context.createGain()
      master.gain.value = 0.12
      master.connect(context.destination)

      const tones = [
        { freq: 523.25, start: 0, dur: 0.28 },
        { freq: 659.25, start: 0.18, dur: 0.42 },
      ]

      for (const tone of tones) {
        const osc = context.createOscillator()
        const env = context.createGain()
        osc.type = 'sine'
        osc.frequency.value = tone.freq
        env.gain.setValueAtTime(0, now + tone.start)
        env.gain.linearRampToValueAtTime(1, now + tone.start + 0.04)
        env.gain.exponentialRampToValueAtTime(0.001, now + tone.start + tone.dur)
        osc.connect(env)
        env.connect(master)
        osc.start(now + tone.start)
        osc.stop(now + tone.start + tone.dur + 0.05)
      }
    } catch {
      /* autoplay / unsupported — silent fail */
    }
  }

  return {
    isCabinNoiseOn,
    cabinVolume,
    setCabinVolumePersist,
    startCabinNoise,
    stopCabinNoise,
    playLandedChime,
  }
}
