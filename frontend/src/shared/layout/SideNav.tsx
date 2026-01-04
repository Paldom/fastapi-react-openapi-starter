import { memo } from 'react'
import { NavLink } from 'react-router-dom'
import { Activity, ListChecks, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'
import { useUIStore } from '@/shared/store/ui'

export const SideNav = memo(() => {
  const { t } = useTranslation()
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed)

  const navItems = [
    { to: '/', label: t('nav.tasks'), icon: ListChecks },
    { to: '/health', label: t('nav.health'), icon: Activity },
    { to: '/users', label: t('nav.users'), icon: Users },
  ] as const

  return (
    <aside
      className={cn(
        'flex flex-col border-r bg-background transition-all duration-300',
        sidebarCollapsed ? 'w-16' : 'w-64'
      )}
    >
      <nav className="flex-1 space-y-1 p-4" aria-label="Main navigation">
        {navItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )
              }
              end
            >
              <Icon className="h-5 w-5 flex-shrink-0" aria-hidden />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
})

SideNav.displayName = 'SideNav'
