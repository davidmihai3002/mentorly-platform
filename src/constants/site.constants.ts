import { ROUTES } from './routes.constants'

export const SITE_TEXT = {
  brand: 'Mentorly',
  mainNavLabel: 'Navigare principală',
  footerNavLabel: 'Linkuri utile',
  login: 'Autentificare',
  register: 'Înregistrare',
  copyright: '© 2026 Mentorly · Creștem împreună.',
  accountMenu: 'Contul meu',
  logout: 'Deconectare',
  skipToContent: 'Sari la conținut',
  openMenu: 'Deschide meniul',
  closeMenu: 'Închide meniul',
  mobileNavLabel: 'Navigare mobilă',
  opensInNewTab: '(se deschide într-o filă nouă)',
  closeWithoutChanges: 'Închide fără modificări',
  close: 'Închide',
  understood: 'Am înțeles',
  demoActionTitle: 'Acțiune demonstrativă',
  demoActionText:
    'Acest prototip prezintă navigarea Mentorly. Nu trimite date și nu efectuează operațiuni reale.',
} as const

export const NAV_LINKS = [
  { label: 'Ce este Mentorly', to: ROUTES.about },
  { label: 'Comunitate Q&A', to: ROUTES.community },
  { label: 'Recenzii', to: ROUTES.reviews },
  { label: 'Parteneri', to: ROUTES.partners },
] as const

export const FOOTER_LINKS = [
  { label: 'Contact', to: ROUTES.contact },
  { label: 'Confidențialitate', to: ROUTES.privacy },
  { label: 'Termeni și condiții', to: ROUTES.terms },
] as const

export const NOT_FOUND_TEXT = {
  pageTitle: 'Pagină negăsită – Mentorly',
  title: 'Pagina nu există (404)',
  subtitle: 'Linkul poate fi greșit sau pagina a fost mutată.',
  backHome: 'Mergi la Acasă',
  findMentor: 'Caută un mentor',
} as const

export const SERVER_ERROR_TEXT = {
  pageTitle: 'Eroare – Mentorly',
  supportCodePrefix: 'ERR-',
  title: 'Ceva n-a mers cum trebuia',
  subtitle: 'Am înregistrat problema și lucrăm la ea. Încearcă din nou peste câteva momente.',
  supportCode: 'Cod pentru suport:',
  reload: 'Reîncarcă pagina',
  backHome: 'Mergi la Acasă',
} as const

export const OFFLINE_TEXT = {
  title: 'Nu ești conectat la internet',
  subtitle:
    'Verifică Wi-Fi-ul sau datele mobile. Pagina se reîncarcă automat când revine conexiunea.',
  retry: 'Reîncearcă',
} as const
