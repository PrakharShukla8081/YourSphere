/**
 * Theme utility functions for yourSphere
 * Provides helper functions for working with theme CSS variables
 */

/**
 * Get a CSS variable value from the root element
 */
export function getThemeVar(name: string): string {
  if (typeof window === 'undefined') return ''
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

/**
 * Set a CSS variable value on the root element
 */
export function setThemeVar(name: string, value: string): void {
  if (typeof window === 'undefined') return
  document.documentElement.style.setProperty(name, value)
}

/**
 * Convert hex color to RGB format
 */
export function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
    : '0,0,0'
}

/**
 * Theme-aware class names for common patterns
 */
export const themeClasses = {
  // Background classes
  bg1: 'bg-[var(--bg1)]',
  bg2: 'bg-[var(--bg2)]',
  bgCard: 'bg-[rgba(var(--card-rgb),0.95)]',
  bgCardGlass: 'bg-[rgba(var(--card-rgb),var(--glass-opacity))]',
  
  // Text classes
  text: 'text-[var(--text)]',
  textMuted: 'text-[var(--muted)]',
  textPrimary: 'text-[var(--primary)]',
  textAccent: 'text-[var(--accent)]',
  
  // Button classes
  button: 'bg-[var(--primary)] text-white hover:opacity-90',
  buttonOutline: 'border border-[rgba(var(--primary-rgb),0.3)] bg-[rgba(var(--card-rgb),0.9)] hover:bg-[var(--accent)] hover:text-white',
  
  // Card classes
  card: 'glass rounded-2xl border border-[rgba(var(--primary-rgb),0.2)]',
  cardSolid: 'bg-[rgba(var(--card-rgb),0.95)] rounded-2xl border border-[rgba(var(--primary-rgb),0.2)]',
  
  // Border classes
  border: 'border border-[rgba(var(--primary-rgb),0.2)]',
  borderAccent: 'border-[var(--primary)]',
}

/**
 * CSS variable names used in the theme system
 */
export const themeVars = {
  bg1: '--bg1',
  bg2: '--bg2',
  sidebarRgb: '--sidebar-rgb',
  cardRgb: '--card-rgb',
  primary: '--primary',
  primaryRgb: '--primary-rgb',
  accent: '--accent',
  accentRgb: '--accent-rgb',
  text: '--text',
  muted: '--muted',
  shadowRgb: '--shadow-rgb',
  glassOpacity: '--glass-opacity',
  blur: '--blur',
  radius: '--radius',
  glassBlurActive: '--glass-blur-active',
  borderAlpha: '--border-alpha',
}

/**
 * Utility to apply theme-related inline styles
 */
export function getThemeStyle(property: 'bg1' | 'bg2' | 'primary' | 'accent' | 'text' | 'muted'): React.CSSProperties {
  return {
    [property === 'bg1' ? 'background' : 
     property === 'bg2' ? 'background' :
     property === 'primary' ? 'color' :
     property === 'accent' ? 'color' :
     property === 'text' ? 'color' :
     'color']: `var(--${property})`
  }
}
