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
    en: 'A backend developer from Tangerang. I build the back end of an app: the part that handles payments, data, and security, and keeps everything running. Users never see it, but the whole app depends on it. Right now I’m the backend developer behind Reparty, a social party app at Holywings where real money changes hands, so the details have to be right.',
    id: 'Backend developer dari Tangerang. Saya bangun bagian belakang aplikasi: yang ngurus pembayaran, data, dan keamanan, sekaligus bikin semuanya tetap jalan. User nggak lihat bagian ini, tapi seluruh aplikasi bergantung padanya. Saat ini saya backend developer di balik Reparty, aplikasi social party di Holywings tempat uang sungguhan berpindah tangan, jadi detailnya harus benar.',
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
