import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from './components/layout/root-layout'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <h1>Formulário</h1>,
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
