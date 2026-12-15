import { useState } from 'react'
import { LoadingButton, MentorCardSkeleton, Spinner } from '@/components'
import { FEEDBACK_PREVIEW_TEXT as TEXT } from '@/constants'
import { MentorDashboardSkeleton } from '@/features/mentor-dashboard'
import { ComponentsPreviewSection } from './ComponentsPreviewSection'

const DEMO_LOADING_MS = 2000

export function LoadingPreview() {
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  function handleDemo(setLoading: (value: boolean) => void) {
    setLoading(true)
    window.setTimeout(() => setLoading(false), DEMO_LOADING_MS)
  }

  return (
    <ComponentsPreviewSection title={TEXT.loadingTitle} variant="panel">
      <div className="flex items-center gap-5 text-primary">
        <Spinner size="sm" />
        <Spinner />
        <Spinner size="lg" label={TEXT.spinnerLabel} />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <LoadingButton
          isLoading={isLoggingIn}
          loadingLabel={TEXT.loggingIn}
          onClick={() => handleDemo(setIsLoggingIn)}
        >
          {TEXT.login}
        </LoadingButton>
        <LoadingButton isLoading loadingLabel={TEXT.loggingIn}>
          {TEXT.login}
        </LoadingButton>
        <LoadingButton disabled loadingLabel={TEXT.loggingIn}>
          {TEXT.login}
        </LoadingButton>
        <LoadingButton
          variant="outline"
          isLoading={isSaving}
          loadingLabel={TEXT.saving}
          onClick={() => handleDemo(setIsSaving)}
        >
          {TEXT.reset}
        </LoadingButton>
        <LoadingButton variant="outline" isLoading loadingLabel={TEXT.saving}>
          {TEXT.reset}
        </LoadingButton>
        <LoadingButton variant="outline" disabled loadingLabel={TEXT.saving}>
          {TEXT.reset}
        </LoadingButton>
      </div>
      <h3 className="text-base font-semibold text-foreground">{TEXT.skeletonTitle}</h3>
      <div className="grid items-start gap-4 lg:grid-cols-[308px_1fr]">
        <MentorCardSkeleton />
        <MentorCardSkeleton variant="list" />
      </div>
      <h3 className="text-base font-semibold text-foreground">{TEXT.dashboardSkeletonTitle}</h3>
      <MentorDashboardSkeleton />
    </ComponentsPreviewSection>
  )
}
