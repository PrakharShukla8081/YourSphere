"use client"

import { useEffect, useRef, useState } from "react"
import { Rocket, Star, Award, ArrowDown } from "lucide-react"
import { gsap } from "@/lib/gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { PartnerStrip } from "./partnerStrip"

gsap.registerPlugin(ScrollTrigger)

const HERO_CONTENT = {
  badge: "Digital Excellence",
  headline: [
    "Transform Your Vision",
    "Into Digital Reality",
  ],
  subheadline:
    "We craft innovative digital solutions that drive growth, enhance efficiency, and create lasting impact for forward-thinking businesses worldwide.",
  cta: "Start Your Journey",
  ctaSecondary: "Explore Our Work",
  stats: [
    { value: 500, suffix: "+", label: "Projects Delivered", icon: Rocket },
    { value: 98, suffix: "%", label: "Client Satisfaction", icon: Star },
    { value: 15, suffix: "+", label: "Years Experience", icon: Award },
  ],
  watermark: "EXCELLENCE",
}

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const orb1Ref = useRef<HTMLDivElement>(null)
  const orb2Ref = useRef<HTMLDivElement>(null)
  const meshOrb1Ref = useRef<HTMLDivElement>(null)
  const meshOrb2Ref = useRef<HTMLDivElement>(null)
  const meshOrb3Ref = useRef<HTMLDivElement>(null)
  const meshOrb4Ref = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const lineWordRefs = useRef<{ [key: number]: HTMLSpanElement[] }>({})
  const ruleRef = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaWrapRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const statNumRefs = useRef<(HTMLSpanElement | null)[]>([])
  const scrollCueRef = useRef<HTMLDivElement>(null)
  const watermarkRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const vignetteRef = useRef<HTMLDivElement>(null)
  const contentWrapRef = useRef<HTMLDivElement>(null)
  
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  
  // Check for prefers-reduced-motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mediaQuery.matches)
    
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [])

  // ── CINEMATIC CENTERED LOAD SEQUENCE ──────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = lineRefs.current.filter(Boolean)
      const ctaButtons = ctaWrapRef.current ? Array.from(ctaWrapRef.current.children) : []
      const statItems = statsRef.current ? Array.from(statsRef.current.querySelectorAll(".stat-item")) : []

      gsap.set([badgeRef.current, subRef.current, ctaButtons, statItems, scrollCueRef.current], { opacity: 0 })
      gsap.set(lines, { yPercent: 115, filter: "blur(14px)" })
      gsap.set(badgeRef.current, { y: -14, scale: 0.9 })
      gsap.set(ruleRef.current, { scaleX: 0 })
      gsap.set(subRef.current, { y: 22 })
      gsap.set(ctaButtons, { y: 18, scale: 0.92 })
      gsap.set(statItems, { y: 16 })
      gsap.set([orb1Ref.current, orb2Ref.current], { opacity: 0, scale: 0.6 })
      gsap.set(scrollCueRef.current, { y: -10 })

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } })

      tl.to([orb1Ref.current, orb2Ref.current], { opacity: 1, scale: 1, duration: 1.8, ease: "power2.out" }, 0)
      tl.to(badgeRef.current, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(2)" }, 0.15)
      tl.to(lines, { yPercent: 0, filter: "blur(0px)", opacity: 1, duration: 1.1, stagger: 0.12 }, 0.35)
      tl.to(ruleRef.current, { scaleX: 1, duration: 0.9, ease: "power3.inOut" }, 0.95)
      tl.to(subRef.current, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 1.0)
      tl.to(ctaButtons, { y: 0, scale: 1, opacity: 1, duration: 0.75, stagger: 0.12, ease: "elastic.out(1, 0.55)" }, 1.15)
      tl.to(statItems, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out" }, 1.35)

      // count-up numbers, timed with each stat's stagger
      HERO_CONTENT.stats.forEach((stat, i) => {
        const counter = { val: 0 }
        tl.to(
          counter,
          {
            val: stat.value,
            duration: 1.3,
            ease: "power2.out",
            onUpdate: () => {
              const el = statNumRefs.current[i]
              if (el) el.textContent = Math.round(counter.val) + stat.suffix
            },
            onComplete: () => {
              // Quick 1.05x scale "settle" bounce on count-up completion
              const el = statNumRefs.current[i]
              if (el && !prefersReducedMotion) {
                gsap.fromTo(el, 
                  { scale: 1.05 },
                  { scale: 1, duration: 0.35, ease: "back.out(2)" }
                )
              }
            },
          },
          1.45 + i * 0.12
        )
      })

      // Frame corner brackets fade-in & pulse
      if (frameRef.current && !prefersReducedMotion) {
        tl.to(frameRef.current, { opacity: 0.18, duration: 0.8 }, 1.2)
        // Subtle pulse animation
        gsap.to(frameRef.current, {
          opacity: 0.12,
          duration: 2.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: 2.5,
        })
      }

      // Watermark fade-in
      if (watermarkRef.current && !prefersReducedMotion) {
        tl.to(watermarkRef.current, { opacity: 0.03, duration: 1.2 }, 1.0)
      }

      tl.to(scrollCueRef.current, { opacity: 1, y: 0, duration: 0.6 }, 1.9)

      // idle scroll-cue bounce loop
      gsap.to(scrollCueRef.current, {
        y: 8,
        duration: 1.1,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 2.5,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  // ── MESH GRADIENT DRIFTING ORBS ─────────────────────────────────────────────
  useEffect(() => {
    if (prefersReducedMotion) return
    
    const orbs = [meshOrb1Ref.current, meshOrb2Ref.current, meshOrb3Ref.current, meshOrb4Ref.current]
    const durations = [28, 33, 38, 25]
    const directions: Array<"x" | "y"> = ["x", "y"]
    
    orbs.forEach((orb, i) => {
      if (!orb) return
      
      // Create independent drift per orb to never sync
      const driftTL = gsap.timeline({ repeat: -1, yoyo: true, delay: i * 3 })
      
      driftTL.to(orb, {
        x: `random(-80, 80)`,
        y: `random(-60, 60)`,
        duration: durations[i],
        ease: "sine.inOut",
      })
      
      driftTL.to(orb, {
        x: `random(-80, 80)`,
        y: `random(-60, 60)`,
        duration: durations[i] * 0.85,
        ease: "sine.inOut",
      })
    })
  }, [prefersReducedMotion])
  
  // ── RULE GRADIENT SHIMMER ───────────────────────────────────────────────
  useEffect(() => {
    if (prefersReducedMotion || !ruleRef.current) return
    
    // Apply slow shimmer after delay
    const delayTimer = setTimeout(() => {
      gsap.to(ruleRef.current, {
        backgroundPosition: "200% center",
        duration: 8,
        ease: "none",
        repeat: -1,
      })
    }, 3500)
    
    return () => clearTimeout(delayTimer)
  }, [prefersReducedMotion])
  
  // ── SCROLL PARALLAX ──────────────────────────────────────────────────────
  useEffect(() => {
    if (prefersReducedMotion || !contentWrapRef.current) return
    
    const ctx = gsap.context(() => {
      // Content fade/scale on scroll
      gsap.to(contentWrapRef.current, {
        opacity: 0.3,
        scale: 0.94,
        filter: "blur(2px)",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      })
      
      // Orbs drift faster on scroll
      const meshOrbs = [meshOrb1Ref.current, meshOrb2Ref.current, meshOrb3Ref.current, meshOrb4Ref.current]
      meshOrbs.forEach((orb) => {
        if (!orb) return
        gsap.to(orb, {
          y: -120,
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })
      })
    }, heroRef)
    
    return () => ctx.revert()
  }, [prefersReducedMotion])

  // ── CURSOR-FOLLOW GLOW + AMBIENT ORB PARALLAX ─────────────────────────────
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const glowX = gsap.quickTo(glowRef.current, "x", { duration: 0.7, ease: "power3.out" })
    const glowY = gsap.quickTo(glowRef.current, "y", { duration: 0.7, ease: "power3.out" })

    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      glowX(e.clientX - rect.left)
      glowY(e.clientY - rect.top)

      const xPct = (e.clientX / window.innerWidth - 0.5) * 2
      const yPct = (e.clientY / window.innerHeight - 0.5) * 2

      gsap.to(orb1Ref.current, { x: xPct * -26, y: yPct * -18, duration: 1.6, ease: "power2.out", overwrite: "auto" })
      gsap.to(orb2Ref.current, { x: xPct * 22, y: yPct * 16, duration: 1.6, ease: "power2.out", overwrite: "auto" })
    }

    hero.addEventListener("mousemove", onMove)
    return () => hero.removeEventListener("mousemove", onMove)
  }, [])

  // ── HEADLINE HOVER EFFECT REMOVED - Keeping it simple

  // ── MAGNETIC + 3D TILT CTA BUTTONS ──────────────────────────────────────
  useEffect(() => {
    const wrap = ctaWrapRef.current
    if (!wrap) return

    const buttons = Array.from(wrap.querySelectorAll<HTMLButtonElement>(".magnetic-btn"))
    const cleanups: (() => void)[] = []

    buttons.forEach((btn) => {
      const onMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect()
        const relX = e.clientX - rect.left - rect.width / 2
        const relY = e.clientY - rect.top - rect.height / 2
        
        // Magnetic translate
        gsap.to(btn, { 
          x: relX * 0.28, 
          y: relY * 0.45, 
          duration: 0.4, 
          ease: "power2.out", 
          overwrite: "auto" 
        })
        
        // 3D tilt (only if not reduced motion)
        if (!prefersReducedMotion) {
          const rotateX = -(relY / rect.height) * 12
          const rotateY = (relX / rect.width) * 12
          gsap.to(btn, {
            rotateX: gsap.utils.clamp(-6, 6, rotateX),
            rotateY: gsap.utils.clamp(-6, 6, rotateY),
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
          })
        }
      }
      
      const onLeave = () => {
        gsap.to(btn, { 
          x: 0, 
          y: 0, 
          rotateX: 0,
          rotateY: 0,
          duration: 0.6, 
          ease: "elastic.out(1, 0.4)", 
          overwrite: "auto" 
        })
      }
      
      btn.addEventListener("mousemove", onMove)
      btn.addEventListener("mouseleave", onLeave)
      cleanups.push(() => {
        btn.removeEventListener("mousemove", onMove)
        btn.removeEventListener("mouseleave", onLeave)
      })
    })

    return () => cleanups.forEach((fn) => fn())
  }, [prefersReducedMotion])

  // ── 3D TILT ON STAT ITEMS ─────────────────────────────────────────────────
  useEffect(() => {
    if (prefersReducedMotion || !statsRef.current) return
    
    const statItems = Array.from(statsRef.current.querySelectorAll<HTMLElement>(".stat-item"))
    const cleanups: (() => void)[] = []
    
    statItems.forEach((item) => {
      const onMove = (e: MouseEvent) => {
        const rect = item.getBoundingClientRect()
        const relX = e.clientX - rect.left - rect.width / 2
        const relY = e.clientY - rect.top - rect.height / 2
        
        const rotateX = -(relY / rect.height) * 8
        const rotateY = (relX / rect.width) * 8
        
        gsap.to(item, {
          rotateX: gsap.utils.clamp(-6, 6, rotateX),
          rotateY: gsap.utils.clamp(-6, 6, rotateY),
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        })
      }
      
      const onLeave = () => {
        gsap.to(item, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.55,
          ease: "power2.out",
          overwrite: "auto",
        })
      }
      
      item.addEventListener("mousemove", onMove)
      item.addEventListener("mouseleave", onLeave)
      cleanups.push(() => {
        item.removeEventListener("mousemove", onMove)
        item.removeEventListener("mouseleave", onLeave)
      })
    })
    
    return () => cleanups.forEach((fn) => fn())
  }, [prefersReducedMotion])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center text-center"
      style={{ background: "linear-gradient(160deg, var(--bg1), var(--bg2), var(--bg1))" }}
    >
      {/* Layer 1: Mesh gradient blobs - deep background depth */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          ref={meshOrb1Ref}
          className="absolute top-[5%] left-[8%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full opacity-[0.045] blur-[110px]"
          style={{ background: "radial-gradient(circle, var(--primary), transparent 65%)" }}
        />
        <div
          ref={meshOrb2Ref}
          className="absolute top-[25%] right-[2%] w-[40vw] h-[40vw] max-w-[550px] max-h-[550px] rounded-full opacity-[0.035] blur-[120px]"
          style={{ background: "radial-gradient(circle, var(--accent), transparent 65%)" }}
        />
        <div
          ref={meshOrb3Ref}
          className="absolute bottom-[12%] left-[20%] w-[38vw] h-[38vw] max-w-[500px] max-h-[500px] rounded-full opacity-[0.04] blur-[105px]"
          style={{ background: "radial-gradient(circle, var(--primary), transparent 70%)" }}
        />
        <div
          ref={meshOrb4Ref}
          className="absolute bottom-[5%] right-[25%] w-[32vw] h-[32vw] max-w-[420px] max-h-[420px] rounded-full opacity-[0.03] blur-[95px]"
          style={{ background: "radial-gradient(circle, var(--accent), transparent 68%)" }}
        />
      </div>

      {/* Layer 2: Original grain texture - primary noise */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.05] mix-blend-overlay pointer-events-none" aria-hidden="true">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      {/* Layer 3: Finer grain overlay - second frequency for depth */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] mix-blend-overlay pointer-events-none" aria-hidden="true">
        <filter id="grain-fine">
          <feTurbulence type="fractalNoise" baseFrequency="1.25" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-fine)" />
      </svg>

      {/* Layer 4: Vignette for content pop */}
      <div
        ref={vignetteRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 60% at center, transparent 20%, var(--bg1) 100%)"
        }}
      />

      {/* cursor-follow soft light */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 w-[520px] h-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none blur-[90px] opacity-40 z-0"
        style={{ background: "radial-gradient(circle, var(--primary), transparent 70%)" }}
      />

      {/* ambient drifting orbs */}
      <div
        ref={orb1Ref}
        className="absolute top-[18%] left-[14%] w-[420px] h-[420px] rounded-full opacity-25 blur-[110px] pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--primary), transparent 70%)" }}
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-[16%] right-[12%] w-[380px] h-[380px] rounded-full opacity-20 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }}
      />

      {/* Viewfinder/focus frame - corner brackets */}
      <div
        ref={frameRef}
        className="absolute pointer-events-none z-5 opacity-0"
        style={{
          inset: "clamp(1rem, 4vw, 3rem)",
        }}
      >
        {/* Top-left corner */}
        <div className="absolute top-0 left-0 w-16 h-16">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-[var(--primary)]" style={{ transform: "scaleX(0.7)", transformOrigin: "left" }} />
          <div className="absolute top-0 left-0 w-[2px] h-full bg-[var(--primary)]" style={{ transform: "scaleY(0.7)", transformOrigin: "top" }} />
        </div>
        {/* Top-right corner */}
        <div className="absolute top-0 right-0 w-16 h-16">
          <div className="absolute top-0 right-0 w-full h-[2px] bg-[var(--primary)]" style={{ transform: "scaleX(0.7)", transformOrigin: "right" }} />
          <div className="absolute top-0 right-0 w-[2px] h-full bg-[var(--primary)]" style={{ transform: "scaleY(0.7)", transformOrigin: "top" }} />
        </div>
        {/* Bottom-left corner */}
        <div className="absolute bottom-0 left-0 w-16 h-16">
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--primary)]" style={{ transform: "scaleX(0.7)", transformOrigin: "left" }} />
          <div className="absolute bottom-0 left-0 w-[2px] h-full bg-[var(--primary)]" style={{ transform: "scaleY(0.7)", transformOrigin: "bottom" }} />
        </div>
        {/* Bottom-right corner */}
        <div className="absolute bottom-0 right-0 w-16 h-16">
          <div className="absolute bottom-0 right-0 w-full h-[2px] bg-[var(--primary)]" style={{ transform: "scaleX(0.7)", transformOrigin: "right" }} />
          <div className="absolute bottom-0 right-0 w-[2px] h-full bg-[var(--primary)]" style={{ transform: "scaleY(0.7)", transformOrigin: "bottom" }} />
        </div>
      </div>

      {/* Oversized watermark behind content */}
      <div
        ref={watermarkRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[1] opacity-0 select-none"
        aria-hidden="true"
      >
        <div
          className="text-[18vw] font-black tracking-[0.15em] uppercase"
          style={{ 
            color: "var(--primary)",
            opacity: 0.08,
            whiteSpace: "nowrap",
          }}
        >
          {HERO_CONTENT.watermark}
        </div>
      </div>

      {/* content column, perfectly centered */}
      <div ref={contentWrapRef} className="relative z-10 flex flex-col items-center px-6 pt-[72px] pb-20 max-w-[900px] mx-auto" style={{ transformStyle: "preserve-3d" }}>

        {/* eyebrow badge */}
        <div ref={badgeRef} className="mb-8">
          <div className="px-5 py-2 rounded-full border border-[rgba(var(--primary-rgb),0.3)] bg-[rgba(var(--card-rgb),0.5)] backdrop-blur-sm">
            <span className="text-[var(--primary)] text-[12px] font-semibold tracking-[0.25em] uppercase">
              {HERO_CONTENT.badge}
            </span>
          </div>
        </div>

        {/* kinetic centered headline */}
        <h1
          ref={headlineRef}
          className="font-extrabold leading-[1.02] tracking-[-2px] text-[40px] sm:text-[58px] md:text-[72px] lg:text-[84px] mb-8"
        >
          {HERO_CONTENT.headline.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]">
              <span
                ref={(el) => { lineRefs.current[i] = el }}
                className={`block will-change-transform ${
                  i === HERO_CONTENT.headline.length - 1
                    ? "bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--primary)] bg-clip-text text-transparent"
                    : "text-[var(--text)]"
                }`}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        {/* signature animated rule — the one bold, unique element */}
        <div
          ref={ruleRef}
          className="h-[3px] w-[140px] rounded-full mb-8 origin-center"
          style={{ 
            background: "linear-gradient(90deg, transparent, var(--primary), var(--accent), var(--primary), transparent)",
            backgroundSize: "200% 100%",
            backgroundPosition: "0% center",
          }}
        />

        <p
          ref={subRef}
          className="text-[var(--muted)] text-[16px] sm:text-[19px] leading-[1.75] max-w-[600px] mb-10"
        >
          {HERO_CONTENT.subheadline}
        </p>

        {/* magnetic CTA buttons */}
        <div ref={ctaWrapRef} className="flex flex-wrap items-center justify-center gap-5 mb-16" style={{ perspective: "800px" }}>
          <button className="magnetic-btn h-[54px] px-9 rounded-full bg-[var(--primary)] text-white text-[15px] font-semibold shadow-lg shadow-[rgba(var(--primary-rgb),0.35)] hover:opacity-90 transition-opacity" style={{ transformStyle: "preserve-3d" }}>
            {HERO_CONTENT.cta}
          </button>
          <button className="magnetic-btn h-[54px] px-9 rounded-full border-2 border-[rgba(var(--primary-rgb),0.3)] bg-[rgba(var(--card-rgb),0.3)] text-[var(--text)] text-[15px] font-semibold backdrop-blur-sm hover:border-[var(--primary)] hover:bg-[rgba(var(--primary-rgb),0.1)] transition-colors" style={{ transformStyle: "preserve-3d" }}>
            {HERO_CONTENT.ctaSecondary}
          </button>
        </div>

        {/* minimal stat rule-row — numbers as the hero's supporting proof, no cards */}
        <div ref={statsRef} className="flex items-stretch justify-center gap-0" style={{ perspective: "800px" }}>
          {HERO_CONTENT.stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="flex items-center">
                {i > 0 && <div className="w-px h-12 bg-[rgba(var(--primary-rgb),0.2)] mx-8 sm:mx-10" />}
                <div className="stat-item flex flex-col items-center" style={{ transformStyle: "preserve-3d" }}>
                  <Icon className="w-4 h-4 text-[var(--primary)] opacity-70 mb-2" />
                  <span
                    ref={(el) => { statNumRefs.current[i] = el }}
                    className="text-[var(--text)] text-[30px] sm:text-[36px] font-bold leading-none tracking-tight"
                  >
                    0{stat.suffix}
                  </span>
                  <span className="text-[var(--muted)] text-[11px] font-medium tracking-[0.15em] uppercase mt-2">
                    {stat.label}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* scroll cue */}
      <div
        ref={scrollCueRef}
        className="absolute bottom-[132px] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[var(--muted)] text-[10px] font-medium tracking-[0.3em] uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4 text-[var(--primary)]" />
      </div>

      {/* partner strip stays at the base */}
      <div className="relative z-10 w-full">
        <PartnerStrip />
      </div>
    </section>
  )
}