'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type Mode = 'signin' | 'signup'

export function LoginCard() {
  const router = useRouter()
  const [mode, setMode] = useState<Mode>('signin')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    setError(null)
    setPending(true)
    router.push('/dashboard')
  }

  const isSignup = mode === 'signup'

  return (
    <section
      aria-labelledby="login-title"
      className="w-full rounded-2xl border border-border bg-card p-6 shadow-2xl md:p-8 lg:max-w-md"
    >
      <span className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
        <Lock className="size-4" aria-hidden="true" />
      </span>
      <p className="mt-6 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Admin access</p>
      <h2 id="login-title" className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
        {isSignup ? 'Create your workspace.' : 'Welcome back.'}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {isSignup ? 'Set up the admin account for your business.' : 'Sign in to manage your business workspace.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
        {isSignup && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="business">Business name</Label>
            <Input id="business" name="business" placeholder="Shree Jewellers" className="h-11" />
          </div>
        )}
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email address</Label>
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@business.com" className="h-11" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={isSignup ? 'new-password' : 'current-password'}
            placeholder="Enter your password"
            className="h-11"
            required
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" className="h-11 w-full font-semibold" disabled={pending}>
          {pending ? 'Opening workspace…' : isSignup ? 'Create admin account' : 'Sign in'}
          <ArrowRight data-icon="inline-end" aria-hidden="true" />
        </Button>
      </form>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        {isSignup ? 'Already have an account? ' : 'First time here? '}
        <button
          type="button"
          onClick={() => {
            setError(null)
            setMode(isSignup ? 'signin' : 'signup')
          }}
          className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
        >
          {isSignup ? 'Sign in instead' : 'Set up your admin account'}
        </button>
      </p>

      <div className="mt-6 border-t border-border pt-4 text-center">
        <Link
          href="/dashboard?view=public"
          className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Explore the public dashboard
          <ArrowRight className="size-3" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
