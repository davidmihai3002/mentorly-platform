export const LOGIN_ERROR_TYPES = {
  credentials: 'credentials',
  server: 'server',
} as const

export const LOGIN_TEXT = {
  pageTitle: 'Autentificare – Mentorly',
  title: 'Autentificare',
  divider: 'sau cu email',
  emailLabel: 'Adresă de email',
  emailPlaceholder: 'exemplu@email.ro',
  passwordLabel: 'Parolă',
  forgotPassword: 'Ai uitat parola?',
  showPassword: 'Arată parola',
  hidePassword: 'Ascunde parola',
  submit: 'Intră în cont',
  submitting: 'Se conectează…',
  credentialsTitle: 'Email sau parolă incorectă',
  credentialsText: 'Verifică datele introduse. După 5 încercări contul se blochează 15 minute.',
  credentialsAction: 'Ai uitat parola? Resetează →',
  noAccount: 'Nu ai cont?',
  registerMentee: 'Înregistrează-te ca și cursant',
  registerMentor: 'Înregistrează-te ca mentor',
  loggedOut: 'Te-ai deconectat cu succes.',
} as const
