<script setup lang="ts">
import SectionShell from '@/components/ui/SectionShell.vue'
import RevealItem from '@/components/ui/RevealItem.vue'
import AppIcon from '@/components/icons/AppIcon.vue'
import { profile } from '@/data/profile'
import { t } from '@/i18n'
</script>

<template>
  <SectionShell
    id="about"
    :eyebrow="{ en: 'About', id: 'Tentang' }"
    index="01"
    :title="{ en: 'Backend that reaches the user’s screen.', id: 'Backend yang sampai ke layar pengguna.' }"
  >
    <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <!-- Story -->
      <div class="lg:col-span-7">
        <RevealItem>
          <p class="text-lead text-ink text-pretty">
            {{ t({
              en: 'Most of what I build is invisible on purpose. If the payment goes through, the data stays correct, and the app is still running at 2am, that quiet part is mine.',
              id: 'Sebagian besar yang saya bangun memang nggak kelihatan — dan itu disengaja. Kalau pembayaran berhasil, datanya tetap benar, dan aplikasinya masih jalan jam 2 pagi, bagian sunyi itulah tanggung jawab saya.',
            }) }}
          </p>
        </RevealItem>

        <RevealItem :delay="80">
          <p class="mt-6 text-ink-muted leading-relaxed text-pretty">
            {{ t({
              en: 'Take Reparty, the one I’m on now: people pay to host and join parties, so real money moves between strangers. The moment that happens, “almost right” stops being good enough — so I handle the payments, the security, and the servers it runs on, and I make sure the awkward edge cases hold before anyone ever feels them.',
              id: 'Ambil contoh Reparty, yang saya kerjakan sekarang: orang membayar buat nge-host dan ikut party, jadi uang beneran berpindah antar orang asing. Begitu itu terjadi, “hampir benar” nggak lagi cukup — jadi saya pegang pembayaran, keamanan, dan server tempatnya jalan, dan memastikan edge case yang rumit sudah aman sebelum user sempat merasakannya.',
            }) }}
          </p>
        </RevealItem>

        <RevealItem :delay="160">
          <p class="mt-6 text-ink-muted leading-relaxed text-pretty">
            {{ t({
              en: 'Before Reparty I built HRIS platforms — the systems a company uses to run attendance and payroll, where the numbers have to be exact. A lot of that work is fitting cleanly into software a company already depends on, without breaking what’s there. I care less about chasing the newest framework and more about the thing still working reliably a year from now.',
              id: 'Sebelum Reparty saya membangun platform HRIS — sistem yang dipakai perusahaan buat mengelola absensi dan payroll, di mana angkanya harus presisi. Banyak dari kerjaan itu soal menyatu rapi dengan software yang sudah diandalkan perusahaan, tanpa merusak yang ada. Saya nggak terlalu ngejar framework terbaru; yang lebih saya pedulikan adalah sistem yang tetap jalan andal setahun ke depan.',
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
