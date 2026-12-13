<script setup lang="ts">
import SectionShell from '@/components/ui/SectionShell.vue'
import RevealItem from '@/components/ui/RevealItem.vue'
import { profile } from '@/data/profile'
import { t } from '@/i18n'
</script>

<template>
  <SectionShell
    id="about"
    :eyebrow="{ en: 'About', id: 'Tentang' }"
    index="01"
    :title="{ en: 'I work behind the scenes of an app', id: 'Saya kerja di balik layar aplikasi' }"
  >
    <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <!-- Story -->
      <div class="lg:col-span-7">
        <RevealItem>
          <p class="text-lead text-ink text-pretty">
            {{ t({
              en: 'I work on the back of an app: the part that handles payments, stores data, and keeps everything secure. Users never see it. But if it breaks, the whole app breaks, so that part is mine to get right.',
              id: 'Saya kerja di bagian belakang aplikasi: yang ngurus pembayaran, nyimpan data, dan jaga keamanan. User nggak pernah lihat bagian ini. Tapi kalau rusak, seluruh aplikasi ikut rusak, jadi bagian itu yang harus saya bikin benar.',
            }) }}
          </p>
        </RevealItem>

        <RevealItem :delay="80">
          <p class="mt-6 text-ink-muted leading-relaxed text-pretty">
            {{ t({
              en: 'Right now I handle the backend for Reparty, a social party app at Holywings. People pay to create and join parties, so there is real money moving through it. I build the payments, the security, and the servers, and I make sure nothing goes wrong while someone’s money is still in the system.',
              id: 'Sekarang saya pegang backend Reparty, aplikasi social party di Holywings. Orang bayar buat bikin dan ikut party, jadi ada uang beneran yang jalan di dalamnya. Saya yang bangun pembayaran, keamanan, dan servernya, dan mastiin nggak ada yang salah selama uang orang masih ada di sistem.',
            }) }}
          </p>
        </RevealItem>

        <RevealItem :delay="160">
          <p class="mt-6 text-ink-muted leading-relaxed text-pretty">
            {{ t({
              en: 'Before Reparty I built HRIS systems: attendance, leave, and payroll for companies, where the numbers have to be exact. A lot of the work is connecting new features to software a company already uses, without breaking the old parts. What matters to me is not the newest framework, but a system that still runs correctly a year from now.',
              id: 'Sebelum Reparty saya bangun sistem HRIS: absensi, cuti, dan payroll buat perusahaan, di mana angkanya harus pas. Banyak kerjaannya soal nyambungin fitur baru ke software yang sudah dipakai perusahaan, tanpa ngerusak bagian lama. Buat saya yang penting bukan framework paling baru, tapi sistem yang setahun lagi masih jalan dengan benar.',
            }) }}
          </p>
        </RevealItem>
      </div>

      <!-- Now card -->
      <div class="lg:col-span-5">
        <RevealItem :delay="140">
          <div class="card p-6 sm:p-8">
            <div class="flex items-center gap-2.5">
              <span class="relative flex h-2 w-2 shrink-0">
                <span class="animate-pulse-dot absolute inset-0 rounded-full bg-accent"></span>
                <span class="absolute inset-0 rounded-full bg-accent/40 blur-[3px]"></span>
              </span>
              <span class="eyebrow before:hidden">{{ t({ en: 'Currently', id: 'Saat ini' }) }}</span>
            </div>

            <div class="mt-5 flex items-start justify-between gap-4">
              <div>
                <p class="text-h3 font-semibold tracking-tight text-balance">
                  {{ t(profile.currentRole) }}
                </p>
                <p class="mt-1 text-ink-muted">{{ profile.currentCompany }}</p>
              </div>
              <span
                class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0d0f13] ring-1 ring-line"
                title="Holywings Group"
              >
                <img src="/hwg-logo.png" alt="Holywings Group" class="h-6 w-auto object-contain" />
              </span>
            </div>

            <dl class="mt-7 space-y-4 border-t border-line pt-6 text-sm">
              <div class="flex items-baseline justify-between gap-4">
                <dt class="font-mono uppercase tracking-wider text-ink-faint">{{ t({ en: 'Based in', id: 'Berbasis di' }) }}</dt>
                <dd class="text-right text-ink">{{ t(profile.location) }}</dd>
              </div>
              <div class="flex items-baseline justify-between gap-4">
                <dt class="font-mono uppercase tracking-wider text-ink-faint">{{ t({ en: 'Timezone', id: 'Zona waktu' }) }}</dt>
                <dd class="text-right text-ink tabular-nums">{{ profile.timezone }}</dd>
              </div>
            </dl>

            <div
              class="mt-7 flex items-center gap-2.5 rounded-xl border border-accent-line/40 bg-accent-soft px-4 py-3 text-sm text-accent"
            >
              <span class="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span class="text-pretty">{{ t(profile.availabilityLabel) }}</span>
            </div>
          </div>
        </RevealItem>
      </div>
    </div>
  </SectionShell>
</template>
