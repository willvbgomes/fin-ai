import { createBrowserRouter } from 'react-router-dom'

export const router = createBrowserRouter([
  {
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
