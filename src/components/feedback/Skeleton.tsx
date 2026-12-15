import { cn } from 'cn'

type SkeletonProps = {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <span aria-hidden="true" className={cn('skeleton-shimmer block rounded-full', className)} />
  )
}
