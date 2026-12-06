import { cn } from 'cn'
import { useId } from 'react'
import { LAYOUT_CONTAINER_CLASS } from '@/constants'
import { CONTACT_CHANNELS, CONTACT_TEXT } from '../constants'
import { ContactChannelCard } from './ContactChannelCard'
import { ContactForm } from './ContactForm'
import { ContactGeneralCard } from './ContactGeneralCard'

export function ContactPage() {
  const titleId = useId()

  return (
    <div className={cn(LAYOUT_CONTAINER_CLASS, 'flex flex-col gap-10 py-10 sm:py-14')}>
      <title>{CONTACT_TEXT.pageTitle}</title>
      <header className="flex flex-col items-center gap-2 text-center">
        <p className="text-sm font-bold tracking-[0.08em] text-link uppercase">
          {CONTACT_TEXT.eyebrow}
        </p>
        <h1 className="text-[clamp(2rem,5vw,2.5625rem)] leading-[1.15] font-bold text-balance text-foreground">
          {CONTACT_TEXT.title}
        </h1>
        <p className="max-w-[560px] text-base leading-[1.5] text-link-muted">
          {CONTACT_TEXT.subtitle}
        </p>
      </header>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section aria-labelledby={titleId} className="flex flex-col gap-4">
          <header className="flex flex-col gap-1">
            <h2 id={titleId} className="text-2xl font-bold text-foreground">
              {CONTACT_TEXT.channelsTitle}
            </h2>
            <p className="text-sm text-muted-foreground">{CONTACT_TEXT.channelsHint}</p>
          </header>
          <ul className="flex flex-col gap-3">
            {CONTACT_CHANNELS.map((channel) => (
              <ContactChannelCard key={channel.id} channel={channel} />
            ))}
          </ul>
          <ContactGeneralCard />
        </section>
        <ContactForm />
      </div>
    </div>
  )
}
