import { Button } from '@/components/button'
import { Logo } from '@/components/logo'
import { Clock, TrendingUp, Wallet } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const Header = () => {
  const navigate = useNavigate()

  return (
    <header className="border-border border-b px-6 py-3">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary flex h-9 w-9 items-center justify-center rounded-full">
            <Wallet size={20} className="text-primary-foreground" />
          </div>
          <Logo />
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="secondary"
            icon={TrendingUp}
            onClick={() => navigate('/')}
          >
            <span className="hidden sm:inline">Nova Simulação</span>
          </Button>

          <Button
            variant="ghost"
            icon={Clock}
            onClick={() => navigate('/history')}
          >
            <span className="hidden sm:inline">Histórico</span>
          </Button>
        </div>
      </nav>
    </header>
  )
}
