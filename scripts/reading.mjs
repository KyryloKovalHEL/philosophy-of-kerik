const copy = {
  uk: {
    read: 'Читати безкоштовно', chapter: 'Читати розділ',
    notify: 'Повідомити мене про вихід книги',
    request: 'Повідомте мене, будь ласка, коли вийде повне видання «Філософії Кєріка».',
    note: 'Надішліть готовий лист або напишіть на author@philosophyofkerik.com. На вашу адресу надійде одне повідомлення про вихід повного видання. Скасувати запит можна за тією ж адресою.'
  },
  en: {
    read: 'Read for free', chapter: 'Read chapter',
    notify: 'Email me when the book is out',
    request: 'Please let me know when the full edition of The Philosophy of Kerik is released.',
    note: 'Send the prepared email or write to author@philosophyofkerik.com. You’ll receive one email when the full edition comes out. To cancel, write to the same address.'
  },
  fi: {
    read: 'Lue maksutta (EN)', chapter: 'Lue englanniksi, luku',
    notify: 'Ilmoita minulle kirjan ilmestymisestä',
    request: 'Ilmoittaisitko minulle, kun Kerikin filosofian täysi versio ilmestyy?',
    note: 'Lähetä valmis viesti tai kirjoita osoitteeseen author@philosophyofkerik.com. Saat yhden sähköpostin, kun koko kirja julkaistaan. Voit perua pyynnön samassa osoitteessa.'
  },
  sv: {
    read: 'Läs gratis (EN)', chapter: 'Läs på engelska, kapitel',
    notify: 'Meddela mig när boken kommer ut',
    request: 'Meddela mig gärna när den fullständiga utgåvan av Keriks filosofi kommer ut.',
    note: 'Skicka det förberedda mejlet eller skriv till author@philosophyofkerik.com. Du får ett mejl när hela boken ges ut. Du kan avboka via samma adress.'
  }
};

export function reader(lang) {
  return '/books/short-' + (lang === 'uk' ? 'uk' : 'en') + '/';
}

export function readNav(lang) {
  return `<a href="${reader(lang)}" data-read-nav="true">${copy[lang].read}</a>`;
}

export function releaseNotice(lang) {
  const {notify, request, note} = copy[lang];
  const href = 'mailto:author@philosophyofkerik.com?subject=' +
    encodeURIComponent('Kerik | ' + notify) + '&amp;body=' + encodeURIComponent(request);
  return `<div class="release-notice"><a href="${href}">${notify}</a><p>${note}</p></div>`;
}

const chapters = {
  'individuality-and-system-pressure': 7,
  'money-resources-and-freedom': 2,
  'technology-attention-and-autonomy': 3,
  'conscious-choice-and-automatic-reaction': 10,
  'attention-as-a-limited-resource': 9,
  'technology-as-an-amplifier': 3,
  'wealth-as-a-system-not-a-number': 2,
  'observer-position-and-group-influence': 8,
  'time-as-a-nonrenewable-resource': 10,
  'reality-as-a-model': 10
};

export function continueReading(lang, slug, url) {
  const n = chapters[slug];
  if (!n) return '';
  const share = lang === 'en' ? `<a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}" target="_blank" rel="noopener noreferrer">Share on LinkedIn</a>` : '';
  return `<div class="chapter-action"><a href="${reader(lang)}#chapter-${n}">${copy[lang].chapter} ${n} →</a>${share}</div>`;
}
