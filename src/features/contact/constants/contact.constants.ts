import { Mail, MapPin, Phone } from 'lucide-react'
import type { ContactChannel } from '../types'

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  subjectMin: 3,
  subjectMax: 120,
  messageMin: 10,
  messageMax: 1000,
} as const

export const CONTACT_ROLES = [
  { value: 'cursant', label: 'Cursant' },
  { value: 'mentor', label: 'Mentor' },
  { value: 'partener', label: 'Partener' },
] as const

export const CONTACT_TEXT = {
  pageTitle: 'Contact – Mentorly',
  eyebrow: 'Suntem aici pentru tine',
  title: 'Contactează echipa Mentorly',
  subtitle:
    'Ești cursant, mentor sau partener? Scrie-ne pentru întrebări, suport sau remedieri. Suntem aici să te ajutăm să mergi mai departe.',
  channelsTitle: 'Hai să vorbim',
  channelsHint: 'Alege modul de contact potrivit pentru tine.',
  formTitle: 'Trimite-ne un mesaj',
  formHint: 'Spune-ne cu ce te putem ajuta.',
  nameLabel: 'Nume complet',
  namePlaceholder: 'Numele și prenumele',
  emailLabel: 'Adresă de e-mail',
  emailPlaceholder: 'exemplu@email.ro',
  roleLabel: 'Rol',
  rolePlaceholder: 'Cursant / Mentor / Partener',
  subjectLabel: 'Subiect',
  subjectPlaceholder: 'Despre ce ai vrea să vorbim?',
  messageLabel: 'Mesaj',
  messagePlaceholder: 'Descrie întrebarea sau problema întâmpinată…',
  consentPrefix: 'Sunt de acord cu prelucrarea datelor personale, conform',
  consentLink: 'Politicii de confidențialitate',
  submit: 'Trimite mesajul',
  submitNote: 'Îți răspundem la adresa de e-mail completată mai sus.',
  sent: 'Mesajul a fost trimis. Îți răspundem în curând la adresa de e-mail completată.',
  generalTitle: 'Ai o întrebare generală?',
  generalText: 'Găsește răspunsuri și discută cu mentorii și comunitatea Mentorly.',
  generalLink: 'Comunitate & Întrebări frecvente',
} as const

export const CONTACT_ERRORS = {
  name: `Introdu un nume de ${CONTACT_LIMITS.nameMin}–${CONTACT_LIMITS.nameMax} de caractere.`,
  email: 'Introdu o adresă de e-mail validă.',
  role: 'Alege rolul tău.',
  subject: `Introdu un subiect de ${CONTACT_LIMITS.subjectMin}–${CONTACT_LIMITS.subjectMax} de caractere.`,
  message: `Scrie un mesaj de ${CONTACT_LIMITS.messageMin}–${CONTACT_LIMITS.messageMax} de caractere.`,
  consent: 'Confirmă acordul pentru prelucrarea datelor personale.',
} as const

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    id: 'email',
    icon: Mail,
    label: 'E-mail',
    value: 'remedieri@mentorly.ro',
    href: 'mailto:remedieri@mentorly.ro',
    hint: 'Pentru remedieri și suport',
  },
  {
    id: 'phone',
    icon: Phone,
    label: 'Telefon',
    value: '+40 744 920 351',
    href: 'tel:+40744920351',
  },
  { id: 'address', icon: MapPin, label: 'Adresă / Sediu', value: 'Iași, Bulevardul Carol I nr. 4' },
]

export const CONTACT_FIELD_CLASS =
  'min-h-10 w-full rounded-[10px] border border-border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-invalid:border-destructive'
