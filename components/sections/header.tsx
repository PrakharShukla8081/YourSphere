"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { gsap } from "@/lib/gsap"
import { Menu, X, ChevronDown, Globe, Settings } from "lucide-react"
import { ThemePanel } from "@/components/ThemePanel"

function ThemeSettingsButton() {
  const [showPanel, setShowPanel] = useState(false)
  
  return (
    <>
      <button
        onClick={() => setShowPanel(!showPanel)}
        className="flex items-center gap-1.5 text-[13px] font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 hover:bg-[rgba(var(--primary-rgb),0.1)] hover:text-[var(--primary)]"
      >
        <Settings className="w-4 h-4" />
      </button>
      {showPanel && <ThemePanel onClose={() => setShowPanel(false)} />}
    </>
  )
}

const navigation = [
  // { name: "Services", href: "#services", hasDropdown: true },
  { name: "Services", href: "#services" },
  { name: "Industries", href: "#industries" },
  { name: "Company", href: "#company" },
  { name: "Careers", href: "#careers" },
  { name: "Case Studies", href: "#case-studies" },
]

// Services dropdown removed - now simple scroll links
// const services = [
//   [
//     { label: "Core Engineering & Application Architecture", href: "/services/core-engineering-application-architecture" },
//     { label: "Cyber Resilience & Threat Intelligence",     href: "/services/cyber-resilience-threat-intelligence" },
//   ],
//   [
//     { label: "Agentic AI & Intelligent Automation",        href: "/services/agentic-ai-intelligent-automation" },
//     { label: "Digital Products & Experience Engineering",  href: "/services/digital-products-experience-engineering" },
//   ],
//   [
//     { label: "Enterprise & Startup Tech Strategy",         href: "/services/enterprise-startup-tech-strategy" },
//     { label: "Strategic IT Governance & Managed Services", href: "/services/strategic-it-governance-managed-services" },
//   ],
//   [
//     { label: "Cloud & Platform Engineering",               href: "/services/cloud-platform-engineering" },
//     { label: "Workforce Technology & Human Capital Advisory", href: "/services/workforce-technology-human-capital-advisory" },
//   ],
// ]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isLangOpen, setIsLangOpen] = useState(false)
  const [activeLang, setActiveLang] = useState("EN")

  const langDropdownRef = useRef<HTMLDivElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const chevronRef = useRef<SVGSVGElement>(null)
  const itemRefs = useRef<HTMLDivElement[]>([])
  const isOpenRef = useRef(false)
  const logoRef = useRef<HTMLDivElement>(null)

  const LANGUAGES = [
    { code: "en",    label: "English",    flag: "🇬🇧", short: "EN" },
    { code: "pt",    label: "Português",   flag: "🇧🇷", short: "PT" },
    { code: "hi",    label: "हिंदी",       flag: "🇮🇳", short: "HI" },
    { code: "ar",    label: "العربية",      flag: "🇸🇦", short: "AR" },
    { code: "fr",    label: "Français",    flag: "🇫🇷", short: "FR" },
    { code: "es",    label: "Español",    flag: "🇪🇸", short: "ES" },
  ]

  const switchLanguage = (code: string, short: string) => {
    setActiveLang(short)
    setIsLangOpen(false)
    const select = document.querySelector(".goog-te-combo") as HTMLSelectElement | null
    if (select) {
      select.value = code
      select.dispatchEvent(new Event("change"))
    }
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setIsLangOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    let prevScrolled = false
    const handleScroll = () => {
      const scrolled = window.scrollY > 20
      setIsScrolled(scrolled)

      // Elastic logo swap only when state actually changes
      if (scrolled !== prevScrolled && logoRef.current) {
        prevScrolled = scrolled
        gsap.fromTo(
          logoRef.current,
          { scale: 0.7, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.65, ease: "elastic.out(1, 0.5)" }
        )
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : ""

    return () => {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen])

  const openDropdown = () => {
    if (isOpenRef.current) return

    isOpenRef.current = true
    setIsServicesOpen(true)

    const el = dropdownRef.current

    if (!el) return

    el.style.pointerEvents = "auto"

    gsap.killTweensOf(el)
    gsap.killTweensOf(itemRefs.current)

    gsap.set(el, {
      display: "block",
      opacity: 0,
      y: -12,
    })

    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.35,
      ease: "power3.out",
    })

    gsap.fromTo(
      itemRefs.current,
      {
        opacity: 0,
        y: 18,
      },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.42,
        ease: "power3.out",
        delay: 0.05,
      }
    )

    if (chevronRef.current) {
      gsap.to(chevronRef.current, {
        rotation: 180,
        duration: 0.3,
        ease: "power2.out",
      })
    }
  }

  const closeDropdown = () => {
    if (!isOpenRef.current) return

    isOpenRef.current = false
    setIsServicesOpen(false)

    const el = dropdownRef.current

    if (!el) return

    el.style.pointerEvents = "none"

    gsap.killTweensOf(el)

    gsap.to(el, {
      opacity: 0,
      y: -10,
      duration: 0.24,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.set(el, {
          display: "none",
        })
      },
    })

    if (chevronRef.current) {
      gsap.to(chevronRef.current, {
        rotation: 0,
        duration: 0.25,
        ease: "power2.out",
      })
    }
  }

  const handleServiceMouseEnter = (
    el: HTMLDivElement,
    isFirst: boolean
  ) => {
    const bar = el.querySelector<HTMLDivElement>(".service-bar")
    const label = el.querySelector<HTMLSpanElement>(".service-label")
    const underline = el.querySelector<HTMLSpanElement>(
      ".service-underline"
    )

    const computedColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#FFB4D6'
    gsap.to(bar, {
      backgroundColor: computedColor,
      duration: 0.2,
    })

    gsap.to(label, {
      color: computedColor,
      duration: 0.2,
    })

    gsap.to(underline, {
      width: "100%",
      duration: 0.3,
      ease: "power2.out",
    })
  }

  const handleServiceMouseLeave = (
    el: HTMLDivElement,
    isFirst: boolean
  ) => {
    const bar = el.querySelector<HTMLDivElement>(".service-bar")
    const label = el.querySelector<HTMLSpanElement>(".service-label")
    const underline = el.querySelector<HTMLSpanElement>(
      ".service-underline"
    )

    if (!isFirst) {
      gsap.to(bar, {
        backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg2').trim() || '#f7f9fc',
        duration: 0.2,
      })

      gsap.to(label, {
        color: getComputedStyle(document.documentElement).getPropertyValue('--text').trim() || '#0d1e3c',
        duration: 0.2,
      })
    }

    gsap.to(underline, {
      width: "0%",
      duration: 0.22,
      ease: "power2.in",
    })
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[rgba(var(--card-rgb),0.95)] backdrop-blur-xl shadow-[0_4px_30px_rgba(var(--shadow-rgb),0.08)]"
            : "bg-transparent"
        }`}
        onMouseLeave={() => {
          setTimeout(() => {
            if (!dropdownRef.current?.matches(":hover")) {
              closeDropdown()
            }
          }, 80)
        }}
      >
        <nav className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex h-16 sm:h-[72px] items-center justify-between">

            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center shrink-0 hover:scale-[1.04] transition-transform duration-300 will-change-transform"
            >
              <div ref={logoRef}>
                {isScrolled ? (
                  <img
                    src="/sphere.svg"
                    alt="yourSphere"
                    className="h-[60px] w-auto block"
                    style={{ imageRendering: "crisp-edges" }}
                  />
                ) : (
                  <img
                    src="/sphere.svg"
                    alt="yourSphere"
                    className="h-[60px] w-auto block"
                    style={{ imageRendering: "crisp-edges" }}
                  />
                )}
              </div>
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden lg:flex items-center gap-8 xl:gap-10">
              {navigation.map((item) => (
                <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      if (item.href.startsWith('#')) {
                        e.preventDefault()
                        const element = document.querySelector(item.href)
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                      }
                    }}
                    className={`text-[15px] font-medium transition-colors duration-200 ${
                      isScrolled
                        ? "text-[var(--text)] hover:text-[var(--primary)]"
                        : "text-[var(--text)] hover:text-[var(--primary)]"
                    }`}
                  >
                    {item.name}
                  </a>
              ))}
            </div>

            {/* LANGUAGE SWITCHER */}
            <div ref={langDropdownRef} className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className={`flex items-center gap-1.5 text-[13px] font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 ${
                  isScrolled
                    ? "text-[var(--text)] hover:bg-[rgba(var(--primary-rgb),0.1)] hover:text-[var(--primary)]"
                    : "text-[var(--text)] hover:bg-[rgba(var(--primary-rgb),0.1)] hover:text-[var(--primary)]"
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                {activeLang}
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-200 ${isLangOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isLangOpen && (
                <div className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-[rgba(var(--primary-rgb),0.2)] glass shadow-[0_12px_40px_rgba(var(--shadow-rgb),0.15)] overflow-hidden z-50">
              {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => switchLanguage(lang.code, lang.short)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium transition-colors duration-150 ${
                        activeLang === lang.short
                          ? "bg-[rgba(var(--primary-rgb),0.15)] text-[var(--primary)]"
                          : "text-[var(--text)] hover:bg-[rgba(var(--card-rgb),0.5)] hover:text-[var(--primary)]"
                      }`}
                    >
                      <span className="text-base leading-none">{lang.flag}</span>
                      <span>{lang.label}</span>
                      {activeLang === lang.short && (
                        <span className="ml-auto text-[var(--primary)]">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Settings Button */}
            <ThemeSettingsButton />

            {/* CTA */}
            <div className="hidden lg:block">
              <button
  className={`
    relative overflow-hidden
    px-6 py-2.5 text-[15px] font-semibold rounded-xl
    transition-all duration-300 group
    ${isScrolled
      ? "bg-[var(--primary)] text-white shadow-lg"
      : "bg-[var(--primary)] text-white shadow-lg"
    }
  `}
>
  {/* Shine sweep on hover */}
  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

  {/* Text + arrow */}
  <span className="relative flex items-center gap-2">
    Contact Us
    <svg
      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
      viewBox="0 0 14 14" fill="none"
    >
      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </span>
</button>
            </div>

            {/* MOBILE MENU */}
            <button
              onClick={() =>
                setIsMobileMenuOpen(!isMobileMenuOpen)
              }
              className={`lg:hidden p-2 -mr-2 ${
                isScrolled ? "text-[var(--primary)]" : "text-[var(--text)]"
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>

        {/* MEGA MENU - Commented out since service dropdowns removed */}
        {/*
        <div
          ref={dropdownRef}
          style={{
            pointerEvents: "none",
            display: "none",
          }}
          className="
            absolute
            top-full
            left-1/2
            -translate-x-1/2
            z-40
            w-[82%]
            max-w-[1250px]
            pt-4
          "
        >
          <div
            className="
              rounded-[32px]
              border
              border-[rgba(var(--primary-rgb),0.2)]
              glass

              shadow-[0_30px_90px_rgba(var(--shadow-rgb),0.12)]
              px-14
              py-12

              grid
              grid-cols-2
              gap-x-20
            "
          >
            {services.flatMap((pair, rowIdx) =>
              pair.map((item, colIdx) => {
                const flatIdx = rowIdx * 2 + colIdx

                const isFirst = flatIdx === 0

                return (
                  <Link
                    href={item.href}
                    key={item.label}
                    ref={(el) => {
                      if (el) itemRefs.current[flatIdx] = el as unknown as HTMLDivElement
                    }}
                    onClick={() => closeDropdown()}
                    className="
                      service-item
                      group
                      relative
                      flex
                      items-start
                      gap-4
                      py-5
                      px-4
                      rounded-2xl
                      cursor-pointer
                      transition-all
                      duration-300
                      hover:bg-[var(--bg2)]
                    "
                    onMouseEnter={(e) =>
                      handleServiceMouseEnter(
                        e.currentTarget as unknown as HTMLDivElement,
                        isFirst
                      )
                    }
                    onMouseLeave={(e) =>
                      handleServiceMouseLeave(
                        e.currentTarget as unknown as HTMLDivElement,
                        isFirst
                      )
                    }
                  >
                    <div
                      className="
                        service-bar
                        mt-[3px]
                        w-1
                        self-stretch
                        min-h-[24px]
                        rounded-full
                        flex-shrink-0
                      "
                      style={{
                        backgroundColor: isFirst
                          ? getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#3b67ff'
                          : getComputedStyle(document.documentElement).getPropertyValue('--text').trim() || '#1e293b',
                      }}
                    />

                    <div className="overflow-hidden">
                      <span
                        className="
                          service-label
                          relative
                          inline-block
                          text-[16px]
                          font-semibold
                          leading-snug
                        "
                        style={{
                          color: isFirst
                            ? getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#3b67ff'
                            : getComputedStyle(document.documentElement).getPropertyValue('--text').trim() || '#1e293b',
                        }}
                      >
                        {item.label}

                        <span
                          className="
                            service-underline
                            absolute
                            bottom-[-4px]
                            left-0
                            h-[2px]
                            bg-[var(--primary)]
                            rounded-sm
                          "
                          style={{ width: "0%" }}
                        />
                      </span>
                    </div>
                  </Link>
                )
              })
            )}
          </div>
        </div>
        */}
      </header>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white pt-16">
          <div className="px-4 py-4 space-y-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  if (item.href.startsWith('#')) {
                    e.preventDefault()
                    const element = document.querySelector(item.href)
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                    setIsMobileMenuOpen(false)
                  } else {
                    setIsMobileMenuOpen(false)
                  }
                }}
                className="block py-3 text-base font-medium text-[var(--text)]"
              >
                {item.name}
              </a>
            ))}

            <div className="pt-4">
              <button className="w-full bg-[var(--primary)] text-white font-semibold py-3 rounded-xl">
                Contact Us
              </button>
            </div>

            {/* Language switcher — mobile */}
            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2 px-1">Language</p>
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => switchLanguage(lang.code, lang.short)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                      activeLang === lang.short
                        ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                        : "text-[var(--text)] border-[rgba(var(--primary-rgb),0.2)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}