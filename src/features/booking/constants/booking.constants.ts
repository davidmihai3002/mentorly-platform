import { TIME_ZONE, TIME_ZONE_LABEL, TIME_ZONE_TEXT } from '@/constants'
import { formatLei } from '@/utils'
export const BOOKING_TEXT = {
  pageTitle: 'Rezervare – Mentorly',
  title: 'Alege momentul potrivit',
  subtitle: (mentor: string, topic: string) => `Sesiune individuală cu ${mentor} · ${topic}.`,
  previousMonth: 'Luna anterioară',
  nextMonth: 'Luna următoare',
  calendarLegend: 'Albastru deschis: disponibil · Albastru închis: selectat',
  chooseTime: 'Alege ora sesiunii',
  duration: '60 minute',
  chooseFromAvailable: 'Alege dintre intervalele disponibile.',
  busy: 'Ocupat',
  justBooked: 'Tocmai rezervat',
  noTimeSelected: 'Nicio oră selectată',
  slotTakenTitle: (start: string) => `Ora ${start} tocmai a fost rezervată`,
  slotTakenText:
    'Alt cursant a confirmat înaintea ta. Alege altă oră — îți arătăm cele mai apropiate.',
  slotTakenAction: 'Vezi alte ore libere',
  slotsLabel: 'Intervale orare',
  sessionWith: (mentor: string) => `Sesiune cu ${mentor}`,
  noSlots: 'Nu există intervale libere în această zi.',
  continueToSummary: 'Continuă spre sumar',
  backToMentor: 'Înapoi la mentor',
  notFoundTitle: 'Rezervarea nu poate fi deschisă',
  notFoundText: 'Mentorul nu a fost găsit sau nu are intervale disponibile.',
  backToSearch: 'Înapoi la căutare',
  weekdays: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  weekdayNames: ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'],
} as const

export const STEPS_TEXT = {
  label: 'Pașii rezervării',
  steps: ['Sumar comandă', 'Plată', 'Confirmare'],
} as const

export const SUMMARY_TEXT = {
  pageTitle: 'Verifică rezervarea – Mentorly',
  title: 'Verifică rezervarea',
  subtitle: 'Mai e un singur pas până la următoarea conversație care contează.',
  accepted: 'Cerere de mentorat acceptată',
  mentorMeta: (topic: string) => `${topic} · Mentorat 1-la-1`,
  sessionTitle: 'Sesiune individuală · 60 minute',
  timezone: TIME_ZONE_LABEL,
  format: 'Online · Limba română',
  objective: 'Obiectiv: code review și integrare API în proiectul de lecturi.',
  changeSlot: 'Schimbă data și ora',
  rescheduleNote:
    'Reprogramarea se discută cu cel puțin 24 de ore înainte, conform condițiilor mentorului.',
  orderTitle: 'Sumar comandă',
  sessionLine: '1 × sesiune',
  fees: 'Taxe suplimentare',
  total: 'Total de plată',
  oneOff: 'Plată unică · Fără abonament automat.',
  continueToPayment: 'Continuă la plată',
  securedBy: 'Plată securizată prin Stripe',
  beforePaymentTitle: 'Înainte de plată',
  beforePaymentText: 'Ai discutat potrivirea cu mentorul și cererea a fost acceptată.',
} as const

export const PAYMENT_TEXT = {
  pageTitle: 'Finalizează plata – Mentorly',
  title: 'Finalizează plata',
  subtitle: 'Verifică detaliile și confirmă sesiunea de mentorat.',
  paymentTitle: 'Date de plată',
  provider: 'Stripe',
  billingTitle: 'Detalii de facturare',
  orderTitle: 'Comanda ta',
  orderMeta: `60 minute · ${TIME_ZONE}`,
  session: 'Sesiune',
  total: 'Total',
  receiptNote: 'Confirmarea și factura vor fi trimise la adresa de email.',
  pay: (amount: number) => `Plătește ${formatLei(amount)}`,
  cardNote: 'Datele cardului sunt procesate de Stripe. Mentorly nu stochează numărul cardului.',
  backToSummary: 'Înapoi la sumar',
  terms: 'Accept Termenii și condițiile și politica de reprogramare a mentorului.',
  processing: 'Se procesează plata…',
  processingNote: 'Nu închide și nu reîncărca pagina. De obicei durează câteva secunde.',
  processingSecure: 'Plată securizată prin Stripe',
} as const

export const DECLINED_TEST_CARD = '4000000000000002'

export const PAYMENT_HOLD_MINUTES = 15

export const PAYMENT_FAILED_TEXT = {
  pageTitle: 'Plata nu a fost procesată – Mentorly',
  title: 'Plata nu a fost procesată',
  subtitle: `Nu ți-am retras niciun ban. Locul tău la sesiune e păstrat încă ${PAYMENT_HOLD_MINUTES} minute.`,
  tag: (amount: number) => `Plată refuzată · ${formatLei(amount)}`,
  heading: 'Banca a refuzat tranzacția',
  reason:
    'Motiv posibil: fonduri insuficiente, card expirat sau plată online dezactivată. Încearcă alt card sau contactează banca.',
  hold: (time: string) => `Rezervare ML-2026-024 · păstrată până la ${time}`,
  retry: 'Încearcă din nou plata',
  otherCard: 'Folosește alt card',
  blockedTitle: 'Vezi o sumă blocată în aplicația băncii?',
  blockedText:
    'Este doar o pre-autorizare și se deblochează automat în 1–3 zile lucrătoare. Pentru ajutor scrie-ne la Contact.',
  reschedule: 'Ai nevoie de alt interval? Cere reprogramarea cu cel puțin 24 de ore înainte.',
} as const

export const CONFIRMATION_TEXT = {
  pageTitle: 'Rezervare confirmată – Mentorly',
  title: 'Rezervarea ta este confirmată',
  subtitle: 'Totul este pregătit pentru următorul tău pas.',
  paid: (amount: number) => `Plată reușită · ${formatLei(amount)}`,
  greeting: (name?: string) => (name ? `Ne vedem la sesiune, ${name}!` : 'Ne vedem la sesiune!'),
  emailSent: (email?: string) =>
    email
      ? `Confirmarea și factura au fost trimise la ${email}.`
      : 'Confirmarea și factura au fost trimise pe email.',
  sessionMeta: `60 minute · Online · ${TIME_ZONE}`,
  reference: (amount: number, last4?: string) =>
    ['Rezervare ML-2026-024', last4 && `Card •••• ${last4}`, `Achitat ${formatLei(amount)}`]
      .filter(Boolean)
      .join(' · '),
  viewSession: 'Vezi sesiunea',
  addToCalendar: 'Adaugă în calendar',
  nextSteps: [
    {
      title: '01 · Pregătește proiectul',
      text: 'Trimite repository-ul și întrebările înainte de întâlnire.',
    },
    {
      title: '02 · Deschide sesiunea',
      text: 'Linkul de conectare este disponibil în detaliile rezervării.',
    },
    {
      title: '03 · Urmărește progresul',
      text: 'Păstrează notițele și pașii următori în spațiul tău personal.',
    },
  ],
  rescheduleHint: 'Ai nevoie de alt interval?',
  rescheduleLink: 'Cere reprogramarea cu cel puțin 24 de ore înainte.',
} as const

export const RESCHEDULE_TEXT = {
  pageTitle: 'Reprogramează sesiunea – Mentorly',
  title: 'Reprogramează sesiunea',
  subtitle: 'Alege un nou interval din disponibilitatea mentorului.',
  currentTitle: 'Programare actuală',
  currentMeta: `60 minute · Online · ${TIME_ZONE}`,
  currentNote:
    'Poți solicita reprogramarea cu minimum 24 de ore înainte. Rezervarea actuală rămâne valabilă până confirmi schimbarea.',
  noExtraCost: 'Fără plată suplimentară pentru această schimbare de interval.',
  confirm: 'Confirmă reprogramarea',
  keep: 'Păstrează programarea actuală',
  messageLabel: 'Mesaj pentru mentor · opțional',
  messagePlaceholder: 'A intervenit o schimbare în programul meu. Mulțumesc pentru flexibilitate!',
  sameSlot: 'Alege un interval diferit de programarea actuală.',
  confirmedPageTitle: 'Sesiune reprogramată – Mentorly',
  confirmedTitle: 'Sesiunea a fost reprogramată',
  confirmedSubtitle: 'Noul interval este confirmat. Planul tău de învățare continuă.',
  confirmedBadge: 'Reprogramare confirmată',
  confirmedHeadline: 'Noul moment, aceeași direcție.',
  bookingLine: (mentor: string) => `Rezervare · ${mentor} · Sesiune 1-la-1`,
  previous: 'Interval anterior · eliberat',
  next: 'Noul interval · confirmat',
  meta: `${TIME_ZONE_TEXT} · Online · 60 minute`,
  notified: (amount: number, email?: string) =>
    `Mentorul a fost notificat. Confirmarea actualizată a fost trimisă ${email ? `la ${email}` : 'pe email'}. Plata de ${formatLei(amount)} rămâne asociată sesiunii.`,
  viewUpdated: 'Vezi sesiunea actualizată',
  updateCalendar: 'Actualizează calendarul',
} as const

export const SESSION_TOPICS: Readonly<Record<string, string>> = {
  'mihai-popescu': 'Frontend & React',
}

export { BOOKING_PARAM_KEYS } from '@/constants'

export const MESSAGE_MAX_LENGTH = 500

export const PAYMENT_ERRORS = {
  email: 'Introdu o adresă de email validă.',
  cardholder: 'Introdu numele de pe card.',
  cardNumber: 'Numărul cardului nu este valid.',
  expiry: 'Folosește formatul LL / AA, cu o dată viitoare.',
  cvc: 'CVC-ul are 3 sau 4 cifre.',
  address: 'Introdu adresa de facturare.',
  city: 'Introdu localitatea.',
  postalCode: 'Codul poștal are 6 cifre.',
  terms: 'Trebuie să accepți termenii ca să continui.',
} as const

export const COUNTRY_OPTIONS = [{ value: 'RO', label: 'România' }] as const
