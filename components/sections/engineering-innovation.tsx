"use client"

import { useEffect, useRef } from "react"
import { ArrowRight } from "lucide-react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

const capabilities = [
  { label: "Software Engineering", icon: "M3 5h18M3 10h18M3 15h10" },
  { label: "Cloud Modernization",  icon: "M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" },
  { label: "AI Automation",        icon: "M12 2a10 10 0 100 20A10 10 0 0012 2zm0 14v-4m0-4h.01" },
  // { label: "Cybersecurity",        icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
]

export function EngineeringInnovation() {
  const sectionRef  = useRef<HTMLDivElement>(null)
  const leftRef     = useRef<HTMLDivElement>(null)
  const cardsRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Timeline: left side sweeps in from left ────────────────────────────
      const tlLeft = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      })

      tlLeft
        .fromTo(
          leftRef.current,
          { opacity: 0, x: -60 },
          { opacity: 1, x: 0, duration: 1.0, ease: "expo.out" }
        )
        .fromTo(
          ".eng-h2",
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "power4.out" },
          0.1
        )
        .fromTo(
          ".eng-body",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: "power3.out" },
          0.3
        )

      // ── Capability cards: depth pop with stagger ───────────────────────────
      const cards = cardsRef.current?.querySelectorAll(".cap-card")
      if (cards?.length) {
        gsap.set(cards, {
          opacity: 0, y: 80, scale: 0.82,
          rotateX: 12, transformPerspective: 1000, transformOrigin: "center top",
        })

        gsap.to(cards, {
          opacity: 1, y: 0, scale: 1, rotateX: 0,
          duration: 0.8, stagger: 0.1, ease: "back.out(2)",
          clearProps: "rotateX,transformPerspective,transformOrigin",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        })

        // Hover
        cards.forEach((card) => {
          const el = card as HTMLElement
          el.addEventListener("mouseenter", () =>
            gsap.to(el, { y: -6, scale: 1.04, duration: 0.35, ease: "power2.out" })
          )
          el.addEventListener("mouseleave", () =>
            gsap.to(el, { y: 0, scale: 1, duration: 0.35, ease: "power2.inOut" })
          )
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-14 sm:py-20 lg:py-28 bg-[var(--bg1)] overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12">

        {/* Top label row */}
        <div className="flex items-center justify-between mb-10 lg:mb-2">
          <div className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 9h3M12 9h3M9 3v3M9 12v3" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round"/>
              <circle cx="9" cy="9" r="2.2" fill="var(--primary)"/>
            </svg>
            <span className="text-[var(--primary)] text-[13px] font-semibold tracking-widest uppercase">About yourSphere</span>
          </div>
          <a href="#" className="hidden sm:flex items-center gap-2 text-[var(--primary)] font-semibold text-[14px] hover:gap-3 transition-all duration-200">
            See More <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Content - full width */}
        <div ref={leftRef} className="max-w-4xl">
            <h2 className="eng-h2 text-[32px] sm:text-[40px] lg:text-[48px] font-extrabold text-[var(--text)] leading-[1.08] tracking-[-1.5px] mb-2">
              ENGINEERING INNOVATION
            </h2>
            <h2 className="eng-h2 text-[32px] sm:text-[40px] lg:text-[48px] font-extrabold text-[var(--primary)] leading-[1.08] tracking-[-1.5px] mb-6">
              SINCE 2020
            </h2>

            <p className="eng-body text-[var(--text)] text-[15px] sm:text-[16px] font-semibold leading-[1.8] mb-4">
              yourSphere has evolved from an IT services provider into an engineering-led AI and technology consulting
              company delivering scalable digital transformation solutions for startups, SMBs, and enterprises worldwide.
            </p>
            <p className="eng-body text-[var(--muted)] text-[15px] sm:text-[16px] leading-[1.8] mb-10">
              Our teams specialize in software engineering, cloud modernization, AI automation, Machine Learning (ML),
              Large Language Models (LLM), digital products, and enterprise technology strategy.
            </p>

            {/* Capability cards 2×2 */}
            <div ref={cardsRef} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {capabilities.map((c) => (
                <div
                  key={c.label}
                  className="cap-card flex flex-col items-center gap-3 p-5 rounded-xl border border-[rgba(var(--primary-rgb),0.2)] bg-[var(--bg2)] hover:border-[var(--primary)]/30 hover:shadow-sm transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                    <path d={c.icon} />
                  </svg>
                  <span className="text-[var(--text)] text-[13px] font-semibold leading-tight text-center">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
      </div>
    </section>
  )
}