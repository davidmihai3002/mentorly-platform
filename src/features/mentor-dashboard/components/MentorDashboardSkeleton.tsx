import { SectionCard, Skeleton } from '@/components'
import { FEEDBACK_TEXT } from '@/constants'
import { DASHBOARD_TEXT } from '../constants/dashboard.constants'

const CARD_CLASS = 'rounded-[16px] border border-border bg-card'
const ROW_CLASS = 'flex flex-col gap-2 rounded-[12px] border border-border bg-background/60 p-3'
const STAT_COUNT = 4
const BAR_HEIGHTS = ['h-16', 'h-20', 'h-28', 'h-32'] as const
const SESSION_ROWS = 3
const WEEK_DAYS = 7
const STUDENT_ROWS = 3

function range(count: number) {
  return Array.from({ length: count }, (_, index) => index)
}

export function MentorDashboardSkeleton() {
  return (
    <div role="status" aria-busy="true" className="flex flex-col gap-5">
      <span className="sr-only">{FEEDBACK_TEXT.loading}</span>
      <div aria-hidden="true" className="flex flex-col gap-3">
        <Skeleton className="h-7 w-48" />
        <p className="text-sm text-muted-foreground">{DASHBOARD_TEXT.subtitle}</p>
        <ul className="flex flex-wrap gap-2">
          {DASHBOARD_TEXT.sections.map((section) => (
            <li
              key={section.id}
              className="inline-flex min-h-[26px] items-center rounded-[13px] bg-tag px-2.5 text-[11px] text-foreground"
            >
              {section.label}
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className="flex flex-col gap-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {range(STAT_COUNT).map((index) => (
            <div key={index} className={`${CARD_CLASS} flex flex-col gap-3 p-4`}>
              <Skeleton className="h-3 w-3/5" />
              <Skeleton className="h-6 w-2/5" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <SectionCard title={DASHBOARD_TEXT.earningsTitle}>
            <Skeleton className="h-3 w-1/2" />
            <div className="flex h-40 items-end gap-4">
              {BAR_HEIGHTS.map((height) => (
                <div key={height} className="flex flex-1 flex-col gap-2">
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className={`${height} w-full rounded-md`} />
                </div>
              ))}
            </div>
            <Skeleton className="h-10 w-full" />
          </SectionCard>
          <SectionCard title={DASHBOARD_TEXT.upcomingTitle}>
            {range(SESSION_ROWS).map((index) => (
              <div key={index} className={ROW_CLASS}>
                <Skeleton className="h-3 w-2/5" />
                <Skeleton className="h-3 w-3/5" />
              </div>
            ))}
            <Skeleton className="h-10 w-full" />
          </SectionCard>
        </div>
        <div className={`${CARD_CLASS} flex flex-col gap-4 p-5`}>
          <Skeleton className="h-4 w-40" />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {range(WEEK_DAYS).map((index) => (
              <div key={index} className={ROW_CLASS}>
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-3 w-4/5" />
              </div>
            ))}
          </div>
        </div>
        <SectionCard title={DASHBOARD_TEXT.studentsTitle}>
          {range(STUDENT_ROWS).map((index) => (
            <div key={index} className="grid gap-2 sm:grid-cols-3">
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-3 w-3/5" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </SectionCard>
      </div>
    </div>
  )
}
