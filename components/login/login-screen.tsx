import { TrendingUp } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { LoginCard } from '@/components/login/login-card'

export function LoginScreen() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <Logo />
        <p className="hidden font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:block">
          Your business, in focus.
        </p>
      </header>

      <main className="flex flex-1 flex-col items-stretch gap-12 px-6 pb-12 md:px-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <section className="flex max-w-xl flex-col gap-6 pt-6 lg:pt-0">
          <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            The smarter way to grow
          </p>
          <h1 className="text-5xl font-semibold leading-[0.95] tracking-tighter text-balance text-foreground md:text-7xl">
            Make your next <span className="text-primary">move matter.</span>
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground text-pretty md:text-base">
            Your business has big potential. MarketMate helps you see the bigger picture and turn every insight into
            action.
          </p>
          <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
            <span className="flex size-8 items-center justify-center rounded-md bg-secondary text-primary">
              <TrendingUp className="size-4" aria-hidden="true" />
            </span>
            <p className="text-sm font-medium text-foreground">
              Less guesswork. <span className="text-muted-foreground">More growth.</span>
            </p>
          </div>
        </section>

        <LoginCard />
      </main>
    </div>
  )
}
