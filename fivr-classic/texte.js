/* FIVR. – alle Website-Texte. Im HTML über data-t="gruppe.feld" verknüpft.
   Preise/Versand hier ändern, die Seite übernimmt sie automatisch. */
window.FIVR_TEXTE = {
  preise: { set: '89,99', setRegulaer: '104,99', hoodie: '44,99', pants: '34,99' },
  versand: {
    kosten: '4,99',
    gratisAb: '120',
    land: 'Germany',
    lieferzeit: '20–30 days after shop launch',
    carrier: 'DHL · Hermes · DPD',
    verspaetung: 'If your order is more than 10 days late, you get a discount code.'
  },
  farben: {
    black: { name: 'Black', hex: '#0b0b0c' },
    navy: { name: 'Midnight Navy', hex: '#1f2a3d' },
    burgundy: { name: 'Burgundy', hex: '#5a1f2a' },
    grey: { name: 'Heather Grey', hex: '#b9b9b6' }
  },
  produkte: {
    set: { name: 'Heavyweight Tracksuit', kurz: 'Tracksuit Set', sub: 'Zip Hoodie + Wide-Leg Pants' },
    hoodie: { name: 'Heavyweight Zip Hoodie', kurz: 'Zip Hoodie', sub: '420 GSM · Boxy fit · 2-way zipper' },
    pants: { name: 'Heavyweight Wide-Leg Pants', kurz: 'Wide-Leg Pants', sub: '420 GSM · Wide leg · Five leaf clover' }
  },
  allgemein: {
    steuer: 'Endpreis zzgl. Versand. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.',
    regulaer: 'Regular price after Drop 01:',  // Preis kommt automatisch aus preise.setRegulaer
    waehrung: '€'
  },
  bar: {
    vorOpen: 'Pre-order opens in',
    live: 'Pre-order live · Shop opens in',
    offen: 'The shop is open.'
  },
  nav: {
    menu: 'Menu', bag: 'Bag', home: 'FIVR. home',
    gNav: 'Navigation', gService: 'Service', gLegal: 'Legal',
    tracksuit: 'The Tracksuit', colorways: 'Colorways', pieces: 'Individual pieces',
    made: 'Made different', reserve: 'Reservation', story: 'Story',
    size: 'Size guide', shipping: 'Shipping', faq: 'FAQ', contact: 'Contact',
    impressum: 'Impressum', datenschutz: 'Datenschutz', close: 'Close'
  },
  intro: { skip: 'Tap to skip' },
  hero: {
    kicker: 'Drop 01 — Five Leaf Clover',
    l1: 'Seductive', l2: 'Success',
    text: 'A heavyweight tracksuit in four colorways. Reserve yours now — free and non-binding. You only pay when the shop opens.',
    cta: 'Discover',
    scroll: 'Scroll'
  },
  marquee: 'SEDUCTIVE SUCCESS · DROP 01 · 420 GSM · FIVE LEAF CLOVER · ',
  tracksuit: {
    nr: '01', label: 'The Tracksuit',
    titel: 'Heavyweight Tracksuit',
    sub: 'Zip Hoodie + Wide-Leg Pants · 420 gsm French terry',
    farbe: 'Color', groesse: 'Size', fit: 'Find your fit',
    pick: 'Pick your size.',
    beanie: 'Free beanie included',
    beanieIn: 'in',
    cta: 'Reserve now',
    note: 'Free and non-binding. Pay at launch.',
    added: 'Added to your bag.',
    voll: 'Your bag holds up to 3 pieces.',
    doppelt: 'Already in your bag.',
    prev: 'Previous image', next: 'Next image', zoom: 'Open image in full screen'
  },
  colorways: {
    nr: '02', label: 'Colorways',
    titel: 'Four colorways. One signature.',
    text: 'Same cut, same weight, same five leaf clover. Choose the one that feels like yours.',
    waehlen: 'Select'
  },
  pieces: {
    nr: '03', label: 'Individual pieces',
    titel: 'Or take it piece by piece.',
    ansehen: 'View'
  },
  made: {
    nr: '04', label: 'Made different',
    titel: 'Built heavy. Cut wide.',
    gsm: 'GSM', gsmText: 'Heavyweight French terry. Dense, soft, made to hold its shape.',
    f1: '100 %', f1t: 'Cotton French terry',
    f2: 'Boxy', f2t: 'Dropped shoulder, cropped body',
    f3: '2-way', f3t: 'Metal zipper, opens from both ends',
    f4: 'Wide', f4t: 'Wide-leg pants with clean drape',
    f5: '5', f5t: 'Leaf clover — the fifth in gold',
    d1: 'Clover appliqué', d2: '2-way zipper', d3: 'Seductive Success, on the back'
  },
  reserve: {
    nr: '05', label: 'Reservation',
    titel: 'Reserve your pieces.',
    text: 'No payment today. We save your choice and email you when Drop 01 goes live.',
    leer: 'Your bag is empty. Choose a piece above to reserve it.',
    auswahl: 'Your selection',
    entfernen: 'Remove',
    beanie: '+ free beanie',
    summe: 'Estimated total at launch',
    versandInfo: 'Shipping in Germany 4,99 € · free from 120 € · delivery 20–30 days after shop launch via DHL, Hermes or DPD.',
    vorname: 'First name', email: 'Email',
    pflicht: 'Required',
    cta: 'Complete reservation',
    senden: 'Saving…',
    fehlerTeil: 'Please add at least one piece first.',
    fehlerName: 'Please enter your first name.',
    fehlerMail: 'Please enter a valid email address.',
    fehlerConsent: 'Bitte bestätige die Vorbestellung (Pflichtfeld).',
    fehlerSenden: 'Something went wrong. Please try again.',
    okTitel: "You're on the list.",
    ok1: "Your preferences have been saved. We'll email you when Drop 01 goes live.",
    ok2: 'No payment taken. No purchase obligation.',
    nochmal: 'Back to the drop'
  },
  consent: {
    c1: 'Ich möchte unverbindlich vorbestellen. Meine Angaben dürfen dafür gespeichert, mir zum Shop-Start per E-Mail mitgeteilt und an den Shop-Anbieter Shopify übermittelt werden, damit ich meine Bestellung abschließen kann. Es entsteht kein Kauf und keine Zahlungspflicht. Widerruf jederzeit.',
    c1link: 'Datenschutz',
    c2: 'Optional: Schickt mir auch E-Mails zu neuen Drops und weiteren Angeboten von FIVR. Widerruf jederzeit.',
    c3: 'Optional: create my FIVR. account. When the shop opens, we email you a link to set your password. (Kundenkonto bei Shopify)'
  },
  story: {
    nr: '06', label: 'Story',
    titel: 'Three leaves are nature. Four are luck. The fifth is desire.',
    text: 'FIVR. is the chase. The pull of wanting more, and the will to get there. The fifth leaf is ours: Seductive Success.',
    hint: 'Tap a leaf',
    blaetter: ['Faith', 'Hope', 'Love', 'Luck', 'Seductive Success']
  },
  footer: {
    claim: 'Seductive Success',
    instagram: 'Instagram', tiktok: 'TikTok', contact: 'Contact', support: 'Support',
    faq: 'FAQ', shipping: 'Shipping', size: 'Size guide', impressum: 'Impressum', datenschutz: 'Datenschutz',
    copy: '© FIVR. Clothing · Seductive Success'
  },
  pdp: {
    zurueck: 'Back to Drop 01',
    cta: 'Reserve',
    set: 'Complete the set',
    setText: 'Hoodie + Pants together for {set} — with a free beanie.',  // {set} = Set-Preis
    setCta: 'View the tracksuit'
  },
  bag: {
    titel: 'Your bag', leer: 'Your bag is empty.',
    weiter: 'Continue exploring', abschliessen: 'Complete reservation',
    max: 'Up to 3 pieces per reservation.'
  },
  size: {
    titel: 'Size guide',
    rechner: 'Find your fit',
    rechnerText: 'Enter your height and weight. We recommend a size for the boxy, oversized look.',
    hoehe: 'Height (cm)', gewicht: 'Weight (kg)',
    ergebnis: 'Your size:', uebernehmen: 'Use this size',
    hinweis: 'Garment measurements laid flat, in cm, tolerance 1–3 cm. The recommendation is an estimate. Between two sizes? Take the smaller one for a cleaner fit, the larger one for more volume.',
    hoodie: 'Zip Hoodie (cm)', pants: 'Wide-Leg Pants (cm)',
    /* Kleidungsmaße flach gemessen (cm). Der Größenrechner nutzt Brust (Hoodie) sowie Bund und Hüfte (Hose). Reihenfolge der Spalten beibehalten. */
    hoodieKopf: ['Size', 'Chest', 'Shoulder', 'Sleeve', 'Length'],
    hoodieWerte: [['S', '57', '55', '56', '67'], ['M', '59', '57', '57', '69'], ['L', '61', '59', '58', '71'], ['XL', '63', '61', '59', '73']],
    pantsKopf: ['Size', 'Length', 'Waist', 'Hip', 'Hem'],
    pantsWerte: [['S', '100', '33', '49', '24'], ['M', '101', '35', '51', '25'], ['L', '102', '37', '53', '26'], ['XL', '103', '39', '55', '27']]
  },
  shipping: {
    titel: 'Shipping',
    punkte: [
      ['Germany', '4,99 € · free from 120 €'],
      ['Delivery', '20–30 days after shop launch'],
      ['Carriers', 'DHL · Hermes · DPD'],
      ['Late delivery', 'More than 10 days late? You get a discount code.'],
      ['Payment', 'Nothing today. You pay when the shop opens on 05.01.2027, 18:00.']
    ]
  },
  faq: {
    titel: 'FAQ',
    liste: [
      ['Do I pay anything now?', 'No. The pre-order is free and non-binding. You only pay if you complete your order when the shop opens on 05.01.2027 at 18:00 (Berlin).'],
      ['What happens after I reserve?', 'We save your selection and email you when Drop 01 goes live, so you can complete your order.'],
      ['Can I change my size or color?', 'Yes. Your reservation is non-binding — you choose your final pieces when the shop opens.'],
      ['How does it fit?', 'Boxy and oversized, with wide-leg pants. Use “Find your fit” to get a recommendation.'],
      ['Is the beanie really free?', 'Yes. Every tracksuit set comes with a beanie in the color of the set.'],
      ['How long does delivery take?', '20–30 days after shop launch, shipped with DHL, Hermes or DPD. If it is more than 10 days late, you get a discount code.'],
      ['How do I cancel?', 'You can withdraw any time — just email support@fivr-clothing.com.']
    ]
  },
  legal: { impressum: 'Impressum', datenschutz: 'Datenschutz' }
};
