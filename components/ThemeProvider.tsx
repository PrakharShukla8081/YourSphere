"use client"

import { createContext, useContext, useEffect, useState } from 'react'

type ThemeMode = 'light' | 'dark' | 'auto'

interface ThemeColors {
  name: string
  bg: string
  bg2: string
  sidebar: string
  card: string
  primary: string
  accent: string
  text: string
  muted: string
  shadow: string
}

interface GlassSettings {
  enabled: boolean
  opacity: number // 15-85
  blur: number // 4-34
  radius: number // 10-38
}

interface ThemeContextType {
  mode: ThemeMode
  activeTheme: ThemeColors
  glassSettings: GlassSettings
  setMode: (mode: ThemeMode) => void
  setTheme: (theme: ThemeColors) => void
  setGlassSettings: (settings: GlassSettings) => void
  themes: Record<string, ThemeColors>
}

const themes: Record<string, ThemeColors> = {
  babyPearl: {
    name: "Baby Pearl",
    bg: "#FFF8F0",
    bg2: "#FDECD8",
    sidebar: "#FFEFDD",
    card: "#FFFFFE",
    primary: "#FFB4D6",
    accent: "#F3D67A",
    text: "#2B231E",
    muted: "#5A4D44",
    shadow: "90,60,40"
  },
  lavenderDream: {
    name: "Lavender Dream",
    bg: "#F6F1FB",
    bg2: "#ECE0FA",
    sidebar: "#ECE0FA",
    card: "#FFFFFF",
    primary: "#B79CE0",
    accent: "#F0C9EE",
    text: "#292038",
    muted: "#5A5070",
    shadow: "68,54,89"
  },
  oceanPrincess: {
    name: "Ocean Princess",
    bg: "#EAF7FB",
    bg2: "#D9EFF8",
    sidebar: "#D9EFF8",
    card: "#FFFFFF",
    primary: "#7FC4E0",
    accent: "#A7E8D8",
    text: "#152A35",
    muted: "#3D5660",
    shadow: "35,65,82"
  },
  mintPalace: {
    name: "Mint Palace",
    bg: "#F1F9F1",
    bg2: "#DFF0E0",
    sidebar: "#DFF0E0",
    card: "#FFFFFF",
    primary: "#8FCB9E",
    accent: "#D8EFC0",
    text: "#1A2E1F",
    muted: "#415D46",
    shadow: "46,74,52"
  },
  peachCloud: {
    name: "Peach Cloud",
    bg: "#FFF3E8",
    bg2: "#FCE3CB",
    sidebar: "#FCE3CB",
    card: "#FFFFFE",
    primary: "#F2A46F",
    accent: "#FFD3B0",
    text: "#382515",
    muted: "#65503B",
    shadow: "90,58,36"
  },
  roseRoyale: {
    name: "Rose Royale",
    bg: "#FBEFEE",
    bg2: "#F3D9D4",
    sidebar: "#F3D9D4",
    card: "#FFFDFC",
    primary: "#D68F87",
    accent: "#E6C79A",
    text: "#2D1B19",
    muted: "#634A47",
    shadow: "74,46,42"
  },
  sunsetGlow: {
    name: "Sunset Glow",
    bg: "#FFF0DD",
    bg2: "#FBDBA9",
    sidebar: "#FBDBA9",
    card: "#FFFCF6",
    primary: "#EF9A55",
    accent: "#F6C065",
    text: "#32200F",
    muted: "#634B2F",
    shadow: "82,51,26"
  },
  forestFairy: {
    name: "Forest Fairy",
    bg: "#F3F7EC",
    bg2: "#E1EAC9",
    sidebar: "#E1EAC9",
    card: "#FDFDF6",
    primary: "#8CA765",
    accent: "#C9B26E",
    text: "#1C2415",
    muted: "#455238",
    shadow: "46,58,34"
  },
  midnightGlass: {
    name: "Midnight Glass",
    bg: "#171626",
    bg2: "#232140",
    sidebar: "#232140",
    card: "#2B2946",
    primary: "#9C8BD9",
    accent: "#C9CDEE",
    text: "#EEEBFA",
    muted: "#A79FC9",
    shadow: "28,26,38"
  },
  royalChampagne: {
    name: "Royal Champagne",
    bg: "#FAF1E1",
    bg2: "#EFD9A8",
    sidebar: "#EFD9A8",
    card: "#FFFBF2",
    primary: "#C79A52",
    accent: "#6E4058",
    text: "#221A13",
    muted: "#5F5240",
    shadow: "58,42,32"
  }
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light')
  const [activeTheme, setActiveTheme] = useState<ThemeColors>(themes.babyPearl)
  const [glassSettings, setGlassSettings] = useState<GlassSettings>({
    enabled: true,
    opacity: 46,
    blur: 20,
    radius: 26
  })

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
      : '0,0,0'
  }

  const applyTheme = (theme: ThemeColors, glass: GlassSettings) => {
    const root = document.documentElement
    
    root.style.setProperty('--bg1', theme.bg)
    root.style.setProperty('--bg2', theme.bg2)
    root.style.setProperty('--sidebar-rgb', hexToRgb(theme.sidebar))
    root.style.setProperty('--card-rgb', hexToRgb(theme.card))
    root.style.setProperty('--primary', theme.primary)
    root.style.setProperty('--primary-rgb', hexToRgb(theme.primary))
    root.style.setProperty('--accent', theme.accent)
    root.style.setProperty('--accent-rgb', hexToRgb(theme.accent))
    root.style.setProperty('--text', theme.text)
    root.style.setProperty('--muted', theme.muted)
    root.style.setProperty('--shadow-rgb', theme.shadow)
    
    // Apply glass settings
    root.style.setProperty('--glass-opacity', `${glass.opacity / 100}`)
    root.style.setProperty('--blur', `${glass.blur}px`)
    root.style.setProperty('--radius', `${glass.radius}px`)
    root.style.setProperty('--glass-blur-active', `${glass.blur}px`)
    
    // Update meta theme-color
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme.primary)
    }
  }

  // Load from localStorage on mount
  useEffect(() => {
    const savedMode = localStorage.getItem('theme-mode') as ThemeMode
    const savedThemeKey = localStorage.getItem('theme-active')
    const savedGlass = localStorage.getItem('theme-glass')
    
    if (savedMode) {
      setMode(savedMode)
    }
    
    if (savedThemeKey && themes[savedThemeKey]) {
      setActiveTheme(themes[savedThemeKey])
    }
    
    if (savedGlass) {
      try {
        setGlassSettings(JSON.parse(savedGlass))
      } catch (e) {
        console.error('Failed to parse glass settings:', e)
      }
    }
  }, [])

  // Apply theme whenever it changes
  useEffect(() => {
    applyTheme(activeTheme, glassSettings)
  }, [activeTheme, glassSettings])

  // Handle system preference changes
  useEffect(() => {
    if (mode !== 'auto') return
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    
    const updateTheme = () => {
      setActiveTheme(mediaQuery.matches ? themes.midnightGlass : themes.babyPearl)
    }
    
    updateTheme()
    mediaQuery.addEventListener('change', updateTheme)
    
    return () => mediaQuery.removeEventListener('change', updateTheme)
  }, [mode])

  const setTheme = (theme: ThemeColors) => {
    setActiveTheme(theme)
    localStorage.setItem('theme-active', Object.keys(themes).find(k => themes[k] === theme) || 'babyPearl')
    if (mode === 'auto') {
      setMode('light')
      localStorage.setItem('theme-mode', 'light')
    }
  }

  const handleSetMode = (newMode: ThemeMode) => {
    setMode(newMode)
    localStorage.setItem('theme-mode', newMode)
    
    if (newMode === 'dark') {
      setActiveTheme(themes.midnightGlass)
      localStorage.setItem('theme-active', 'midnightGlass')
    } else if (newMode === 'light') {
      setActiveTheme(themes.babyPearl)
      localStorage.setItem('theme-active', 'babyPearl')
    }
  }

  const handleSetGlassSettings = (settings: GlassSettings) => {
    setGlassSettings(settings)
    localStorage.setItem('theme-glass', JSON.stringify(settings))
  }

  return (
    <ThemeContext.Provider value={{
      mode,
      activeTheme,
      glassSettings,
      setMode: handleSetMode,
      setTheme,
      setGlassSettings: handleSetGlassSettings,
      themes
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
