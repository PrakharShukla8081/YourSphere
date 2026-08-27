"use client"

import { useTheme } from './ThemeProvider'
import { Settings, Sun, Moon, Monitor, X } from 'lucide-react'
import { useState } from 'react'

interface ThemePanelProps {
  onClose?: () => void
}

export function ThemePanel({ onClose }: ThemePanelProps) {
  const { mode, setMode, setTheme, glassSettings, setGlassSettings, themes } = useTheme()
  const [isOpen, setIsOpen] = useState(true)

  const themeList = Object.entries(themes)
  
  const handleClose = () => {
    setIsOpen(false)
    onClose?.()
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
        onClick={handleClose}
      />

      {/* Panel */}
      <div className="fixed right-4 top-20 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden z-50 glass border border-[rgba(var(--primary-rgb),0.15)]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[rgba(var(--primary-rgb),0.1)]">
          <h3 className="text-lg font-bold text-[var(--text)]">Theme Studio</h3>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg hover:bg-[rgba(var(--primary-rgb),0.1)] text-[var(--text)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto bg-[var(--card)]">
          {/* Theme Mode */}
          <div>
            <label className="text-sm font-semibold mb-3 block text-[var(--text)]">Theme Mode</label>
            <div className="flex gap-2">
              <button
                onClick={() => setMode('light')}
                className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border transition-all ${
                  mode === 'light'
                    ? 'border-[var(--primary)] bg-[rgba(var(--primary-rgb),0.1)] text-[var(--primary)]'
                    : 'border-[rgba(var(--primary-rgb),0.2)] hover:bg-[rgba(var(--primary-rgb),0.05)] text-[var(--text)]'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span className="text-sm">Light</span>
              </button>
              <button
                onClick={() => setMode('dark')}
                className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border transition-all ${
                  mode === 'dark'
                    ? 'border-[var(--primary)] bg-[rgba(var(--primary-rgb),0.1)] text-[var(--primary)]'
                    : 'border-[rgba(var(--primary-rgb),0.2)] hover:bg-[rgba(var(--primary-rgb),0.05)] text-[var(--text)]'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span className="text-sm">Dark</span>
              </button>
              <button
                onClick={() => setMode('auto')}
                className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border transition-all ${
                  mode === 'auto'
                    ? 'border-[var(--primary)] bg-[rgba(var(--primary-rgb),0.1)] text-[var(--primary)]'
                    : 'border-[rgba(var(--primary-rgb),0.2)] hover:bg-[rgba(var(--primary-rgb),0.05)] text-[var(--text)]'
                }`}
              >
                <Monitor className="w-4 h-4" />
                <span className="text-sm">Auto</span>
              </button>
            </div>
          </div>

          {/* Color Palettes */}
          <div>
            <label className="text-sm font-semibold mb-3 block text-[var(--text)]">Color Palettes</label>
            <div className="grid grid-cols-2 gap-3">
              {themeList.map(([key, theme]) => (
                <button
                  key={key}
                  onClick={() => setTheme(theme)}
                  className="p-3 rounded-lg border border-[rgba(var(--primary-rgb),0.2)] hover:border-[var(--primary)] transition-all bg-[var(--bg1)]"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-6 h-6 rounded-full"
                      style={{ backgroundColor: theme.bg }}
                    />
                    <div
                      className="w-6 h-6 rounded-full"
                      style={{ backgroundColor: theme.primary }}
                    />
                    <div
                      className="w-6 h-6 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                  </div>
                  <span className="text-xs font-medium text-[var(--text)]">{theme.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Glassmorphism Controls */}
          <div>
            <label className="text-sm font-semibold mb-3 block text-[var(--text)]">Glassmorphism</label>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <span className="text-sm text-[var(--text)]">Enable Glass Effect</span>
                <input
                  type="checkbox"
                  checked={glassSettings.enabled}
                  onChange={(e) =>
                    setGlassSettings({ ...glassSettings, enabled: e.target.checked })
                  }
                  className="w-10 h-6 rounded-full bg-[var(--muted)] checked:bg-[var(--primary)] transition-colors"
                />
              </label>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[var(--text)]">Transparency</span>
                  <span className="text-[var(--text)]">{glassSettings.opacity}%</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="85"
                  value={glassSettings.opacity}
                  onChange={(e) =>
                    setGlassSettings({ ...glassSettings, opacity: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[var(--text)]">Blur</span>
                  <span className="text-[var(--text)]">{glassSettings.blur}px</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="34"
                  value={glassSettings.blur}
                  onChange={(e) =>
                    setGlassSettings({ ...glassSettings, blur: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[var(--text)]">Corner Radius</span>
                  <span className="text-[var(--text)]">{glassSettings.radius}px</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="38"
                  value={glassSettings.radius}
                  onChange={(e) =>
                    setGlassSettings({ ...glassSettings, radius: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>


      <style jsx global>{`
        .glass {
          background: rgba(var(--card-rgb), var(--glass-opacity));
          backdrop-filter: blur(var(--glass-blur-active)) saturate(160%);
          -webkit-backdrop-filter: blur(var(--glass-blur-active)) saturate(160%);
          border: 1px solid rgba(255,255,255, 0.55);
          border-radius: var(--radius);
          box-shadow: 
            0 8px 32px rgba(var(--shadow-rgb), 0.12),
            0 2px 8px rgba(var(--shadow-rgb), 0.08);
        }
        
        .noglass .glass {
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
        }

        :root {
          --glass-opacity: 0.46;
          --blur: 20px;
          --radius: 26px;
          --glass-blur-active: 20px;
          --safe-t: env(safe-area-inset-top, 0px);
          --safe-r: env(safe-area-inset-right, 0px);
          --safe-b: env(safe-area-inset-bottom, 0px);
          --safe-l: env(safe-area-inset-left, 0px);
        }

        /* Custom scrollbar for theme panel */
        .max-h-\\[70vh\\]:overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }
        .max-h-\\[70vh\\]:overflow-y-auto::-webkit-scrollbar-track {
          background: var(--bg2);
        }
        .max-h-\\[70vh\\]:overflow-y-auto::-webkit-scrollbar-thumb {
          background: var(--primary);
          border-radius: 3px;
        }
        .max-h-\\[70vh\\]:overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: var(--accent);
        }
      `}</style>
    </>
  )
}
