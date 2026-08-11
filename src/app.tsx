import { router } from '@/router'
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from './contexts/theme-provider'

const App = () => (
  <ThemeProvider>
    <RouterProvider router={router} />
  </ThemeProvider>
)

export default App
