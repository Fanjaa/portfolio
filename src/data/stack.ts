import type { StackGroup } from './types'

export const stackGroups: StackGroup[] = [
  {
    name: { en: 'Backend', id: 'Backend' },
    hint: { en: 'The logic that runs the app', id: 'Logika yang menjalankan aplikasi' },
    items: [
      { name: 'Laravel', primary: true },
      { name: 'NestJS', primary: true },
      { name: 'PHP' },
      { name: 'PostgreSQL', primary: true },
      { name: 'MySQL' },
      { name: 'Redis' },
      { name: 'REST APIs' },
    ],
  },
  {
    name: { en: 'Security & Payments', id: 'Keamanan & Pembayaran' },
    hint: { en: 'Where a bug costs real money', id: 'Tempat sebuah bug bikin rugi beneran' },
    items: [
      { name: 'Xendit', primary: true },
      { name: 'HMAC signing', primary: true },
      { name: 'RBAC' },
      { name: 'JWT' },
      { name: 'OTP Auth' },
      { name: 'Audit logs' },
    ],
  },
  {
    name: { en: 'Infra & DevOps', id: 'Infra & DevOps' },
    hint: { en: 'Built and run by me', id: 'Dibangun dan dijalankan sendiri' },
    items: [
      { name: 'Docker', primary: true },
      { name: 'Linux' },
      { name: 'Nginx' },
      { name: 'GitHub Actions', primary: true },
      { name: 'Termius (SSH)' },
      { name: 'Cloudflare R2' },
      { name: 'Backblaze B2' },
      { name: 'Sentry' },
      { name: 'Tailscale' },
    ],
  },
  {
    name: { en: 'Realtime & Mobile', id: 'Realtime & Mobile' },
    hint: { en: 'Live updates and the mobile app', id: 'Update langsung dan aplikasi mobile' },
    items: [
      { name: 'Laravel Reverb', primary: true },
      { name: 'WebSocket' },
      { name: 'Flutter', primary: true },
      { name: 'Dart' },
      { name: 'GetX' },
      { name: 'Firebase FCM' },
    ],
  },
  {
    name: { en: 'Frontend', id: 'Frontend' },
    hint: { en: 'The screens people actually use', id: 'Layar yang langsung dipakai orang' },
    items: [
      { name: 'Vue', primary: true },
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'TypeScript', primary: true },
      { name: 'PrimeVue' },
      { name: 'TailwindCSS', primary: true },
      { name: 'Bootstrap' },
    ],
  },
  {
    name: { en: 'Craft & Tooling', id: 'Craft & Tooling' },
    hint: { en: 'Tested, documented, shipped', id: 'Teruji, terdokumentasi, dirilis' },
    items: [
      { name: 'PHPUnit' },
      { name: 'Swagger' },
      { name: 'Postman' },
      { name: 'Git' },
      { name: 'VS Code' },
    ],
  },
]
