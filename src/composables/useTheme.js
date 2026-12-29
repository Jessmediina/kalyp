import { ref } from 'vue'

const theme = ref('dark')

function apply() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.classList.add('dark')
  root.style.colorScheme = 'dark'
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', '#0b0b0c')
  theme.value = 'dark'
}

function initTheme() {
  apply()
  try {
    window.localStorage.setItem('kalypcode-theme', 'dark')
  } catch {}
}

function toggleTheme() {
  apply()
}

function setTheme() {
  apply()
}

export function useTheme() {
  return { theme, initTheme, toggleTheme, setTheme }
}
