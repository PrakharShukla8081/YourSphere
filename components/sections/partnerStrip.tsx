"use client"

import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"

const SERVICES = [
  "Web Development",
  "App Development",
  "Customer CRM",
  "ERP Software",
  "Cloud Solutions",
  "Digital Marketing",
]

const BASE_STRIP = SERVICES.map((label) => ({ type: "text" as const, label }))
// Triple for guaranteed no-gap loop
const ITEMS = [...BASE_STRIP, ...BASE_STRIP, ...BASE_STRIP]

export function PartnerStrip() {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    // Wait one frame so layout is complete and offsetWidth is accurate
    const raf = requestAnimationFrame(() => {
      const totalW = track.scrollWidth
      const oneSetW = totalW / 3 // width of one set of items

      // Start at 0, animate to -oneSetW, then instantly reset — perfect loop
      const tween = gsap.fromTo(
        track,
        { x: 0 },
        {
          x: -oneSetW,
          duration: 26,
          ease: "none",
          repeat: -1,
          modifiers: {
            x: (x) => {
              const val = parseFloat(x)
              // Wrap: when we reach -oneSetW, snap back to 0
              return (((val % oneSetW) - oneSetW) % oneSetW) + "px"
            },
          },
        }
      )

      // Subtle breathing opacity for service text pills
      const pills = track.querySelectorAll<HTMLElement>(".partner-pill")
      pills.forEach((pill, i) => {
        gsap.to(pill, {
          opacity: 1,
          duration: 1.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: (i % SERVICES.length) * 0.25,
        })
      })

      return () => tween.kill()
    })

    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      className="relative z-10 h-[110px] shrink-0 overflow-hidden flex items-center"
      style={{
        background: "linear-gradient(90deg, var(--primary) 0%, var(--accent) 50%, var(--primary) 100%)",
      }}
    >
      {/* Vignette edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
        style={{ background: "linear-gradient(to right, var(--primary), transparent)" }} />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
        style={{ background: "linear-gradient(to left, var(--primary), transparent)" }} />

      {/* Track */}
      <div className="w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex items-center will-change-transform"
          style={{ width: "max-content", gap: "72px" }}
        >
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className="shrink-0 flex items-center justify-center"
              style={{ height: 110 }}
            >
              <span
                className="partner-pill whitespace-nowrap text-white text-[15px] sm:text-[17px] font-semibold tracking-[0.04em] uppercase opacity-70 select-none"
                style={{ textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}