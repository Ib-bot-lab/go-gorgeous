// ─────────────────────────────────────────────────────────────
//  EDIT YOUR BUSINESS DETAILS HERE
// ─────────────────────────────────────────────────────────────
export const BRAND = {
  name: 'Go Gorgeous', // big wordmark text used in the hero + footer
  fullName: 'Go Gorgeous',
  // Your long logo image. Put the file in the /public folder
  // (e.g. public/logo.png) and change this to '/logo.png'
  logo: '/logo.svg',
  whatsapp: '2348000000000', // international format, no + or spaces
  phone: '+234 800 000 0000',
  instagram: 'gogorgeous',
  email: 'hello@gogorgeous.com',
  location: 'Lagos, Nigeria',
  since: 2015,
}

export const waLink = (text = 'Hello! I saw your website and I would like to make an enquiry.') =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`

// Online images (Unsplash). Swap any URL for your own photo later.
const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const HERO_IMAGES = [
  u('1777566131330-43fd5946c8f8', 700), // white lace
  u('1631982690223-8aa4be0a2497', 700), // gold rings
  u('1784123476742-de48239d2fb0', 700), // ankara print
  u('1599707367072-cd6ada2bc375', 700), // diamonds
  u('1634225234360-7c921a9d2400', 700), // lace on black
  u('1617038220319-276d3cfab638', 700), // gold earrings
]

export const STATEMENT =
  'Every yard tells a story. From delicate Swiss lace to bold Ankara and Atampa prints, finished with gold and diamonds that shine, we dress you for the moments you will never forget.'

export const FEATURE_IMAGE = u('1768212565426-58b089b6386d', 2000)

export const SERVICES = [
  {
    no: '01',
    title: 'Lace',
    text: 'Swiss, French, cord, beaded and sequin lace in rich colours, perfect for weddings, owambe and every big celebration.',
    tags: ['Swiss Lace', 'Cord Lace', 'Beaded Lace', 'Bridal'],
    img: u('1769420290265-6359445daaa4'),
  },
  {
    no: '02',
    title: 'Ankara & Atampa',
    text: 'Bold, quality wax prints that hold their colour. From everyday styles to matching family sets and Asoebi.',
    tags: ['Wax Print', 'Atampa', 'Asoebi', 'George'],
    img: u('1768212566108-4ce4f329e4d2'),
  },
  {
    no: '03',
    title: 'Jewelry',
    text: 'Gold necklaces, earrings, bracelets and rings, plus sparkling diamond pieces, chosen to complete your look for every occasion.',
    tags: ['Gold', 'Diamonds', 'Rings', 'Bridal Sets'],
    img: u('1650455221359-3aebf920bcc5'),
  },
]

export const MARQUEE = ['Swiss Lace', 'Ankara', 'Atampa', 'Gold', 'Cord Lace', 'Diamonds', 'George', 'Bridal Sets']

export const GALLERY = [
  { img: u('1765685537256-1ea4be3f3e00', 900), label: 'Ankara Collection' },
  { img: u('1627012898015-aa708e5c53ee', 900), label: 'Floral Lace' },
  { img: u('1605100804763-247f67b3557e', 900), label: 'Diamond Rings' },
  { img: u('1593803926640-0c663fabfaf5', 900), label: 'Atampa Prints' },
  { img: u('1783541507490-edb026e2a961', 900), label: 'Gold Pendants' },
  { img: u('1771074153284-05f204f42d97', 900), label: 'Cord Lace' },
  { img: u('1605100804567-1ffe942b5cd6', 900), label: 'Diamond Pendants' },
  { img: u('1778000000743-87e855360c51', 900), label: 'Gold Bracelets' },
]

export const ABOUT_IMAGE = u('1552710307-537199cd41c0', 1400)

export const STATS = [
  { value: 10, suffix: '+', label: 'Years in business' },
  { value: 5000, suffix: '+', label: 'Happy customers' },
  { value: 300, suffix: '+', label: 'Fabric designs' },
]
