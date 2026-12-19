// Every game on the site. To change a registration link, edit `form` below.
// Leave `form` empty ('') and the card shows "Opening soon" instead of a button.
// A game with `steps` shows one button per step instead of a single card link.
export const GAMES = [
  {
    id: 'uravugal',
    ta: '15 உறவுகளின் சங்கமம்',
    en: '15 Relatives Team Game',
    img: '/img/family.webp',
    who: { ta: '15+ பேர் கொண்ட அணி', en: 'Teams of 15 or more' },
    note: { ta: 'அணித் தலைவர் மட்டும் பதிவு செய்யவும்', en: 'Only the team leader registers' },
    // Two steps, each with its own form.
    steps: [
      {
        ta: 'அணியைப் பதிவு செய்க',
        en: 'Register your team',
        hint: { ta: 'படிவம் 1-இல் அணியின் விவரங்களை நிரப்பவும்', en: 'Fill in your team details in Form 1' },
        form: 'https://docs.google.com/forms/d/e/1FAIpQLSffrNPmVdRQ82L_vqte3YPm3Wvgq_0KRfQ260ksLdmhp28bBA/viewform',
      },
      {
        ta: 'புகைப்படம் பதிவேற்றுக',
        en: 'Upload your photo',
        hint: { ta: 'பதிவு முடிந்ததும், புகைப்படம் எடுத்து படிவம் 2-இல் பதிவேற்றவும்', en: 'After registering, take a photo and upload it in Form 2' },
        // Google asks people to sign in before uploading a file.
        signIn: { ta: 'புகைப்படம் பதிவேற்ற Google கணக்கில் உள்நுழைய வேண்டும்', en: 'You will need to sign in to Google to upload' },
        form: 'https://forms.gle/tDwCzb1YWVaScP617',
      },
    ],
  },
  {
    id: 'raffle',
    ta: 'அதிர்ஷ்டக் குலுக்கல்',
    en: 'Lucky Draw · 3 Mega Prizes',
    img: '/img/hamper.webp',
    badge: 'AED 5',
    who: { ta: 'அனைவரும்', en: 'Everyone' },
    note: { ta: 'பதிவு செய்து, அரங்கில் AED 5 செலுத்துக', en: 'Register, then pay AED 5 at the booth' },
    form: 'https://forms.gle/17RU1GapzC6Hqwoj9',
  },
  {
    id: 'cone',
    ta: '', // English name only for this game
    en: 'Musical Cone',
    img: '/img/folk-trio.webp',
    who: { ta: 'பெரியவர்கள்', en: 'Adults' },
    coordinator: 'Donald',
    form: 'https://forms.gle/pUp17dJ4GDLgEti5A',
  },
  {
    id: 'partner',
    ta: 'துணையைக் கண்டுபிடி',
    en: 'Find the Partner',
    img: '/img/couple.webp',
    who: { ta: 'தம்பதிகள்', en: 'Couples' },
    coordinator: 'Lily',
    form: 'https://forms.gle/cWsAFeNyzUiB94Q38',
  },
];

export const EVENT = {
  ta: 'ஞாயிறு, 20 டிசம்பர் 2026',
  en: 'Sunday, 20 December 2026',
  venue: 'New Dawn Private School, Muhaisnah 4, Dubai',
};
