import type { LegalPageContent, LegalSection } from '../types'

export const PRIVACY_SECTIONS: readonly LegalSection[] = [
  {
    id: 'cine-suntem-si-contact',
    navLabel: 'Cine suntem și contact',
    title: '01 Cine suntem și date de contact',
    items: [
      {
        title: 'Operatorul platformei Mentorly',
        text: 'Operatorul platformei Mentorly, cu sediul în Iași, Bulevardul Carol I nr. 4, este responsabil de prelucrarea datelor personale descrise în această politică.',
      },
      {
        title: 'Cum ne contactezi',
        text: 'E-mail pentru protecția datelor, suport și remedieri: remedieri@mentorly.ro\nTelefon: +40 744 920 351',
      },
      {
        title: 'Angajamentul nostru',
        text: 'Respectăm Regulamentul (UE) 2016/679 (GDPR) și legislația aplicabilă. Prelucrăm datele în mod legal, echitabil și transparent, doar în scopuri determinate și în limita a ceea ce este necesar.',
      },
    ],
  },
  {
    id: 'datele-pe-care-le-colectam',
    navLabel: 'Datele pe care le colectăm',
    title: '02 Ce date cu caracter personal colectăm',
    items: [
      {
        title: 'Identificare, cont și profil',
        text: 'Nume, prenume, adresă de e-mail, număr de telefon, vârstă sau confirmarea eligibilității, informații de profil, precum și rezultatele și răspunsurile din testul inițial și formularul de potrivire (matching).',
      },
      {
        title: 'Activitatea în platformă',
        text: 'Informații despre sesiunile de mentorat și programări, proiecte încărcate pentru feedback, mesaje și interacțiuni în platformă, precum și recenziile pe care le publici.',
      },
      {
        title: 'Facturare și tranzacții',
        text: 'Date necesare facturării și evidenței tranzacțiilor. Plățile sunt procesate securizat prin Stripe / Stripe Connect. Mentorly nu stochează datele complete ale cardului tău bancar.',
      },
      {
        title: 'Date tehnice de utilizare',
        text: 'Adresă IP, tip de dispozitiv și browser, date de conectare și jurnale de utilizare, necesare funcționării și securității platformei. Datele analitice neesențiale sunt prelucrate în condițiile descrise la secțiunea 9.',
      },
    ],
  },
  {
    id: 'scopuri-si-temeiuri-legale',
    navLabel: 'Scopuri și temeiuri legale',
    title: '03 Scopul și temeiul legal al prelucrării',
    items: [
      {
        title: 'Executarea contractului · art. 6 alin. (1) lit. b) GDPR',
        text: 'Creăm și administrăm contul, furnizăm testul de potrivire cu mentorii, programăm și facilităm sesiunile, oferim feedback pe proiecte și procesăm plățile aferente serviciilor solicitate.',
      },
      {
        title: 'Obligații legale · art. 6 alin. (1) lit. c) GDPR',
        text: 'Emitem facturi, păstrăm evidențele financiar-contabile și răspundem solicitărilor legale ale autorităților competente.',
      },
      {
        title: 'Interes legitim · art. 6 alin. (1) lit. f) GDPR',
        text: 'Prevenim abuzurile și fraudele, protejăm platforma și îmbunătățim serviciile, după evaluarea intereselor noastre în raport cu drepturile și libertățile tale.',
      },
      {
        title: 'Consimțământ · art. 6 alin. (1) lit. a) GDPR',
        text: 'Îți cerem acordul pentru prelucrările care îl necesită, inclusiv cookie-urile neesențiale. Îl poți retrage oricând, fără a afecta legalitatea prelucrării anterioare.',
      },
    ],
  },
  {
    id: 'varsta-si-consimtamantul',
    navLabel: 'Vârsta și consimțământul',
    title: '04 Vârsta minimă și consimțământul (16+ ani)',
    items: [
      {
        title: 'Consimțământ digital',
        text: 'Pentru serviciile societății informaționale oferite direct copiilor, atunci când prelucrarea se bazează pe consimțământ, utilizatorii de minimum 16 ani își pot exprima singuri acordul, conform art. 8 GDPR și legislației aplicabile.',
      },
      {
        title: 'Protecția utilizatorilor minori',
        text: 'Pentru minorii sub vârsta aplicabilă este necesar acordul verificabil al părintelui sau reprezentantului legal. Putem solicita informații strict necesare verificării vârstei și a acestui acord. Dacă acordul necesar lipsește, nu continuăm prelucrarea bazată pe acesta.',
      },
      {
        title: 'Reguli de eligibilitate',
        text: 'Consimțământul digital nu înlocuiește regulile de eligibilitate ale platformei și nici cerințele legale privind încheierea contractelor de către minori.',
      },
    ],
  },
  {
    id: 'destinatari-si-transferuri',
    navLabel: 'Destinatari și transferuri',
    title: '05 Cui transmitem datele și transferurile internaționale',
    items: [
      {
        title: 'Doar părților implicate în serviciu',
        text: 'Partajăm numai datele necesare cu mentorul ales, pentru potrivire, comunicare, sesiuni și feedback; cu Stripe / Stripe Connect, pentru plăți; și cu furnizorii de găzduire, cloud și videoconferință, pentru funcționarea serviciului.',
      },
      {
        title: 'Confidențialitate și responsabilitate',
        text: 'Limităm accesul la date în funcție de rol și necesitate. Furnizorii care prelucrează date în numele nostru au obligații de confidențialitate și securitate. Putem comunica date autorităților numai în condițiile legii. Nu vindem date personale către terți.',
      },
      {
        title: 'Transferuri în afara SEE',
        text: 'Dacă serviciile utilizate implică transferuri în afara Spațiului Economic European, acestea au loc doar cu respectarea GDPR: în baza unei decizii de adecvare sau a unor garanții adecvate, precum clauzele contractuale standard ale Comisiei Europene și măsuri suplimentare, dacă sunt necesare. Poți solicita informații despre garanțiile aplicabile la remedieri@mentorly.ro.',
      },
    ],
  },
  {
    id: 'cat-timp-pastram-datele',
    navLabel: 'Cât timp păstrăm datele',
    title: '06 Perioada de stocare a datelor',
    items: [
      {
        title: 'Cât timp avem nevoie de ele',
        text: 'Păstrăm datele pe durata existenței contului și a relației contractuale sau de mentorat, în măsura necesară furnizării serviciilor.',
      },
      {
        title: 'Obligații legale și apărarea drepturilor',
        text: 'Unele date se păstrează și după închiderea contului, pentru perioadele impuse de lege, de exemplu în cazul documentelor financiar-contabile, sau cât este necesar pentru constatarea, exercitarea ori apărarea unui drept în instanță.',
      },
      {
        title: 'La finalul perioadei de păstrare',
        text: 'Datele sunt șterse sau anonimizate, după caz, când scopul și obligațiile de păstrare încetează. Perioada concretă depinde de categoria datelor, scop și cerințele legale aplicabile.',
      },
    ],
  },
  {
    id: 'securitatea-datelor',
    navLabel: 'Securitatea datelor',
    title: '07 Securitatea datelor',
    items: [
      {
        title: 'Protecție tehnică și organizatorică',
        text: 'Aplicăm măsuri tehnice și organizatorice adecvate riscurilor pentru a proteja datele împotriva accesului neautorizat, pierderii, modificării sau divulgării. Accesul este limitat la persoanele care au nevoie de date pentru îndeplinirea atribuțiilor lor.',
      },
      {
        title: 'Siguranța este o responsabilitate comună',
        text: 'Păstrează confidențialitatea datelor de autentificare și nu le transmite altor persoane. Nicio metodă de transmitere sau stocare nu este lipsită de riscuri. Dacă observi o problemă de securitate, contactează-ne la remedieri@mentorly.ro.',
      },
    ],
  },
  {
    id: 'drepturile-tale-gdpr',
    navLabel: 'Drepturile tale GDPR',
    title: '08 Drepturile tale conform GDPR',
    items: [
      {
        title: 'Acces și rectificare',
        text: 'Poți obține confirmarea prelucrării, acces la datele tale și o copie a acestora. Poți cere corectarea informațiilor inexacte sau completarea celor incomplete.',
      },
      {
        title: 'Ștergere și restricționare',
        text: 'Poți solicita ștergerea datelor („dreptul de a fi uitat”) sau restricționarea prelucrării, în condițiile GDPR. Pot exista excepții, de exemplu când păstrarea este impusă de lege.',
      },
      {
        title: 'Portabilitate și opoziție',
        text: 'Poți primi datele pe care ni le-ai furnizat într-un format structurat, utilizat în mod curent și care poate fi citit automat și poți cere transmiterea lor altui operator, dacă sunt îndeplinite condițiile legale. Te poți opune prelucrării bazate pe interes legitim, din motive legate de situația ta particulară.',
      },
      {
        title: 'Retragerea consimțământului',
        text: 'Îți poți retrage consimțământul oricând. Retragerea nu afectează legalitatea prelucrării efectuate înainte de aceasta.',
      },
      {
        title: 'Cum îți exerciți drepturile',
        text: 'Trimite solicitarea la remedieri@mentorly.ro. Putem cere informații proporționale pentru verificarea identității. Răspundem, de regulă, în cel mult o lună; în cazurile prevăzute de GDPR, termenul poate fi prelungit, cu informarea ta.',
      },
      {
        title: 'Dreptul de a depune o plângere',
        text: 'Poți depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP). Informații și modalități de contact: www.dataprotection.ro.',
      },
    ],
  },
  {
    id: 'cookie-uri-si-actualizari',
    navLabel: 'Cookie-uri și actualizări',
    title: '09 Cookie-uri și modificări ale politicii',
    items: [
      {
        title: 'Cookie-uri esențiale și funcționale',
        text: 'Cookie-urile strict necesare susțin autentificarea, securitatea și funcționarea platformei. Cookie-urile funcționale pot reține preferințele tale. Când nu sunt strict necesare, sunt folosite numai cu acordul tău.',
      },
      {
        title: 'Cookie-uri analitice',
        text: 'Ne ajută să înțelegem utilizarea platformei și să îmbunătățim serviciile. Cookie-urile analitice neesențiale sunt activate numai după consimțământ. Îți poți modifica sau retrage opțiunile din setările de cookie-uri; blocarea celor esențiale poate afecta funcționarea platformei.',
      },
      {
        title: 'Cum actualizăm această politică',
        text: 'Putem actualiza politica pentru a reflecta schimbările serviciilor sau cerințelor legale. Publicăm versiunea nouă pe această pagină și modificăm data ultimei actualizări. Te informăm despre schimbările semnificative prin mijloace adecvate și solicităm un nou consimțământ atunci când legea o cere.',
      },
    ],
  },
]

export const PRIVACY_PAGE: LegalPageContent = {
  pageTitle: 'Politica de confidențialitate – Mentorly',
  eyebrow: 'Mentorly · Confidențialitate',
  title: 'Politica de confidențialitate',
  subtitle:
    'Datele tale, tratate cu grijă. Află ce colectăm, de ce avem nevoie de aceste informații și cum îți poți exercita drepturile.',
  tocTitle: 'Pe această pagină',
  tocHint: 'Navigare rapidă pe secțiuni',
  backToToc: 'Înapoi la cuprins',
  tone: 'brand',
  sections: PRIVACY_SECTIONS,
  help: {
    title: 'Ai o întrebare?',
    text: 'Pentru date personale, suport și remedieri:',
    email: 'remedieri@mentorly.ro',
    phone: '+40 744 920 351',
    phoneHref: 'tel:+40744920351',
    note: 'Nu vindem datele tale personale.',
  },
  closing: {
    title: 'Ai întrebări despre datele tale?',
    text: 'Pentru protecția datelor, suport și remedieri, scrie-ne la remedieri@mentorly.ro sau sună la +40 744 920 351.',
    cta: 'Contactează-ne',
  },
}
