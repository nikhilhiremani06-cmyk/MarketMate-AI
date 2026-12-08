'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChartLine, Eye, LayoutDashboard, LogOut, Menu, Package, Settings, Star, X } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { RateTicker } from '@/components/app/rate-ticker'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/products', label: 'My Products', icon: Package },
  { href: '/favourites', label: 'My Favourites', icon: Star },
  { href: '/market', label: 'Market Analysis', icon: ChartLine },
  { href: '/settings', label: 'Rates & Settings', icon: Settings, adminOnly: true },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { role, setRole } = useStore()
  const [open, setOpen] = useState(false)
  const items = NAV.filter((item) => !item.adminOnly || role === 'admin')

  const nav = (
    <nav aria-label="Main" className="flex flex-col gap-1">
      {items.map((item) => {
        const active = pathname === item.href
        const Icon = item.icon
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              active
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )

  const footer = (
    <div className="flex flex-col gap-3 border-t border-sidebar-border pt-4">
      <div className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-foreground">
          {role === 'admin' ? 'AD' : <Eye className="size-4" aria-hidden="true" />}
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold text-foreground">{role === 'admin' ? 'Admin' : 'Public viewer'}</span>
          <span className="truncate text-xs text-muted-foreground">{role === 'admin' ? 'Full edit access' : 'Read-only view'}</span>
        </div>
      </div>
      <Link
        href="/"
        onClick={() => setRole('admin')}
        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
      >
        <LogOut className="size-4" aria-hidden="true" />
        {role === 'admin' ? 'Sign out' : 'Admin sign in'}
      </Link>
    </div>
  )

  return (
    <div className="flex min-h-dvh bg-background">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-8 border-r border-sidebar-border bg-sidebar p-5 lg:flex">
        <Logo />
        <div className="flex flex-1 flex-col">{nav}</div>
        {footer}
      </aside>

      {open && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <aside className="relative flex h-full w-72 flex-col gap-8 border-r border-sidebar-border bg-sidebar p-5">
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="rounded-md p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex flex-1 flex-col">{nav}</div>
            {footer}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-background/90 px-4 py-3 backdrop-blur md:px-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground lg:hidden"
          >
            <Menu className="size-5" />
          </button>
          <RateTicker />
        </header>
        {role === 'viewer' && (
          <div className="border-b border-border bg-secondary px-4 py-2 text-center text-xs text-muted-foreground md:px-8">
            You&apos;re viewing the public dashboard in read-only mode.{' '}
            <Link href="/" className="font-medium text-primary underline underline-offset-4">
              Sign in as admin
            </Link>{' '}
            to edit products and rates.
          </div>
        )}
        <main className="flex flex-1 flex-col gap-6 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  )
}
