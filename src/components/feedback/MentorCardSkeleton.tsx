import { cn } from 'cn'
import { MENTOR_CARD_CLASS } from '@/constants'
import { Skeleton } from './Skeleton'

type MentorCardSkeletonProps = {
  variant?: 'grid' | 'list'
}

export function MentorCardSkeleton({ variant = 'grid' }: MentorCardSkeletonProps) {
  const identity = (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <Skeleton className="size-12 shrink-0" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/5" />
        <Skeleton className="h-3 w-2/5" />
      </div>
    </div>
  )
  const details = (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-6 w-20" />
      </div>
      <Skeleton className="h-3 w-2/5" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-4/5" />
    </div>
  )

  if (variant === 'list') {
    return (
      <div
        aria-hidden="true"
        className={cn(MENTOR_CARD_CLASS, 'flex flex-col gap-4 sm:min-h-[206px] sm:flex-row')}
      >
        <div className="flex flex-1 flex-col gap-3">
          {identity}
          {details}
        </div>
        <div className="flex flex-col gap-3 sm:w-[180px] sm:items-end">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    )
  }

  return (
    <div aria-hidden="true" className={cn(MENTOR_CARD_CLASS, 'flex min-h-[356px] flex-col gap-4')}>
      {identity}
      {details}
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="mt-auto h-10 w-full" />
      <Skeleton className="h-3 w-1/3" />
    </div>
  )
}
