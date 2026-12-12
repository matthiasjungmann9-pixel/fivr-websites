/* FIVR. – alle Website-Texte und Preise. Im HTML über data-t="gruppe.feld" verknüpft.
   Preise in Euro als Text ('89,99'). Die Seite übernimmt alles automatisch.
   {set} im Text = Set-Preis. */
window.FIVR_TEXTE = {
  preise: { set: '89,99', setRegulaer: '104,99', hoodie: '44,99', pants: '34,99', beanie: '19,99' },
  versand: {
    kosten: '4,99',
    gratisAb: '120',
    lieferzeit: '20–30 days after shop launch'
  },
  farben: {
    black: { name: 'Black', hex: '#0b0b0c' },
    navy: { name: 'Midnight Navy', hex: '#1f2a3d' },
    burgundy: { name: 'Burgundy', hex: '#5a1f2a' },
    grey: { name: 'Heather Grey', hex: '#b9b9b6' }
  },
  produkte: {
    set:    { name: 'Heavyweight Tracksuit', kurz: 'Tracksuit Set', sub: 'Zip Hoodie + Wide-Leg Pants · 420 gsm French terry',
              fakten: ['Zip hoodie and wide-leg pants in the same colorway', '420 gsm · 100 % cotton French terry', 'Matching beanie included for free'] },
    hoodie: { name: 'Heavyweight Zip Hoodie', kurz: 'Zip Hoodie', sub: '420 GSM · Boxy fit · 2-way zipper',
              fakten: ['420 gsm · 100 % cotton French terry', 'Boxy fit, dropped shoulders, 2-way metal zipper', 'FIVR. embroidered on the chest', 'Five leaf clover and SEDUCTIVE SUCCESS on the back'] },
    pants:  { name: 'Heavyweight Wide-Leg Pants', kurz: 'Wide-Leg Pants', sub: '420 GSM · Wide leg · Five leaf clover',
              fakten: ['420 gsm · 100 % cotton French terry', 'Wide leg with an open hem that sits on the shoe', 'Drawstring waist and deep pockets', 'Five leaf clover on the right leg'] },
    beanie: { name: 'Clover Beanie', kurz: 'Beanie', sub: 'Knit beanie · Embroidered five leaf clover',
              fakten: ['Soft knit, one size', 'Embroidered five leaf clover on the front', 'Free with every tracksuit set'] }
  },
  allgemein: {
    steuer: 'Endpreis zzgl. Versand. Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.',
    regulaer: 'Regular price after Drop 01:'
  },
  bar: {
    vorOpen: 'Pre-order opens in',
    live: 'Pre-order live · Shop opens in',
    offen: 'The shop is open.'
  },
  nav: {
    menu: 'Menu', bag: 'Bag', home: 'FIVR. home', close: 'Close',
    gShop: 'Shop', gExplore: 'Explore', gService: 'Service', gLegal: 'Legal',
    tracksuit: 'Tracksuit', hoodie: 'Zip Hoodie', pants: 'Wide-Leg Pants', beanie: 'Beanie',
    lookbook: 'Lookbook', story: 'Story', reserve: 'Reservation',
    size: 'Size guide', shipping: 'Shipping', faq: 'FAQ', contact: 'Contact',
    impressum: 'Impressum', datenschutz: 'Datenschutz'
  },
  splash: { claim: 'Seductive Success · Drop 01', shop: 'Shop', drop: 'View Drop 01' },
  hero: {
    kicker: 'Drop 01 — Five Leaf Clover',
    l1: 'Seductive', l2: 'Success',
    cta: 'Shop the drop'
  },
  tracksuit: {
    kicker: 'Drop 01 · The set',
    farbe: 'Color', groesse: 'Size', fit: 'Find your fit', onesize: 'One size',
    pick: 'Pick your size.',
    beanie: 'Free beanie included',
    beanieIn: 'in',
    cta: 'Add to bag',
    note: 'Free and non-binding. Pay at launch.',
    added: 'Added to your bag.',
    voll: 'Your bag holds up to 3 pieces.',
    doppelt: 'Already in your bag.',
    ansichten: { set: 'Product', hoodie: 'Hoodie', pants: 'Pants', beanie: 'Beanie', model: 'Model', ruecken: 'Back', strasse: 'Street' },
    prev: 'Previous image', next: 'Next image', zoom: 'Open image in full screen'
  },
  pieces: {
    titel: 'The pieces',
    text: 'Every piece on its own. Tap to see all colors and views.',
    ansehen: 'View'
  },
  lookbook: {
    titel: 'Lookbook',
    text: 'Drop 01, worn in the city.',
    alle: 'View all',
    farbe: 'Worn in'
  },
  quote: {
    text: 'Three leaves are nature. Four are luck. The fifth is desire.',
    link: 'Our story'
  },
  made: {
    titel: 'Made different',
    gsm: 'GSM', gsmText: 'Heavyweight French terry. Dense, soft, made to hold its shape.',
    f1: '100 %', f1t: 'Cotton French terry',
    f2: 'Boxy', f2t: 'Dropped shoulder, cropped body',
    f3: '2-way', f3t: 'Metal zipper, opens from both ends',
    f4: 'Wide', f4t: 'Wide-leg pants with clean drape',
    f5: '5', f5t: 'Leaf clover — the fifth in gold',
    d1: 'Clover appliqué', d2: '2-way zipper', d3: 'Seductive Success, on the back'
  },
  reserve: {
    titel: 'Your reservation',
    text: 'No payment today. We save your choice and email you when Drop 01 goes live.',
    leer: 'Your bag is empty.',
    leerCta: 'Shop the tracksuit',
    entfernen: 'Remove',
    beanie: '+ free beanie',
    summe: 'Estimated total at launch',
    versandInfo: 'Shipping in Germany 4,99 € · free from 120 € · delivery 20–30 days after shop launch via DHL, Hermes or DPD.',
    deine: 'Your details',
    vorname: 'First name', email: 'Email',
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
    kicker: 'Our story',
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
    zurueck: 'Back',
    details: 'Details',
    set: 'Complete the set',
    setText: 'Hoodie + Pants together for {set}, with a free beanie.',
    setCta: 'View the tracksuit',
    beanieBox: 'Free with every set',
    beanieBoxText: 'Reserve the tracksuit and get the beanie in the same color for free.'
  },
  bag: {
    titel: 'Your bag', leer: 'Your bag is empty.',
    weiter: 'Continue shopping', abschliessen: 'Complete reservation',
    max: 'Up to 3 pieces per reservation · No payment now'
  },
  size: {
    titel: 'Size guide',
    rechner: 'Find your fit',
    rechnerText: 'Slide to your height and weight.',
    hoehe: 'Height', gewicht: 'Weight', tabelle: 'Size chart (cm)',
    ergebnis: 'Your size', uebernehmen: 'Use size',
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
      ['Is the beanie really free?', 'Yes. Every tracksuit set comes with a beanie in the color of the set. You can also reserve it on its own.'],
      ['How long does delivery take?', '20–30 days after shop launch, shipped with DHL, Hermes or DPD. If it is more than 10 days late, you get a discount code.'],
      ['How do I cancel?', 'You can withdraw any time — just email support@fivr-clothing.com.']
    ]
  },
  legal: { impressum: 'Impressum', datenschutz: 'Datenschutz' }
};
