'use client'

import { useStore } from '@/lib/store'

export function ActivityFeed() {
  const { activity } = useStore()

  return (
    <section aria-labelledby="activity" className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <h2 id="activity" className="text-base font-semibold text-foreground">
        Recent activity
      </h2>
      <ol className="flex flex-col">
        {activity.slice(0, 6).map((item) => (
          <li key={item.id} className="flex gap-3 border-b border-border py-3 last:border-0">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="text-sm text-foreground text-pretty">{item.message}</p>
              <time dateTime={item.at} className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {new Date(item.at).toLocaleString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                  timeZone: 'Asia/Kolkata',
                })}
              </time>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
