'use client'

import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useStore } from '@/lib/store'

export function RoleFromQuery() {
  const params = useSearchParams()
  const { setRole } = useStore()
  const view = params.get('view')

  useEffect(() => {
    if (view === 'public') setRole('viewer')
  }, [view, setRole])

  return null
}
