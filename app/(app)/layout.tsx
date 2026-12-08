import { Suspense } from 'react'
import { StoreProvider } from '@/lib/store'
import { AppShell } from '@/components/app/app-shell'
import { RoleFromQuery } from '@/components/app/role-from-query'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <Suspense fallback={null}>
        <RoleFromQuery />
      </Suspense>
      <AppShell>{children}</AppShell>
    </StoreProvider>
  )
}
