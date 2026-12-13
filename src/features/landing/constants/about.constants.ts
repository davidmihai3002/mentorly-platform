import { CreditCard, Layers, ShieldCheck } from 'lucide-react'
import { ROUTES } from '@/constants'
import type { Benefit } from '../types'

export const ABOUT_TEXT = {
  pageTitle: 'Ce este Mentorly – Mentorly',
  eyebrow: 'Mentorat care contează',
  title: 'De ce mentorat și nu meditații?',
  subtitle: 'Învățare practică orientată spre piața muncii reale.',
} as const

export const BENEFITS: readonly Benefit[] = [
  {
    id: 'no-rigid-curriculum',
    icon: Layers,
    title: 'Fără materie rigidă',
    text: 'Fără teorie inutilă. Focus pe provocări reale din industrie, portofolii solide și roadmap-uri personalizate.',
    link: { label: 'Află cum funcționează', to: ROUTES.quiz },
  },
  {
    id: 'verified-mentors',
    icon: ShieldCheck,
    title: 'Mentori calificați & validați',
    text: 'Fiecare mentor este verificat riguros pentru a asigura expertiza reală și experiență practică.',
    link: {
      label: 'Procesul de verificare',
      info: {
        title: 'Verificarea mentorilor',
        text: 'Mentorii trimit profilul profesional și documentele pentru analiză manuală. Înscrierea sau trimiterea unei cereri nu înseamnă aprobare automată.',
      },
    },
  },
  {
    id: 'safe-payments',
    icon: CreditCard,
    title: 'Plăți sigure',
    text: 'Banii tăi sunt reținuți în siguranță și transferați mentorului doar după ce sesiunea a avut loc cu succes.',
    link: {
      label: 'Siguranța plăților',
      info: {
        title: 'Siguranța plăților',
        text: 'Parcursul demonstrativ include sumarul, plata și confirmarea rezervării. Nu este efectuată o tranzacție reală; datele de card sunt de test.',
      },
    },
  },
]
