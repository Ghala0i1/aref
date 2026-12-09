import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Basket } from '../components/Basket.tsx'
import { medications, searchMedications } from '../data/medications.ts'
import { useWasfati } from '../context/WasfatiProvider.tsx'
import { useI18n } from '../i18n/LanguageProvider.tsx'

interface Detector {
  detect: (source: HTMLVideoElement) => Promise<Array<{ rawValue: string }>>
}

function BarcodeBox({ onCode }: { onCode: (code: string) => void }) {
  const { lang, m } = useI18n()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [live, setLive] = useState(false)
  const [note, setNote] = useState<string | null>(null)

  useEffect(() => {
    if (!live) return
    const video = videoRef.current
    let stopped = false
    let stream: MediaStream | null = null

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        if (!video || stopped) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }
        video.srcObject = stream
        await video.play()
        const Ctor = (window as unknown as { BarcodeDetector?: new (options?: { formats: string[] }) => Detector }).BarcodeDetector
        if (!Ctor) {
          setNote(m.wasfati.cameraDenied)
          return
        }
        const detector = new Ctor({ formats: ['ean_13', 'ean_8', 'code_128', 'qr_code', 'upc_a', 'upc_e'] })
        const scan = async () => {
          if (stopped || !video) return
          try {
            const found = await detector.detect(video)
            const value = found[0]?.rawValue
            if (value) {
              onCode(value)
              setLive(false)
              return
            }
          } catch {
            /* wait for the next frame */
          }
          if (!stopped) window.requestAnimationFrame(() => void scan())
        }
        void scan()
      } catch {
        setNote(m.wasfati.cameraDenied)
        setLive(false)
      }
    }

    void start()
    return () => {
      stopped = true
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [live, m.wasfati.cameraDenied, onCode])

  return (
    <div className="soft-card p-5 sm:p-6">
      <p className="text-sm font-bold text-pharma">02</p>
      <h2 className="mt-1 text-xl font-bold">{m.wasfati.stepBarcode}</h2>
      <p className="mt-2 text-ink-soft">{m.wasfati.barcodeLead}</p>
      <button
        type="button"
        onClick={() => {
          setNote(null)
          setLive((value) => !value)
        }}
        className="press mt-4 min-h-12 rounded-2xl bg-pharma-dark px-5 font-bold text-white"
      >
        {live ? m.wasfati.stopCamera : m.wasfati.openCamera}
      </button>
      {live && (
        <div className="relative mt-4 overflow-hidden rounded-3xl bg-ink">
          <video ref={videoRef} className="aspect-video w-full object-cover" muted playsInline />
          <span className="scan-line pointer-events-none absolute inset-x-8 h-0.5 bg-pharma" />
        </div>
      )}
      {note && <p className="mt-3 text-sm leading-7 text-ink-soft">{note}</p>}
      <p className="mt-5 text-sm font-bold text-ink">{m.wasfati.sampleCodes}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {medications.slice(0, 6).map((item) => (
          <button
            key={item.barcode}
            type="button"
            onClick={() => onCode(item.barcode)}
            className="min-h-11 rounded-2xl border border-line bg-mist px-3 text-start text-sm hover:border-pharma"
          >
            <span className="block font-bold">{item.trade[lang]}</span>
            <span className="font-mono text-xs text-ink-soft">{item.barcode}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function WasfatiPage() {
  const { lang, m } = useI18n()
  const { add } = useWasfati()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [codeNote, setCodeNote] = useState<string | null>(null)
  const matches = searchMedications(query)

  function openDrug(id: string) {
    add(id)
    navigate(`/wasfati/result/${id}`)
  }

  function onCode(code: string) {
    const found = medications.find((item) => item.barcode === code.replace(/\s/g, ''))
    if (!found) {
      setCodeNote(m.wasfati.notFoundCode)
      return
    }
    setCodeNote(`${m.wasfati.detected}: ${found.trade[lang]}`)
    openDrug(found.id)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-bold text-pharma">{m.common.demo}</p>
      <h1 className="mt-2 text-4xl font-bold">{m.wasfati.title}</h1>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-ink-soft">{m.wasfati.lead}</p>
      <p className="mt-4 max-w-3xl rounded-2xl bg-pharma-light px-4 py-3 text-sm leading-7 text-pharma-deep">{m.wasfati.demoNote}</p>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-5">
          <section className="soft-card p-5 sm:p-6">
            <p className="text-sm font-bold text-pharma">01</p>
            <h2 className="mt-1 text-xl font-bold">{m.wasfati.stepSearch}</h2>
            <label className="mt-4 block">
              <span className="sr-only">{m.wasfati.placeholder}</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={m.wasfati.placeholder}
                className="min-h-14 w-full rounded-2xl border border-line bg-mist px-4 text-lg outline-none focus:border-pharma"
              />
            </label>
            <p className="mt-3 text-sm text-ink-soft">{query.trim() ? m.wasfati.suggestions : m.wasfati.emptyHint}</p>
            {query.trim() && matches.length === 0 && <p className="mt-3 text-ink-soft">{m.wasfati.noResults}</p>}
            {matches.length > 0 && (
              <ul className="mt-3 overflow-hidden rounded-2xl border border-line">
                {matches.map((item) => (
                  <li key={item.id}>
                    <button type="button" onClick={() => openDrug(item.id)} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start hover:bg-pharma-mist">
                      <span>
                        <span className="block font-bold">{item.trade[lang]}</span>
                        <span className="text-sm text-ink-soft">{item.scientific[lang]}</span>
                      </span>
                      <span className="text-sm font-semibold text-pharma">{item.form[lang]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <BarcodeBox onCode={onCode} />
          {codeNote && <p className="text-sm font-semibold text-pharma-dark">{codeNote}</p>}
          <section className="rounded-[28px] border border-dashed border-pharma/40 bg-pharma-mist px-5 py-4">
            <p className="text-sm font-bold text-pharma">03</p>
            <h2 className="mt-1 text-xl font-bold">{m.wasfati.stepMulti}</h2>
            <p className="mt-2 text-ink-soft">{m.wasfati.needSecond}</p>
          </section>
        </div>
        <Basket />
      </div>
    </div>
  )
}
