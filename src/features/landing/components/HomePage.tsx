import { cn } from 'cn'
import { AppLink } from '@/components'
import {
  LAYOUT_CONTAINER_CLASS,
  ROUNDED_BUTTON_CLASS,
  ROUNDED_OUTLINE_CLASS,
  ROUNDED_PRIMARY_CLASS,
} from '@/constants'
import { HOME_TEXT, LANDING_LINKS } from '../constants'
import { HeroIllustration } from './HeroIllustration'

const HERO_BUTTON_CLASS = 'xl:min-h-12 xl:px-7 xl:text-lg'

export function HomePage() {
  return (
    <section
      aria-labelledby="home-title"
      className={cn(
        LAYOUT_CONTAINER_CLASS,
        'grid flex-1 items-center gap-10 py-10 lg:min-h-[494px] lg:grid-cols-[427px_1fr] lg:items-start lg:gap-6 lg:py-0 xl:max-w-none xl:grid-cols-[minmax(0,min(640px,40vw))_minmax(0,1fr)] xl:content-center xl:items-center xl:gap-12 xl:pt-[4svh] xl:pr-20 xl:pb-[10svh] xl:pl-[calc((100%-1024px)/2+5rem)]',
      )}
    >
      <title>{HOME_TEXT.pageTitle}</title>
      <div className="lg:pt-[11px] xl:pt-0">
        <h1
          id="home-title"
          className="max-w-[427px] text-[clamp(2.25rem,6vw,3rem)] xl:max-w-none xl:text-[clamp(3rem,3.7vw,3.75rem)] leading-[0.99] font-bold tracking-[-1.3px] text-foreground"
        >
          {HOME_TEXT.titleStart} <span className="text-highlight">{HOME_TEXT.titleAccent}</span>
        </h1>
        <p className="mt-3 max-w-[392px] text-lg leading-[1.23] text-foreground xl:mt-5 xl:max-w-[520px] xl:text-pretty xl:text-[clamp(1.125rem,1.3vw,1.5rem)]">
          {HOME_TEXT.lead}
        </p>
        <div className="mt-[18px] flex flex-wrap gap-3 xl:mt-8 xl:gap-4">
          <AppLink
            to={LANDING_LINKS.findMentor}
            className={cn(ROUNDED_BUTTON_CLASS, ROUNDED_PRIMARY_CLASS, HERO_BUTTON_CLASS)}
          >
            {HOME_TEXT.findMentor}
          </AppLink>
          <AppLink
            to={LANDING_LINKS.becomeMentor}
            className={cn(ROUNDED_BUTTON_CLASS, ROUNDED_OUTLINE_CLASS, HERO_BUTTON_CLASS)}
          >
            {HOME_TEXT.becomeMentor}
          </AppLink>
        </div>
      </div>
      <HeroIllustration className="mx-auto w-full max-w-[460px] lg:mt-6 lg:max-w-none xl:mt-0 xl:h-auto xl:max-h-[clamp(360px,62svh,680px)] xl:justify-self-end" />
    </section>
  )
}
