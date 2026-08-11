import { ThemeContext } from '@/contexts/theme-provider'
import { useContext } from 'react'

export const useTheme = () => {
  const context = useContext(ThemeContext)

  if (context === undefined) {
    throw new Error('useTheme must be used within ThemeProvider')
  }

  return context
}
