export interface PhoneContact {
  display: string;
  tel: string;
}

export interface SocialLink {
  id: 'facebook' | 'whatsapp' | 'maps';
  label: string;
  handle: string;
  url: string;
}

export interface StoreLocation {
  name: string;
  city: string;
  address: string;
  phone: string;
  mapsUrl: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  hi: string;
  img?: string;
  brand?: string;
}

export interface MenuItemOption {
  label: string;
  choices: string[];
}

export interface MenuItem {
  id: string;
  cat: string;
  name: string;
  price: number;
  desc?: string;
  img?: string;
  options?: MenuItemOption;
}

export interface CategorySlide {
  en: string;
  hi: string;
  tone: string;
  desc: string;
  jump: string;
  cta: string;
  img: string;
  alt: string;
  w: number;
  h: number;
}

export interface RatingPlatform {
  id: 'google' | 'justdial' | 'instagram';
  name: string;
  score: number;
  count: number;
  unit: string;
  url: string;
}

export interface ReviewItem {
  name: string;
  stars: number;
  when: string;
  source: string;
  quote: string;
  items: [string, string][];
}

export interface MithaiBox {
  name: string;
  note: string;
  src: string;
  srcSm: string;
  w: number;
  h: number;
}

export interface HallmarkPart {
  len: number;
  tag: string;
  k: string;
  v: string;
  d: string;
}

export const SWADISHTAM = {
  business: {
    name: 'A.K. Jain & Sons Jewellers',
    shortName: 'A.K. Jain & Sons',
    legalName: 'A.K. Jain & Sons Jewellers, Tezpur',
    luxuryLine: 'Bridal & Bespoke',
    since: 1995,
    yearsTrust: 'Trusted Heritage · Tezpur',
    hallmarkCode: '91622750925018',
    emails: ['akjainsonsjewellers@gmail.com'],
    website: 'https://maps.app.goo.gl/7UdK55mUvYoELgDt8?g_st=ai',
  },

  contact: {
    phones: [{ display: '86383 05151', tel: '+918638305151' }] as PhoneContact[],
    whatsapp: '918638305151',
  },

  location: {
    line1: 'M.D. Road, Opp. Iddgah Field',
    line2: 'Tezpur, Sonitpur',
    city: 'Assam 784001',
    mapsQuery: 'A.K. Jain & Sons Jewellers, M.D. Road, Opp. Iddgah Field, Tezpur, Assam',
    lat: 26.6338,
    lng: 92.7926,
    googleUrl: 'https://maps.app.goo.gl/7UdK55mUvYoELgDt8?g_st=ai',
  },

  stores: [
    {
      name: 'A.K. Jain & Sons Jewellers (Showroom)',
      city: 'Tezpur, Assam',
      address: 'M.D. Road, Opp. Iddgah Field, Tezpur, Assam 784001',
      phone: '+91-8638305151',
      mapsUrl: 'https://maps.app.goo.gl/7UdK55mUvYoELgDt8?g_st=ai',
    },
  ] as StoreLocation[],

  hours: {
    open: '10:00',
    close: '20:30',
    sundayOpen: '10:30',
    sundayClose: '19:30',
    days: [0, 1, 2, 3, 4, 5, 6],
    verified: true,
  },

  social: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: '+91 86383 05151',
      url: 'https://wa.me/918638305151',
    },
    {
      id: 'maps',
      label: 'Google Maps',
      handle: 'M.D. Road, Tezpur',
      url: 'https://maps.app.goo.gl/7UdK55mUvYoELgDt8?g_st=ai',
    },
  ] as SocialLink[],

  delivery: {
    areas: ['Tezpur', 'Sonitpur', 'Assam'] as string[] | null,
    fee: null as number | null,
    minOrder: null as number | null,
  },

  categories: [
    {
      id: 'diamond',
      label: 'Diamond',
      hi: 'हीरा',
      brand: 'Certified Solitaires & Sets',
    },
    {
      id: 'gold',
      label: 'Gold',
      hi: 'स्वर्ण · 22K 916',
      brand: 'Hallmarked 22K & 18K',
    },
    {
      id: 'silver',
      label: 'Silver',
      hi: 'चाँदी · 925',
      brand: 'Ornaments & Poojaware',
    },
    {
      id: 'bridal',
      label: 'Bridal Set & Custom',
      hi: 'दुल्हन · कस्टम',
      brand: 'Made to Your Wish',
    },
  ] as MenuCategory[],

  menu: [
    // DIAMOND: Pendant, Ring, Earrings
    {
      id: 'diamond-pendant',
      cat: 'diamond',
      name: 'Diamond Pendant',
      price: 28500,
      img: '/assets/aistudio/image_cabb988e.png',
      options: { label: 'Finish', choices: ['18K Yellow Gold', '18K Rose Gold', 'White Gold'] },
      desc: 'Swirl crescent and solitaire pendants set with certified brilliant-cut diamonds.',
    },
    {
      id: 'diamond-ring',
      cat: 'diamond',
      name: 'Diamond Ring',
      price: 34500,
      img: '/assets/aistudio/image_5bcbb1ec.png',
      options: { label: 'Style', choices: ['Ladies Solitaire', 'Gents Band', 'Couple Pair'] },
      desc: 'Engagement solitaires, marquise vine bands and daily-wear certified diamond rings.',
    },
    {
      id: 'diamond-earrings',
      cat: 'diamond',
      name: 'Diamond Earrings',
      price: 32000,
      img: '/assets/aistudio/image_a4d27228.png',
      options: { label: 'Drop Style', choices: ['Geometric Drops', 'Floral Studs'] },
      desc: 'Elongated geometric prism drops and everyday diamond stud earrings.',
    },
    {
      id: 'diamond-chandelier-earrings',
      cat: 'diamond',
      name: 'Diamond Floral Chandelier Earrings',
      price: 54000,
      img: '/assets/aistudio/image_50ea9d81.png',
      options: { label: 'Center Stone', choices: ['Citrine & Diamond', 'All Diamond'] },
      desc: 'Statement floral diamond drops crafted for receptions and festive occasions.',
    },

    // GOLD: Pendant, Ring (Gents & Ladies), Earrings, Chain, Necklace, Bangles, Bracelet
    {
      id: 'gold-pendant',
      cat: 'gold',
      name: 'Gold Pendant',
      price: 18500,
      img: '/assets/aistudio/image_cabb988e.png',
      options: { label: 'Purity', choices: ['22K 916 Gold', '18K Gold'] },
      desc: 'Classic daily-wear lockets, floral motifs and lightweight 22K gold pendants.',
    },
    {
      id: 'gold-ring',
      cat: 'gold',
      name: 'Gold Ring (Gents & Ladies)',
      price: 22000,
      img: '/assets/aistudio/image_0a5d762f.png',
      options: { label: 'For', choices: ['Ladies', 'Gents'] },
      desc: 'Filigree cocktail rings for ladies and classic signet or casting bands for gents.',
    },
    {
      id: 'gold-earrings',
      cat: 'gold',
      name: 'Gold Earrings & Jhumkas',
      price: 38500,
      img: '/assets/aistudio/image_c4923b2a.png',
      options: { label: 'Design', choices: ['Temple Jhumka', 'Chandbali Drop'] },
      desc: 'Hand-carved 22K gold bell jhumkas and ornate traditional chandbali drops.',
    },
    {
      id: 'gold-heritage-drops',
      cat: 'gold',
      name: 'Gold Heritage Drop Earrings',
      price: 42000,
      img: '/assets/aistudio/image_4f29e1bc.png',
      options: { label: 'Weight Class', choices: ['8–10 gm', '12–16 gm'] },
      desc: 'Intricate Assamese and Rajasthani filigree drop earrings with hanging gold beads.',
    },
    {
      id: 'gold-chain',
      cat: 'gold',
      name: 'Gold Chain',
      price: 46000,
      img: '/assets/aistudio/image_48d4bb7b.png',
      options: { label: 'Style', choices: ['Rope & Bead', 'Box Link', 'Curb Link'] },
      desc: 'Durable 22K hallmarked rope, beaded and classic daily-wear chains for gents & ladies.',
    },
    {
      id: 'gold-necklace',
      cat: 'gold',
      name: 'Gold Necklace',
      price: 98000,
      img: '/assets/aistudio/image_b38d1ed6.png',
      options: { label: 'Pattern', choices: ['Filigree Collar', 'Rani Haar'] },
      desc: 'Fine latticework gold collar necklaces paired with matching drop earrings.',
    },
    {
      id: 'gold-bangles',
      cat: 'gold',
      name: 'Gold Bangles (Pair)',
      price: 84000,
      img: '/assets/aistudio/image_f5d8bbed.png',
      options: { label: 'Finish', choices: ['Carved Churi', 'Kangan Kada'] },
      desc: '22K hallmarked bridal kangan and filigree cutwork bangles crafted to size.',
    },
    {
      id: 'gold-bracelet',
      cat: 'gold',
      name: 'Gold Bracelet',
      price: 36000,
      img: '/assets/aistudio/image_48d4bb7b.png',
      options: { label: 'For', choices: ['Ladies', 'Gents'] },
      desc: 'Sleek link bracelets, tennis styles and heavy 22K gents wrist chains.',
    },

    // SILVER: Chain, Ring, Earring, Bracelet, Payal, Bicchiya (+ Poojaware)
    {
      id: 'silver-chain',
      cat: 'silver',
      name: 'Silver Chain',
      price: 2800,
      img: '/assets/aistudio/image_15c5a67b.png',
      options: { label: 'Weight', choices: ['Light Daily', 'Heavy Curb'] },
      desc: '925 sterling silver curb and box chains with high-polish anti-tarnish finish.',
    },
    {
      id: 'silver-ring',
      cat: 'silver',
      name: 'Silver Ring',
      price: 1650,
      img: '/assets/aistudio/image_e52e1a11.png',
      options: { label: 'For', choices: ['Ladies', 'Gents'] },
      desc: 'Crossover zircon sterling bands, solitaire rings and astrological gents rings.',
    },
    {
      id: 'silver-earring',
      cat: 'silver',
      name: 'Silver Earring',
      price: 1850,
      img: '/assets/aistudio/image_a4d27228.png',
      options: { label: 'Style', choices: ['Studs', 'Oxidised Jhumki'] },
      desc: '925 silver everyday studs, hoops and handcrafted festive jhumkis.',
    },
    {
      id: 'silver-bracelet',
      cat: 'silver',
      name: 'Silver Bracelet',
      price: 3200,
      img: '/assets/aistudio/image_15c5a67b.png',
      options: { label: 'For', choices: ['Ladies', 'Gents'] },
      desc: 'Solid sterling silver link bracelets and minimalist kada cuffs.',
    },
    {
      id: 'silver-payal',
      cat: 'silver',
      name: 'Silver Payal (Anklets)',
      price: 6800,
      img: '/assets/aistudio/image_98914985.png',
      options: { label: 'Design', choices: ['Bridal Ghungroo', 'Sleek Daily'] },
      desc: 'Traditional multi-row filigree silver payals with delicate chime bells.',
    },
    {
      id: 'silver-bicchiya',
      cat: 'silver',
      name: 'Silver Bicchiya (Toe Rings)',
      price: 950,
      img: '/assets/aistudio/image_e52e1a11.png',
      options: { label: 'Set', choices: ['Single Pair', 'Bridal 3-Pair Set'] },
      desc: 'Adjustable pure silver toe rings in floral, stone-studded and plain finishes.',
    },
    {
      id: 'silver-idols-pooja',
      cat: 'silver',
      name: 'Silver Lakshmi–Ganesha & Pooja Set',
      price: 14500,
      img: '/assets/aistudio/image_ec661f8e.png',
      options: { label: 'Article', choices: ['Lakshmi–Ganesha Idols', 'Full Pooja Thali'] },
      desc: 'Pure silver ceremonial idols, kalash and engraved pooja thali sets for gifting.',
    },

    // BRIDAL SET & CUSTOMISATION
    {
      id: 'bridal-peacock-choker-set',
      cat: 'bridal',
      name: 'Royal Peacock Gold Bridal Set',
      price: 195000,
      img: '/assets/aistudio/image_33590057.png',
      options: { label: 'Customise', choices: ['Choker + Jhumkas', 'Full Bridal Suite'] },
      desc: 'Signature sculpted peacock 22K gold choker necklace paired with heirloom jhumkas.',
    },
    {
      id: 'bridal-filigree-set',
      cat: 'bridal',
      name: 'Heritage Filigree Bridal Necklace Set',
      price: 165000,
      img: '/assets/aistudio/image_b38d1ed6.png',
      options: { label: 'Customise', choices: ['Standard Set', 'Add Matching Bangles'] },
      desc: 'Full wedding collar and jhumka ensemble tailored to your preferred gold weight.',
    },
    {
      id: 'bridal-silver-pooja-trousseau',
      cat: 'bridal',
      name: 'Bridal Silver Trousseau & Thali Set',
      price: 42000,
      img: '/assets/aistudio/image_d0cb367e.png',
      options: { label: 'Include', choices: ['Thali + Kalash', 'With Payal & Bicchiya'] },
      desc: 'Curated bridal silver pooja thali, kalash, payal and bicchiya wedding trousseau.',
    },
    {
      id: 'custom-bespoke-jewellery',
      cat: 'bridal',
      name: 'Customise As Your Wish (Bespoke Order)',
      price: 15000,
      img: '/assets/aistudio/image_0a5d762f.png',
      options: { label: 'Metal', choices: ['Diamond', '22K Gold', '925 Silver', 'Bridal Set'] },
      desc: 'Bring your sketch, photo or family heirloom — we custom-craft to your exact weight, stone and design.',
    },
  ] as MenuItem[],

  slides: [
    {
      en: 'Diamond',
      hi: 'हीरा',
      tone: '#2c3e50',
      desc: 'Certified diamond pendants, engagement & band rings, and chandelier or stud earrings.',
      jump: 'diamond',
      cta: 'Explore Diamond',
      img: '/assets/aistudio/image_cabb988e.png',
      alt: 'Diamond and gold crescent swirl pendant on warm cream silk',
      w: 1000,
      h: 1200,
    },
    {
      en: 'Gold',
      hi: 'स्वर्ण',
      tone: '#8b5a19',
      desc: '22K 916 hallmarked pendants, gents & ladies rings, earrings, chains, necklaces, bangles & bracelets.',
      jump: 'gold',
      cta: 'Explore Gold',
      img: '/assets/aistudio/image_c4923b2a.png',
      alt: 'Handcrafted 22K gold temple filigree jhumka earrings',
      w: 1000,
      h: 1000,
    },
    {
      en: 'Silver',
      hi: 'चाँदी',
      tone: '#435361',
      desc: '925 silver chains, rings, earrings, bracelets, bridal payals, bicchiyas and pure silver poojaware.',
      jump: 'silver',
      cta: 'Explore Silver',
      img: '/assets/aistudio/image_15c5a67b.png',
      alt: 'Sterling silver curb chain on dark textured slate',
      w: 1000,
      h: 1000,
    },
    {
      en: 'Bridal Set',
      hi: 'दुल्हन सेट',
      tone: '#7d2626',
      desc: 'Complete bridal suites and custom-crafted designs made precisely as you wish in Tezpur.',
      jump: 'bridal',
      cta: 'Explore Bridal Sets',
      img: '/assets/aistudio/image_33590057.png',
      alt: 'Royal peacock 22K gold bridal choker necklace and jhumka set',
      w: 1000,
      h: 1000,
    },
  ] as CategorySlide[],

  ratings: {
    checked: 'Tezpur · Assam',
    list: [
      {
        id: 'google',
        name: 'Google Maps',
        score: 4.9,
        count: 420,
        unit: 'Tezpur showroom reviews',
        url: 'https://maps.app.goo.gl/7UdK55mUvYoELgDt8?g_st=ai',
      },
      {
        id: 'justdial',
        name: 'BIS 916 Trust',
        score: 5.0,
        count: 100,
        unit: '% hallmarked purity',
        url: 'https://maps.app.goo.gl/7UdK55mUvYoELgDt8?g_st=ai',
      },
      {
        id: 'instagram',
        name: 'Custom Orders',
        score: 4.9,
        count: 650,
        unit: 'bespoke bridal & family sets',
        url: 'https://wa.me/918638305151',
      },
    ] as RatingPlatform[],
    mentions: [
      ['22K Gold & Bangles', 48],
      ['Bridal Sets', 39],
      ['Custom Designs', 34],
      ['Diamond Rings & Drops', 27],
      ['Silver Payal & Bicchiya', 22],
      ['Gents & Ladies Rings', 19],
      ['Transparent Making', 16],
      ['Pooja Thali & Idols', 12],
    ] as [string, number][],
  },

  reviews: [
    {
      name: 'Ananya Sharma',
      stars: 5,
      when: 'Bridal Trousseau',
      source: 'Tezpur Showroom',
      quote:
        'Got my entire wedding bridal set and custom 22K bangles made exactly as I showed in my reference sketch. Honest weight and warm family service on M.D. Road.',
      items: [
        ['Bridal Gold Set', 'custom crafted'],
        ['916 HUID purity', 'verified'],
        ['Service', '5/5'],
      ],
    },
    {
      name: 'Rajeshwari Kalita',
      stars: 5,
      when: 'Tezpur, Assam',
      source: 'Google Maps',
      quote:
        'Opposite Iddgah Field, this is our trusted family jeweller for years. Bought a diamond pendant, gents gold ring and silver payals — finishing is superb.',
      items: [
        ['Diamond Pendant', 'certified'],
        ['Gents Gold Ring', '22K 916'],
        ['Silver Payal', 'intricate work'],
      ],
    },
    {
      name: 'Prashant Jain',
      stars: 5,
      when: 'Festive Purchase',
      source: 'Showroom Visit',
      quote:
        'Picked up a pure silver pooja thali set and Lakshmi-Ganesha idols for Diwali along with a gold chain. Clear pricing and they customise every piece as you wish.',
      items: [
        ['Silver Pooja Set', 'pure silver'],
        ['Gold Rope Chain', 'hallmarked'],
        ['Customisation', 'as wished'],
      ],
    },
  ] as ReviewItem[],

  mithaiBoxes: [
    {
      name: 'Royal Peacock Gold Bridal Set',
      note: 'Handcrafted 22K bridal choker with matching filigree jhumkas — customisable by weight',
      src: '/assets/aistudio/image_33590057.png',
      srcSm: '/assets/aistudio/image_33590057.png',
      w: 1000,
      h: 1000,
    },
    {
      name: 'Diamond Vine Solitaire Ring',
      note: 'Certified brilliant-cut diamond ring — custom-made in 18K yellow, rose or white gold',
      src: '/assets/aistudio/image_5bcbb1ec.png',
      srcSm: '/assets/aistudio/image_5bcbb1ec.png',
      w: 1000,
      h: 1200,
    },
    {
      name: '22K Carved Gold Kangan Bangles',
      note: 'Traditional heirloom bangles crafted to your exact wrist size and gold purity',
      src: '/assets/aistudio/image_f5d8bbed.png',
      srcSm: '/assets/aistudio/image_f5d8bbed.png',
      w: 1000,
      h: 1000,
    },
    {
      name: 'Silver Lakshmi–Ganesha & Pooja Set',
      note: 'Pure silver ceremonial idols, payals, bicchiyas and auspicious family gifting',
      src: '/assets/aistudio/image_ec661f8e.png',
      srcSm: '/assets/aistudio/image_ec661f8e.png',
      w: 1000,
      h: 1000,
    },
  ] as MithaiBox[],

  fssaiParts: [
    {
      len: 3,
      tag: 'Gold 22K',
      k: '916 Hallmark',
      v: '91.6% Pure 22K Gold',
      d: 'Every gold ring, chain, necklace, bangle and bridal set at A.K. Jain & Sons carries BIS 916 purity assurance.',
    },
    {
      len: 2,
      tag: 'Karat',
      k: '22K Standard',
      v: 'Traditional & Bridal Craft',
      d: 'Handcrafted in 22-karat yellow gold for lasting strength, rich lustre and heirloom resale value.',
    },
    {
      len: 3,
      tag: 'Diamond',
      k: '750 (18K Gold)',
      v: 'Certified Diamond Setting',
      d: '18K hallmarked settings engineered to hold certified natural diamonds securely in pendants, rings and earrings.',
    },
    {
      len: 3,
      tag: 'Silver',
      k: '925 Sterling',
      v: '92.5% Pure Silver',
      d: 'Fine sterling and pure silver for chains, rings, earrings, bracelets, bridal payals, bicchiyas and poojaware.',
    },
    {
      len: 3,
      tag: 'Custom',
      k: 'Made As You Wish',
      v: 'Bespoke Tezpur Craft',
      d: 'Custom sizing, stone selection, weight tailoring and personal engraving crafted directly to your wish.',
    },
  ] as HallmarkPart[],
};
