import type { LegalPageContent, LegalSection } from '../types'

export const TERMS_SECTIONS: readonly LegalSection[] = [
  {
    id: 'dispozitii-generale',
    navLabel: 'Dispoziții generale',
    title: '1. Dispoziții generale și acceptarea termenilor',
    items: [
      {
        title: 'Despre Mentorly',
        text: 'Platforma online Mentorly are sediul în Iași, Bulevardul Carol I nr. 4. Ne poți contacta la contact@mentorly.ro pentru informații și la remedieri@mentorly.ro pentru sesizări și remedieri.',
      },
      {
        title: 'Scopul platformei',
        text: 'Mentorly este o platformă digitală dedicată mentoratului de carieră și dezvoltării de competențe aplicate în limba română. Conectăm cursanții cu mentori verificați, pentru învățare practică și îndrumare personalizată.',
      },
      {
        title: 'Acceptarea termenilor',
        text: 'Prin crearea contului, parcurgerea testului inițial sau utilizarea aplicației ori a platformei confirmi că ai citit și accepți acești termeni. Dacă nu îi accepți, nu continua utilizarea. Drepturile imperative prevăzute de lege rămân aplicabile.',
      },
    ],
  },
  {
    id: 'definitii',
    navLabel: 'Definiții',
    title: '2. Definiții',
    items: [
      {
        title: 'Platforma Mentorly',
        text: 'Serviciul digital și funcționalitățile sale pentru evaluare, potrivire cu mentori, comunicare, programări, plăți și urmărirea progresului.',
      },
      {
        title: 'Cursant (Utilizator)',
        text: 'Persoana care folosește Mentorly pentru evaluarea competențelor și accesarea serviciilor de mentorat.',
      },
      {
        title: 'Mentor',
        text: 'Profesionistul verificat în cadrul procesului Mentorly, care oferă îndrumare și feedback în domeniul său de expertiză. Verificarea nu reprezintă o garanție a unui rezultat individual.',
      },
      {
        title: 'Testul Inițial (Diagnostic / Formular de Matching)',
        text: 'Evaluarea inițială a cunoștințelor, obiectivelor și preferințelor cursantului, utilizată pentru recomandări relevante.',
      },
      {
        title: 'Sesiune de Mentorat',
        text: 'Întâlnirea 1-la-1 dintre cursant și mentor: call introductiv gratuit, sesiune plătită individual sau sesiune inclusă într-un abonament ori program.',
      },
    ],
  },
  {
    id: 'cont-si-eligibilitate',
    navLabel: 'Cont și eligibilitate',
    title: '3. Crearea contului, eligibilitate și siguranță',
    items: [
      {
        title: 'Date reale și responsabilitate',
        text: 'Furnizează informații corecte, complete și actualizate. Ești responsabil pentru utilizarea contului tău; nu îl transfera și nu permite accesul neautorizat.',
      },
      {
        title: 'Vârsta minimă și acordul GDPR · 16+',
        text: 'De la 16 ani, utilizatorul poate exprima un consimțământ valid pentru prelucrarea datelor în contextul serviciilor societății informaționale, atunci când consimțământul este temeiul legal. Pentru minorii sub vârsta aplicabilă, accesul este permis numai prin acordul verificabil al părintelui sau reprezentantului legal și în condițiile legii.',
      },
      {
        title: 'Consimțământ separat și informat',
        text: 'Acceptarea termenilor nu înlocuiește consimțământul GDPR. Acesta se solicită distinct când este necesar și poate fi retras fără a afecta legalitatea prelucrărilor anterioare. Capacitatea de a contracta și plățile minorilor respectă regulile legale aplicabile.',
      },
      {
        title: 'Protejarea contului și a utilizării',
        text: 'Folosește o parolă unică și sigură, nu comunica datele de autentificare și deconectează-te de pe dispozitive comune. Nu distribui date sensibile în conversații. Raportează imediat accesul suspect, frauda sau abuzul la remedieri@mentorly.ro.',
      },
    ],
  },
  {
    id: 'procesul-de-mentorat',
    navLabel: 'Procesul de mentorat',
    title: '4. Funcționarea platformei și procesul de mentorat',
    items: [
      {
        title: '1 → Evaluare inițială',
        text: 'Completezi testul de cunoștințe / formularul de diagnostic și îți definești obiectivele de învățare.',
      },
      {
        title: '2 → Potrivire cu top mentori',
        text: 'Primești recomandări în funcție de profil, obiective și disponibilitate. Alegerea finală a mentorului îți aparține.',
      },
      {
        title: '3 → Sesiune introductivă gratuită',
        text: 'Discuți despre nevoi, așteptări și compatibilitate, fără obligația de a cumpăra sesiuni ulterioare.',
      },
      {
        title: '4 → Sesiuni 1-la-1 și progres aplicat',
        text: 'Stabilești cu mentorul un plan de progres și lucrezi pe proiecte, competențe practice, CV și feedback personalizat.',
      },
      {
        title: 'Rolul Mentorly',
        text: 'Mentorly este un intermediar tehnologic care facilitează colaborarea. Nu garantează angajarea, promovarea, admiterea sau un rezultat academic. Progresul depinde și de implicarea cursantului, de context și de activitatea mentorului.',
      },
    ],
  },
  {
    id: 'obligatii-si-conduita',
    navLabel: 'Obligații și conduită',
    title: '5. Obligații, conduită și siguranța interacțiunilor',
    items: [
      {
        title: 'Obligațiile cursantului',
        text: 'Oferă răspunsuri oneste la evaluare, respectă programările și recomandările de colaborare. Păstrează integritatea academică și profesională: nu solicita rezolvarea frauduloasă a examenelor, plagiat sau prezentarea muncii altuia ca fiind proprie.',
      },
      {
        title: 'Obligațiile mentorului',
        text: 'Prezintă informații reale despre calificări și experiență, respectă programările și oferă feedback constructiv. Păstrează confidențialitatea proiectelor și informațiilor cursantului; nu le folosi sau divulga fără permisiune ori temei legal.',
      },
      {
        title: 'Comportament sigur și respectuos',
        text: 'Sunt interzise hărțuirea, discriminarea, amenințările, conținutul ilegal, frauda și solicitările abuzive de date ori bani. Nu înregistra și nu publica sesiunile fără acordul prealabil al participanților și respectarea legii. Semnalează incidentele la remedieri@mentorly.ro.',
      },
      {
        title: 'Interdicția de ocolire · Non-Circumvention',
        text: 'Nu muta colaborarea sau plățile inițiate prin Mentorly în afara platformei timp de 12 luni de la ultima interacțiune dintre cursant și mentor. Regula se aplică ambelor părți și protejează siguranța plăților și suportul oferit. Încălcările pot conduce la măsuri proporționale, inclusiv suspendarea contului, în condițiile legii.',
      },
    ],
  },
  {
    id: 'tarife-si-abonamente',
    navLabel: 'Tarife și abonamente',
    title: '6. Tarife, plăți, abonamente și facturare',
    items: [
      {
        title: 'Prețuri transparente și plăți securizate',
        text: 'Prețurile sunt afișate în RON sau EUR, cu moneda, taxele aplicabile și totalul de plată precizate înainte de confirmare. Plățile sunt procesate securizat prin furnizori externi, de exemplu Stripe / Stripe Connect. Mentorly nu stochează datele complete ale cardului.',
      },
      {
        title: 'Plată per ședință',
        text: 'Achiziționezi o sesiune individuală la tariful afișat pentru mentorul și durata selectate. Plata și condițiile sunt confirmate înainte de rezervare.',
      },
      {
        title: 'Abonament lunar',
        text: 'Include serviciile și numărul de sesiuni afișate la cumpărare. Se reînnoiește automat până la anulare. Anulează cu cel puțin 24 de ore înaintea următoarei reînnoiri pentru a evita plata perioadei următoare; beneficiile perioadei achitate rămân valabile conform ofertei.',
      },
      {
        title: 'Programe sponsorizate',
        text: 'Costul este suportat integral sau parțial de un partener, în limita locurilor, bugetului și criteriilor comunicate. Orice contribuție a cursantului este indicată înainte de înscriere.',
      },
      {
        title: 'Facturare',
        text: 'Facturile sunt emise automat pe baza datelor de facturare furnizate și sunt transmise electronic / disponibile în cont. Verifică exactitatea datelor și solicită corectarea eventualelor erori la contact@mentorly.ro.',
      },
    ],
  },
  {
    id: 'programari-si-anulari',
    navLabel: 'Programări și anulări',
    title: '7. Programări, anulări și garanția de satisfacție',
    items: [
      {
        title: 'Reprogramare gratuită · minimum 24 de ore',
        text: 'Poți reprograma gratuit din platformă cu cel puțin 24 de ore înainte de începerea sesiunii, în funcție de disponibilitatea mentorului. Pentru anulări sau reprogramări sub acest prag, sesiunea poate fi considerată efectuată și taxată, potrivit condițiilor afișate înainte de plată.',
      },
      {
        title: 'Neprezentare și întârziere · peste 15 minute',
        text: 'Dacă nu te prezinți sau întârzii mai mult de 15 minute fără să anunți, sesiunea poate fi considerată consumată. O întârziere nu prelungește automat intervalul rezervat. Dacă mentorul lipsește sau întârzie peste 15 minute, poți solicita reprogramare gratuită ori restituirea sumei aferente sesiunii neprestate.',
      },
      {
        title: 'Garanția de satisfacție · sesizare în 48 de ore',
        text: 'Dacă prima sesiune plătită nu corespunde așteptărilor, trimite o sesizare motivată la remedieri@mentorly.ro în maximum 48 de ore de la încheiere. Include data, mentorul și problema întâmpinată. După analiză, Mentorly propune o remediere adecvată: schimbarea mentorului, o sesiune de înlocuire sau rambursare, după caz.',
      },
      {
        title: 'Drepturile legale ale consumatorului',
        text: 'Garanția comercială nu limitează drepturile prevăzute de lege, inclusiv dreptul de retragere de 14 zile, atunci când este aplicabil. Începerea serviciilor în această perioadă necesită o cerere expresă; pierderea dreptului după prestarea integrală operează numai în condițiile legii și după confirmările necesare.',
      },
    ],
  },
  {
    id: 'recenzii-si-feedback',
    navLabel: 'Recenzii și feedback',
    title: '8. Recenzii și sistemul de feedback',
    items: [
      {
        title: 'Patru categorii de evaluare',
        text: 'După sesiuni, poți evalua mentorul pentru comunicare, claritate, punctualitate și utilitate practică. Feedbackul trebuie să reflecte o experiență reală și să fie formulat onest și respectuos.',
      },
      {
        title: 'Comentarii publice',
        text: 'Recenziile și comentariile publicate pot fi vizibile altor utilizatori. Nu include date personale, informații confidențiale, afirmații discriminatorii sau conținut care încalcă drepturile altora.',
      },
      {
        title: 'Moderarea recenziilor',
        text: 'Mentorly poate verifica, ascunde sau elimina recenziile false, abuzive, irelevante ori neconforme. O opinie negativă, exprimată legitim, nu este eliminată doar pentru că este critică. Poți contesta o măsură de moderare la remedieri@mentorly.ro.',
      },
    ],
  },
  {
    id: 'proprietate-intelectuala',
    navLabel: 'Proprietate intelectuală',
    title: '9. Proprietate intelectuală',
    items: [
      {
        title: 'Drepturile Mentorly',
        text: 'Aplicația, designul, identitatea vizuală, testele, algoritmii și conținutul propriu Mentorly sunt protejate de legislația privind proprietatea intelectuală. Utilizarea platformei nu transferă aceste drepturi. Nu copia, distribui sau exploata comercial elementele protejate fără autorizare.',
      },
      {
        title: 'Materialele de mentorat',
        text: 'Materialele furnizate de mentori se folosesc strict în scop personal și educațional, în limitele permisiunilor acordate. Nu le revinde, republica sau distribui și nu înregistra sesiunile fără acordurile necesare.',
      },
      {
        title: 'Proiectele și portofoliul cursantului',
        text: 'Cursantul își păstrează drepturile de proprietate intelectuală asupra propriilor proiecte, lucrări și portofoliu. Partajarea lor pentru feedback nu transferă drepturile către Mentorly sau mentor. Folosirea lor în promovare necesită o permisiune distinctă.',
      },
    ],
  },
  {
    id: 'date-personale-gdpr',
    navLabel: 'Date personale · GDPR',
    title: '10. Protecția datelor personale (GDPR) și siguranța',
    items: [
      {
        title: 'Prelucrare conformă și transparentă',
        text: 'Datele personale sunt prelucrate conform Regulamentului (UE) 2016/679 (GDPR) și legislației aplicabile. Scopurile, temeiurile juridice, destinatarii și perioadele de păstrare sunt descrise în Politica de Confidențialitate.',
      },
      {
        title: 'Consimțământul și regula 16+',
        text: 'Când prelucrarea se bazează pe consimțământ, acesta trebuie să fie liber, specific, informat și neechivoc. Se respectă pragul de 16 ani și, pentru minorii sub vârsta aplicabilă, verificarea acordului părintelui sau reprezentantului legal. Nu toate prelucrările se bazează pe consimțământ.',
      },
      {
        title: 'Siguranța informațiilor',
        text: 'Mentorly aplică măsuri tehnice și organizatorice adecvate riscurilor, inclusiv controlul accesului și protejarea transmiterii datelor. Niciun serviciu online nu poate garanta securitate absolută. Raportează vulnerabilitățile sau incidentele la remedieri@mentorly.ro.',
      },
      {
        title: 'Drepturile tale',
        text: 'În condițiile GDPR, ai dreptul la informare, acces, rectificare, ștergere, restricționare, portabilitate, opoziție și retragerea consimțământului, precum și dreptul de a depune plângere la ANSPDCP. Pentru cereri privind datele tale: contact@mentorly.ro.',
      },
      {
        title: 'Politica de Confidențialitate',
        text: 'Consultă Politica de Confidențialitate disponibilă în platformă pentru detalii despre utilizarea datelor și exercitarea drepturilor. Acești termeni nu înlocuiesc informarea GDPR.',
      },
    ],
  },
  {
    id: 'dispozitii-finale',
    navLabel: 'Dispoziții finale',
    title: '11. Răspundere, suspendare și dispoziții finale',
    items: [
      {
        title: 'Limitarea răspunderii',
        text: 'Mentorly depune eforturi rezonabile pentru funcționarea platformei, fără a garanta disponibilitate neîntreruptă sau rezultate profesionale și academice. Răspunderea se stabilește în limitele legii; nimic din acești termeni nu exclude răspunderea care nu poate fi limitată legal ori drepturile obligatorii ale consumatorului.',
      },
      {
        title: 'Suspendarea sau închiderea contului',
        text: 'Frauda, abuzul, încălcările grave ori repetate ale termenilor și riscurile de securitate pot determina restricționarea, suspendarea sau închiderea contului. Măsurile sunt proporționale și motivate; utilizatorul este informat, cu excepția situațiilor în care legea ori siguranța impun altfel. Contestațiile se trimit la remedieri@mentorly.ro.',
      },
      {
        title: 'Modificarea termenilor · notificare cu minimum 15 zile',
        text: 'Modificările sunt comunicate prin email sau în platformă cu cel puțin 15 zile înainte de intrarea în vigoare. Versiunea și data actualizării sunt afișate pe această pagină. Dacă nu accepți modificările, poți înceta utilizarea și solicita închiderea contului, fără afectarea drepturilor deja dobândite.',
      },
      {
        title: 'Legea aplicabilă și soluționarea litigiilor · SAL / SOL',
        text: 'Se aplică legislația din România și normele imperative de protecție a consumatorului. Încearcă mai întâi soluționarea amiabilă la remedieri@mentorly.ro. Poți apela la soluționarea alternativă a litigiilor (SAL), prin entitatea competentă, inclusiv ANPC, sau la instanțele competente potrivit legii. Platforma europeană SOL nu mai este disponibilă din 20 iulie 2025; nu reprezintă o cale activă de depunere a reclamațiilor.',
      },
    ],
  },
]

export const TERMS_PAGE: LegalPageContent = {
  pageTitle: 'Termeni și condiții – Mentorly',
  eyebrow: 'Mentorly · Cadrul colaborării noastre',
  title: 'Termeni și condiții de utilizare',
  subtitle:
    'Reguli clare pentru un parcurs de mentorat sigur, transparent și orientat spre progres.',
  tocTitle: 'Pe această pagină',
  tocHint: 'Alege o secțiune pentru a naviga.',
  backToToc: 'Înapoi la cuprins',
  tone: 'neutral',
  sections: TERMS_SECTIONS,
  help: {
    title: 'Ai nevoie de ajutor?',
    text: 'Întrebări despre termeni sau despre experiența ta pe platformă?',
    email: 'contact@mentorly.ro',
    secondaryEmail: 'remedieri@mentorly.ro',
    cta: 'Contactează-ne',
  },
}
