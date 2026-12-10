<script setup lang="ts">
import { BRAND, HOURLY_RATES, ROI_PROCESSES, type RoiProcess } from '#shared/utils/servicios'

useSeoMeta({
  title: 'Calculadora de ahorro · Business Context AI',
  description: 'Elija un proceso repetitivo de su empresa y calcule cuántas horas y cuánto dinero puede recuperar al automatizarlo con IA.',
  ogTitle: 'Calculadora de ahorro · Business Context AI',
  ogDescription: '¿Cuántas horas le cuesta un proceso repetitivo? Calcule lo que puede recuperar al automatizarlo con IA.',
})

const CUSTOM_ID = 'personalizado'
const HOURS_PER_FTE = 160

const form = reactive({
  id: ROI_PROCESSES[0]!.id,
  unidad: ROI_PROCESSES[0]!.unidad,
  volumenMes: ROI_PROCESSES[0]!.volumenMes,
  minutosPorUnidad: ROI_PROCESSES[0]!.minutosPorUnidad,
  rol: ROI_PROCESSES[0]!.rol as string,
  tarifaOtro: 15,
  pctAutomatizable: ROI_PROCESSES[0]!.pctAutomatizable,
})

const formEl = ref<HTMLElement>()

function load(p: RoiProcess) {
  Object.assign(form, {
    id: p.id,
    unidad: p.unidad,
    volumenMes: p.volumenMes,
    minutosPorUnidad: p.minutosPorUnidad,
    rol: p.rol,
    pctAutomatizable: p.pctAutomatizable,
  })
}

function select(id: string) {
  const p = ROI_PROCESSES.find(x => x.id === id)
  if (p) {
    load(p)
  }
  else {
    form.id = CUSTOM_ID
    form.unidad = 'transacciones'
  }
  track('roi_process_selected', { process: id })
  if (import.meta.client && window.matchMedia('(max-width: 1023px)').matches) {
    formEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const nonNeg = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0)

const tarifa = computed(() => {
  const r = HOURLY_RATES.find(x => x.key === form.rol)
  return r ? r.rate : nonNeg(form.tarifaOtro)
})
const horasMes = computed(() => nonNeg(form.volumenMes) * nonNeg(form.minutosPorUnidad) / 60)
const horasAhorradas = computed(() => horasMes.value * Math.min(nonNeg(form.pctAutomatizable), 100) / 100)
const ahorroMes = computed(() => horasAhorradas.value * tarifa.value)
const ahorroAnio = computed(() => ahorroMes.value * 12)
const fte = computed(() => horasAhorradas.value / HOURS_PER_FTE)

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const num = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })
const dec = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1, minimumFractionDigits: 1 })

const selectedTitle = computed(() => ROI_PROCESSES.find(p => p.id === form.id)?.title ?? 'Proceso personalizado')

let trackTimer: ReturnType<typeof setTimeout> | undefined
watch(() => ({ ...form }), () => {
  clearTimeout(trackTimer)
  trackTimer = setTimeout(() => {
    track('roi_calculated', {
      process: form.id,
      horas_ahorradas_mes: Math.round(horasAhorradas.value),
      ahorro_mes_usd: Math.round(ahorroMes.value),
    })
  }, 1500)
})
onBeforeUnmount(() => clearTimeout(trackTimer))

const inputClass = 'w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-base text-neutral-900 transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20'
const labelClass = 'grid gap-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500'
</script>

<template>
  <div class="min-h-screen bg-neutral-50">
    <SiteHeader />

    <section class="relative overflow-hidden">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10">
        <div class="absolute -top-40 left-1/2 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-gradient-to-br from-primary-soft via-neutral-100 to-transparent opacity-70 blur-3xl" />
      </div>
      <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <span v-reveal class="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500 shadow-sm">
          <span class="h-1.5 w-1.5 rounded-full bg-primary" />
          Calculadora de ahorro
        </span>
        <h1 v-reveal="80" class="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-neutral-900 sm:text-5xl">
          ¿Cuánto le cuesta hoy un proceso repetitivo?
        </h1>
        <p v-reveal="160" class="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
          Elija un proceso parecido al suyo, ajuste los números y vea cuántas horas y cuánto dinero puede recuperar cada mes al automatizarlo con IA.
        </p>
      </div>
    </section>

    <section aria-labelledby="procesos-heading" class="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <h2 id="procesos-heading" class="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400">1 · Elija un proceso</h2>
      <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <button
          v-for="p in ROI_PROCESSES"
          :key="p.id"
          type="button"
          :aria-pressed="form.id === p.id"
          :class="form.id === p.id ? 'border-primary bg-primary-soft ring-2 ring-primary/30' : 'border-neutral-200 bg-white hover:border-neutral-400'"
          class="flex flex-col rounded-2xl border p-5 text-left transition"
          @click="select(p.id)"
        >
          <span class="text-base font-semibold text-neutral-900">{{ p.title }}</span>
          <span class="mt-1.5 text-sm leading-relaxed text-neutral-600">{{ p.description }}</span>
        </button>
        <button
          type="button"
          :aria-pressed="form.id === CUSTOM_ID"
          :class="form.id === CUSTOM_ID ? 'border-primary bg-primary-soft ring-2 ring-primary/30' : 'border-dashed border-neutral-300 bg-neutral-50 hover:border-neutral-500'"
          class="flex flex-col rounded-2xl border p-5 text-left transition"
          @click="select(CUSTOM_ID)"
        >
          <span class="text-base font-semibold text-neutral-900">Proceso personalizado</span>
          <span class="mt-1.5 text-sm leading-relaxed text-neutral-600">¿Su proceso no está en la lista? Use sus propios números.</span>
        </button>
      </div>

      <div ref="formEl" class="mt-12 grid scroll-mt-24 gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-start">
        <div class="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8">
          <h2 class="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400">2 · Ajuste los números</h2>
          <p class="mt-2 text-lg font-semibold text-neutral-900">{{ selectedTitle }}</p>
          <div class="mt-6 grid gap-5">
            <div class="grid gap-5 sm:grid-cols-2">
              <label :class="labelClass">
                {{ form.id === CUSTOM_ID ? 'Transacciones' : form.unidad }} al mes
                <input v-model.number="form.volumenMes" type="number" min="0" step="1" inputmode="numeric" :class="inputClass">
              </label>
              <label :class="labelClass">
                Minutos por {{ form.id === CUSTOM_ID ? 'transacción' : 'unidad' }}
                <input v-model.number="form.minutosPorUnidad" type="number" min="0" step="0.5" inputmode="decimal" :class="inputClass">
              </label>
            </div>
            <div class="grid gap-5 sm:grid-cols-2">
              <label :class="labelClass">
                Quién lo hace
                <select v-model="form.rol" :class="inputClass">
                  <option v-for="r in HOURLY_RATES" :key="r.key" :value="r.key">{{ r.label }} · ${{ r.rate }}/h</option>
                  <option value="otro">Otro costo por hora</option>
                </select>
              </label>
              <label v-if="form.rol === 'otro'" :class="labelClass">
                Costo por hora (USD)
                <input v-model.number="form.tarifaOtro" type="number" min="0" step="0.5" inputmode="decimal" :class="inputClass">
              </label>
            </div>
            <label :class="labelClass">
              <span class="flex items-baseline justify-between">
                Parte que hace la IA
                <span class="text-base font-semibold normal-case tracking-normal text-neutral-900 tabular-nums">{{ form.pctAutomatizable }}%</span>
              </span>
              <input v-model.number="form.pctAutomatizable" type="range" min="0" max="100" step="5" class="w-full accent-primary">
            </label>
            <p class="text-xs leading-relaxed text-neutral-500">
              Costo por hora con prestaciones. Hoy este proceso ocupa
              <strong class="font-semibold text-neutral-800">{{ num.format(horasMes) }} horas al mes</strong> de su equipo.
            </p>
          </div>
        </div>

        <div class="rounded-3xl bg-neutral-900 p-6 text-white sm:p-8 lg:sticky lg:top-24" aria-live="polite">
          <h2 class="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400">3 · Lo que puede recuperar</h2>
          <p class="mt-5 text-[11px] font-medium uppercase tracking-[0.14em] text-primary">Ahorro al mes</p>
          <p class="mt-1 text-5xl font-semibold tracking-tight text-amber-300 tabular-nums">{{ usd.format(ahorroMes) }}</p>
          <dl class="mt-6 grid grid-cols-2 gap-4 border-t border-neutral-700 pt-5">
            <div>
              <dt class="text-xs text-neutral-400">Horas recuperadas al mes</dt>
              <dd class="mt-1 text-2xl font-semibold tabular-nums">{{ num.format(horasAhorradas) }} h</dd>
            </div>
            <div>
              <dt class="text-xs text-neutral-400">Ahorro al año</dt>
              <dd class="mt-1 text-2xl font-semibold tabular-nums">{{ usd.format(ahorroAnio) }}</dd>
            </div>
            <div class="col-span-2">
              <dt class="text-xs text-neutral-400">Equivale a</dt>
              <dd class="mt-1 text-base font-medium">≈ {{ dec.format(fte) }} personas de tiempo completo</dd>
            </div>
          </dl>
          <p class="mt-5 text-xs leading-relaxed text-neutral-400">
            Estimado con valores típicos; ajústelos a su proceso. Cada proceso queda en producción en 2 semanas.
          </p>
          <div class="mt-6 flex flex-col gap-3 sm:flex-row">
            <a :href="BRAND.callUrl" target="_blank" rel="noopener" class="inline-flex flex-1 items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark" @click="track('call_booking_click', { source: 'calculadora', process: form.id })">
              Agendar una llamada
            </a>
            <NuxtLink to="/#planes" class="inline-flex flex-1 items-center justify-center rounded-xl border border-neutral-600 px-4 py-3 text-sm font-semibold text-white transition hover:border-white">
              Ver planes
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>
