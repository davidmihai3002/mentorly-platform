import type { ContactChannel } from '../types'

type ContactChannelCardProps = {
  channel: ContactChannel
}

export function ContactChannelCard({ channel }: ContactChannelCardProps) {
  const Icon = channel.icon

  return (
    <li className="flex gap-3 rounded-[16px] border border-border bg-card p-4 shadow-card-soft">
      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-link/20 bg-selected text-link">
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-[13px] font-medium text-muted-foreground">{channel.label}</span>
        {channel.href ? (
          <a
            href={channel.href}
            className="w-fit rounded-sm text-base font-medium break-words text-foreground hover:text-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
          >
            {channel.value}
          </a>
        ) : (
          <span className="text-base font-medium text-foreground">{channel.value}</span>
        )}
        {channel.hint && <span className="text-xs text-link">{channel.hint}</span>}
      </div>
    </li>
  )
}
