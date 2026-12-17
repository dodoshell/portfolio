export const locales = ['en', 'it'] as const
export type Locale = (typeof locales)[number]

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value)

const en = {
  meta: {
    title: 'dodoshell, full-stack developer',
    description:
      'Products shipped end to end and bug fixes merged into other people’s open source projects. Java, TypeScript, Python.',
  },
  nav: {
    work: 'Work',
    upstream: 'Open source',
    process: 'Method',
    contact: 'Contact',
    otherLocale: 'Italiano',
  },
  hero: {
    role: 'Full-stack developer',
    line: 'I build products end to end, and I fix bugs in other people’s code.',
    cta: 'See the work',
    contact: 'Contact',
    availability: 'Open to full-time roles and freelance projects',
    terminal: {
      label: 'Type a command',
      hint: 'type help',
      // What "open" accepts in this language; the other language's names work too.
      sections: { work: 'projects', upstream: 'open-source', process: 'method', contact: 'contact' },
      help: [
        ['help', 'this list'],
        ['ls pr', 'recently merged pull requests'],
        ['open <section>', 'go to projects, open-source, method or contact'],
        ['contact', 'where to find me'],
        ['lang it', 'leggi il sito in italiano'],
        ['clear', 'clear the screen'],
      ],
      notFound: 'command not found: {command}. Type help to see what works.',
      opening: 'Opening {section}.',
      openUsage: 'Open what? Try open projects, open-source, method or contact.',
      pulls: '{merged} merged, {open} in review. The whole list is in open-source.',
      noPulls: 'GitHub didn’t answer this time. The whole list is in open-source.',
      switching: 'Switching to Italian.',
      sameLang: 'You’re already reading it in English.',
      langUsage: 'Use lang en or lang it.',
    },
  },
  work: {
    heading: 'Things I built',
    intro: 'Four products, from the database schema to the last pixel. Each one is live.',
    caseStudy: 'Read the case study',
    demo: 'Open the live demo',
    previous: 'Previous project',
    next: 'Next project',
    source: 'Source code',
    privateSource: 'Source available on request',
  },
  caseStudy: {
    back: 'All work',
    problem: 'The problem',
    decisions: 'Decisions worth explaining',
    code: 'A piece of the code',
    stack: 'Stack',
    status: 'Status',
    next: 'Next project',
  },
  upstream: {
    heading: 'Fixes in other people’s code',
    intro:
      'I pick open issues in projects I don’t maintain, reproduce them, and send a fix with tests. The numbers and states below come straight from GitHub; open a project to read what each fix did.',
    merged: 'Merged',
    open: 'In review',
    closed: 'Closed',
    stars: 'stars',
    viewPr: 'View the pull request',
    stats: {
      merged: 'pull requests merged',
      open: 'in review right now',
      projects: 'projects contributed to',
      stars: 'GitHub stars across those projects',
    },
    count: { merged: ['merged', 'merged'], open: ['in review', 'in review'] },
    more: ['Show 1 more project', 'Show {n} more projects'],
    less: 'Show fewer projects',
  },
  process: {
    heading: 'How I work on a bug',
    steps: [
      {
        title: 'Reproduce it',
        body: 'A bug I can’t trigger on demand is a bug I can’t prove I fixed. First a script, a test or a number that shows it.',
      },
      {
        title: 'Find the cause, not the symptom',
        body: 'The torch thread leak looked like a Flask problem. It wasn’t, and fixing Flask would have hidden it for a while.',
      },
      {
        title: 'Change as little as possible',
        body: 'Maintainers review the diff, not the intent. Small, focused changes in the project’s own style get merged.',
      },
      {
        title: 'Leave a test behind',
        body: 'Every fix ships with the test that would have caught it, so the bug can’t come back quietly.',
      },
    ],
  },
  contact: {
    heading: 'Let’s talk.',
    lead: 'Have something to build or fix?',
    body: 'I’m looking for a team to join or a project to take on. You can find me and my work on GitHub.',
    github: 'Find me on GitHub',
    email: 'Write me an email',
  },
  footer: {
    built: 'Built with Next.js and three.js. The source of this site is public.',
    source: 'View the source',
  },
}

export type Dictionary = typeof en

const it: Dictionary = {
  meta: {
    title: 'dodoshell, sviluppatore full-stack',
    description:
      'Prodotti costruiti da cima a fondo e correzioni accettate in progetti open source di altri. Java, TypeScript, Python.',
  },
  nav: {
    work: 'Lavori',
    upstream: 'Open source',
    process: 'Metodo',
    contact: 'Contatti',
    otherLocale: 'English',
  },
  hero: {
    role: 'Sviluppatore full-stack',
    line: 'Costruisco prodotti da cima a fondo, e sistemo bug nel codice degli altri.',
    cta: 'Guarda i lavori',
    contact: 'Contatti',
    availability: 'Disponibile per assunzioni e progetti freelance',
    terminal: {
      label: 'Scrivi un comando',
      hint: 'scrivi help',
      sections: { work: 'progetti', upstream: 'open-source', process: 'metodo', contact: 'contatti' },
      help: [
        ['help', 'questa lista'],
        ['ls pr', 'le pull request accettate di recente'],
        ['open <sezione>', 'vai a progetti, open-source, metodo o contatti'],
        ['contact', 'dove trovarmi'],
        ['lang en', 'read the site in English'],
        ['clear', 'pulisci lo schermo'],
      ],
      notFound: 'comando non trovato: {command}. Scrivi help per vedere cosa funziona.',
      opening: 'Apro {section}.',
      openUsage: 'Aprire cosa? Prova open progetti, open-source, metodo o contatti.',
      pulls: '{merged} accettate, {open} in revisione. La lista completa è in open-source.',
      noPulls: 'Questa volta GitHub non ha risposto. La lista completa è in open-source.',
      switching: 'Passo all’inglese.',
      sameLang: 'Stai già leggendo in italiano.',
      langUsage: 'Usa lang it o lang en.',
    },
  },
  work: {
    heading: 'Cose che ho costruito',
    intro: 'Quattro prodotti, dallo schema del database all’ultimo pixel. Sono tutti online.',
    caseStudy: 'Leggi il caso di studio',
    demo: 'Apri la demo',
    previous: 'Progetto precedente',
    next: 'Progetto successivo',
    source: 'Codice sorgente',
    privateSource: 'Codice disponibile su richiesta',
  },
  caseStudy: {
    back: 'Tutti i lavori',
    problem: 'Il problema',
    decisions: 'Le scelte che vale la pena spiegare',
    code: 'Un pezzo del codice',
    stack: 'Stack',
    status: 'Stato',
    next: 'Progetto successivo',
  },
  upstream: {
    heading: 'Correzioni nel codice degli altri',
    intro:
      'Scelgo issue aperte in progetti che non mantengo, le riproduco e mando una correzione con i test. Numeri e stati qui sotto arrivano direttamente da GitHub; apri un progetto per leggere cosa ha sistemato ogni correzione.',
    merged: 'Accettata',
    open: 'In revisione',
    closed: 'Chiusa',
    stars: 'stelle',
    viewPr: 'Apri la pull request',
    stats: {
      merged: 'pull request accettate',
      open: 'in revisione adesso',
      projects: 'progetti a cui ho contribuito',
      stars: 'stelle GitHub di quei progetti',
    },
    count: { merged: ['accettata', 'accettate'], open: ['in revisione', 'in revisione'] },
    more: ['Mostra un altro progetto', 'Mostra altri {n} progetti'],
    less: 'Mostra meno progetti',
  },
  process: {
    heading: 'Come lavoro su un bug',
    steps: [
      {
        title: 'Riprodurlo',
        body: 'Un bug che non so far comparire a comando è un bug che non posso dimostrare di aver risolto. Prima uno script, un test o un numero che lo mostri.',
      },
      {
        title: 'Trovare la causa, non il sintomo',
        body: 'Il leak di thread di torch sembrava un problema di Flask. Non lo era, e correggere Flask lo avrebbe solo nascosto per un po’.',
      },
      {
        title: 'Cambiare il meno possibile',
        body: 'Chi mantiene un progetto rivede il diff, non le intenzioni. Modifiche piccole, mirate e nello stile del progetto vengono accettate.',
      },
      {
        title: 'Lasciare un test',
        body: 'Ogni correzione arriva con il test che l’avrebbe scoperta, così il bug non può tornare in silenzio.',
      },
    ],
  },
  contact: {
    heading: 'Parliamone.',
    lead: 'Hai qualcosa da costruire o da sistemare?',
    body: 'Cerco un team in cui entrare o un progetto da prendere in mano. Mi trovi su GitHub, insieme a tutto il mio lavoro.',
    github: 'Trovami su GitHub',
    email: 'Scrivimi una email',
  },
  footer: {
    built: 'Fatto con Next.js e three.js. Il codice di questo sito è pubblico.',
    source: 'Guarda il codice',
  },
}

const dictionaries: Record<Locale, Dictionary> = { en, it }

export const getDictionary = (locale: Locale) => dictionaries[locale]
