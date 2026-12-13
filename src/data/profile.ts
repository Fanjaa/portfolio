import type { SocialLink, NavItem } from './types'

export const profile = {
  name: 'Muhammad Irfannurroja',
  shortName: 'Fanja',
  initials: 'MI',
  roles: ['Backend Developer', 'Infrastructure', 'Security'],
  location: { en: 'Tangerang, Indonesia', id: 'Kota Tangerang, Indonesia' },
  timezone: 'GMT+7',
  currentCompany: 'Holywings Group',
  email: 'Irfannurroja28@gmail.com',
  phone: '+62 895 2389 6667',
  cv: '/cv/Muhammad-Irfannurroja-CV.pdf',
  availabilityLabel: {
    en: 'Open to select roles & freelance',
    id: 'Terbuka untuk role terpilih & freelance',
  },
  currentRole: { en: 'Backend Developer', id: 'Backend Developer' },
  headline: {
    en: 'I build the systems companies actually run on.',
    id: 'Saya membangun sistem yang benar-benar dijalankan perusahaan.',
  },
  intro: {
    en: 'A backend developer from Tangerang. I build the engine behind an app — the part users never see but rely on every time money moves or data gets saved — and I keep it running in production. Right now I’m the backend developer behind Reparty, a social party app at Holywings where real money changes hands, so there’s no room to get the details wrong.',
    id: 'Backend developer dari Tangerang. Saya membangun mesin di balik sebuah aplikasi — bagian yang nggak kelihatan user tapi dipakai tiap kali uang berpindah atau data disimpan — dan menjaganya tetap jalan di production. Saat ini saya backend developer di balik Reparty, aplikasi social party di Holywings tempat uang sungguhan berpindah tangan, jadi nggak ada ruang buat salah di detail.',
  },
} as const

export const socials: SocialLink[] = [
  { label: 'GitHub', handle: 'Fanjaa', href: 'https://github.com/Fanjaa', icon: 'github' },
  { label: 'LinkedIn', handle: 'in/fanjaaa', href: 'https://www.linkedin.com/in/fanjaaa/', icon: 'linkedin' },
  { label: 'Instagram', handle: '@fanja.dev', href: 'https://instagram.com/fanja.dev', icon: 'instagram' },
  { label: 'TikTok', handle: '@fanja.dev', href: 'https://www.tiktok.com/@fanja.dev', icon: 'tiktok' },
]

export const nav: NavItem[] = [
  { id: 'about', label: { en: 'About', id: 'Tentang' } },
  { id: 'expertise', label: { en: 'Expertise', id: 'Keahlian' } },
  { id: 'work', label: { en: 'Work', id: 'Karya' } },
  { id: 'experience', label: { en: 'Experience', id: 'Pengalaman' } },
  { id: 'stack', label: { en: 'Stack', id: 'Stack' } },
  { id: 'contact', label: { en: 'Contact', id: 'Kontak' } },
]
