"use client"

import { useEffect, useRef } from "react"
import { ArrowRight } from "lucide-react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

const caseStudies = [
  // {
  //   tag: "Dance Fitness",
  //   tagBg: "#1a1a1a",
  //   title: "Fitesque — Studio & Member Platform",
  //   description: "Burlesque-inspired dance fitness brand with a member portal for classes, instructors, and studio management.",
  //   thumb: "/publicimg/delivered/fitteque.png",
  //   thumbBg: "#c9427a",
  //   stat: "Live member portal",
  //   url: "https://my.fitesque.com/",
  // },
  {
    tag: "Home Services",
    tagBg: "#1a1a1a",
    title: "Karezo — Local Home Help Marketplace",
    description: "Booking platform connecting users with trusted local helpers for cleaning, gardening, babysitting, pet care, and eldercare.",
    thumb: "/publicimg/delivered/krezo.png",
    thumbBg: "#c97557",
    stat: "On-demand booking app",
    url: "https://karezo.app/",
  },
  {
    tag: "Social Booking",
    tagBg: "#1a1a1a",
    title: "Meytle — Companion Booking Platform",
    description: "Connects users with vetted companions for social outings, events, dining, and travel, with instant booking.",
    thumb: "/publicimg/delivered/meytle.png",
    thumbBg: "#2563eb",
    stat: "Instant booking flow",
    url: "https://meytle.com/",
  },
  {
    tag: "Pet Community",
    tagBg: "#1a1a1a",
    title: "Pet Friendship — Trusted Pet Care Community",
    description: "India's pet care community connecting pet parents with verified vets and certified trainers — ethical, moderated, no pet sales.",
    thumb: "/publicimg/delivered/petfreindship.png",
    thumbBg: "#f97316",
    stat: "Pan-India community",
    url: "https://justbreed.com/",
  },
  {
    tag: "E-Commerce",
    tagBg: "#1a1a1a",
    title: "Doon Silk — Cooperative Silk Store",
    description: "Online store for authentic Uttarakhand silk products — fabric, kurtas, sarees, shawls, and stoles — run by a state cooperative.",
    thumb: "/publicimg/delivered/doonsilk.png",
    thumbBg: "#7a1a4a",
    stat: "Statewide artisan sourcing",
    url: "https://doonsilk.com/",
  },
  {
    tag: "Govt. Initiative",
    tagBg: "#1a1a1a",
    title: "MeatSays — Fresh Meat Delivery",
    description: "A Government of Uttarakhand initiative delivering fresh Himalayan mutton, chicken, and fish with doorstep delivery.",
    thumb: "/publicimg/delivered/meatsays.png",
    thumbBg: "#8a1f1f",
    stat: "Doorstep delivery, Dehradun",
    url: "https://meatsays.com/",
  },
  {
    tag: "Cooperative Sector",
    tagBg: "#1a1a1a",
    title: "UCF — Uttarakhand State Co-operative Federation",
    description: "Supporting Uttarakhand's farming community since 2002 with fertilizer, seed, and agricultural produce distribution.",
    thumb: "/publicimg/delivered/ucf.png",
    thumbBg: "#1a5c3a",
    stat: "Serving farmers since 2002",
    url: "https://ucf.org.in/",
  },
]

export function SuccessStories() {
  const sectionRef  = useRef<HTMLDivElement>(null)
  const headingRef  = useRef<HTMLDivElement>(null)
  const trackRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only apply horizontal scroll on larger screens
    const isDesktop = () => window.innerWidth >= 1024

    const ctx = gsap.context(() => {
      // ── HEADING entrance ────────────────────────────────────────────────────
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "expo.out",
          scrollTrigger: { trigger: headingRef.current, start: "top 88%" },
        }
      )

      if (!isDesktop()) {
        // ── MOBILE: simple depth-pop stagger ──────────────────────────────────
        const mobileCards = trackRef.current?.querySelectorAll(".story-card")
        if (mobileCards?.length) {
          gsap.set(mobileCards, {
            opacity: 0, y: 80, scale: 0.88,
            rotateX: 12, transformPerspective: 1000, transformOrigin: "center top",
          })
          gsap.to(mobileCards, {
            opacity: 1, y: 0, scale: 1, rotateX: 0,
            duration: 0.85, stagger: 0.1, ease: "back.out(2)",
            clearProps: "rotateX,transformPerspective,transformOrigin",
            scrollTrigger: { trigger: trackRef.current, start: "top 82%", toggleActions: "play none none none" },
          })
        }
        return
      }

      // ── DESKTOP: Awwwards-style horizontal pin ─────────────────────────────
      const track = trackRef.current
      if (!track) return

      const cards = track.querySelectorAll(".story-card")

      // All cards fully visible from the start — no dimming or pulling back
      gsap.set(cards, { scale: 1, y: 0, rotateX: 0 })

      const getSlide = () => track.scrollWidth - window.innerWidth + 200

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getSlide()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          pinSpacing: true,
        },
      })

      // Slide track left immediately — no dwell pause
      tl.to(track, { x: () => -getSlide(), ease: "none", duration: 1 })

      // Hover: active card lifts
      cards.forEach((card) => {
        const el = card as HTMLElement
        const enter = () => gsap.to(el, { scale: 1.02, y: -6, duration: 0.35, ease: "power2.out" })
        const leave = () => gsap.to(el, { scale: 1,    y:  0, duration: 0.35, ease: "power2.inOut" })
        el.addEventListener("mouseenter", enter)
        el.addEventListener("mouseleave", leave)
      })
    }, sectionRef)

    const onResize = () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }

    window.addEventListener("resize", onResize, { passive: true })
    return () => {
      ctx.revert()
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-[var(--bg1)] overflow-hidden"
    >
      {/* Section header — always visible above the pin */}
      <div className="max-w-[1300px] mx-auto px-6 lg:px-12 py-14 sm:py-20 lg:py-24 pb-8 lg:pb-12">
        <div ref={headingRef} className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 9h3M12 9h3M9 3v3M9 12v3" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round"/>
                <circle cx="9" cy="9" r="2.2" fill="var(--primary)"/>
              </svg>
              <span className="text-[var(--primary)] text-[13px] font-semibold tracking-widest uppercase">Case Studies</span>
            </div>
            <h2 className="text-[30px] sm:text-[38px] lg:text-[46px] font-extrabold text-[var(--text)] leading-[1.1] tracking-[-1px] mb-4">
              DELIVERED PROJECTS
            </h2>
            <p className="text-[var(--muted)] text-[15px] sm:text-[16px] leading-[1.8] max-w-[680px]">
              Explore how yourSphere helps businesses accelerate innovation, optimize operations, modernize infrastructure,
              and achieve measurable digital transformation outcomes.
            </p>
          </div>
          <a href="#" className="hidden sm:flex items-center gap-2 text-[var(--primary)] font-semibold text-[14px] whitespace-nowrap mt-2 hover:gap-3 transition-all duration-200">
            View All <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Horizontal track — scrolls on desktop, stacks on mobile */}
      <div className="pl-6 lg:pl-12 pb-14 lg:pb-24 overflow-visible">
        <div
          ref={trackRef}
          className="
            flex gap-6 lg:gap-8
            flex-col sm:flex-col lg:flex-row
            lg:will-change-transform
          "
          style={{ width: "max-content", paddingRight: "8vw" }}
        >
          {caseStudies.map((s, i) => (
            <a
              key={i}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="
                story-card
                group
                rounded-2xl overflow-hidden
                border-2 border-[rgba(var(--primary-rgb),0.3)]
                cursor-pointer
                bg-[rgba(var(--card-rgb),0.95)]
                w-full
                sm:w-full
                lg:w-[clamp(340px,42vw,560px)]
                lg:flex-shrink-0
                will-change-transform
                block
                shadow-[0_8px_24px_rgba(var(--shadow-rgb),0.15)]
              "
            >
              {/* Thumbnail */}
              <div
                className="relative h-[220px] sm:h-[260px] lg:h-[300px] overflow-hidden"
                style={{ background: s.thumbBg }}
              >
                <img
                  src={s.thumb}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span
                  className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-white text-[12px] font-semibold"
                  style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
                >
                  {s.tag}
                </span>
                {/* Stat badge */}
                <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-[var(--primary)] text-white text-[11px] font-bold tracking-wide">
                  {s.stat}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-7 bg-[rgba(var(--card-rgb),0.98)]">
                <h3 className="text-[17px] sm:text-[19px] font-bold text-[var(--text)] mb-2 leading-snug group-hover:text-[var(--primary)] transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-[var(--muted)] text-[14px] leading-[1.75] mb-4">{s.description}</p>
                <span className="inline-flex items-center gap-1.5 text-[var(--primary)] text-[13px] font-semibold group-hover:gap-3 transition-all duration-300">
                  View live project <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}