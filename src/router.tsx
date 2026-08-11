import { RootLayout } from '@/components/layout/root-layout'
import { Simulation } from '@/pages/simulation'
import { createBrowserRouter } from 'react-router-dom'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <Simulation />,
      },
      {
        path: '/result',
        element: <h1>Resultado</h1>,
      },
      {
        path: '/history',
        element: <h1>Histórico</h1>,
      },
    ],
  },
])
