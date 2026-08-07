import { Header } from '@/components/header'
import { Outlet } from 'react-router-dom'

export const RootLayout = () => (
  <>
    <Header />
    <main>
      <Outlet />
    </main>
  </>
)
