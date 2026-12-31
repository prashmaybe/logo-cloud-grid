<script setup lang="ts">
import '../html/logo-cloud-grid.css';

interface LogoItem {
  name: string;
  icon: string;
  weight?: string;
}

const props = withDefaults(
  defineProps<{
    title?: string;
    subtitle?: string;
  }>(),
  {
    title: 'Trusted by these companies',
    subtitle: "Used by the world's leading teams & startups",
  }
);

const emit = defineEmits<{ (e: 'logo-click', name: string): void }>();

const logos: LogoItem[] = [
  { name: 'Google', icon: 'hi-google', weight: 'fw-semibold fs-lg' },
  { name: 'Apple', icon: 'hi-apple', weight: 'fw-semibold fs-lg' },
  { name: 'GitHub', icon: 'hi-github', weight: 'fw-bold fs-lg' },
  { name: 'Stripe', icon: 'hi-stripe', weight: 'fw-bold fs-lg' },
  { name: 'PayPal', icon: 'hi-paypal', weight: 'fw-bold fs-lg' },
  { name: 'LinkedIn', icon: 'hi-linkedin', weight: 'fw-semibold fs-lg' },
  { name: 'Meta', icon: 'hi-facebook', weight: 'fw-bold fs-lg' },
  { name: 'Instagram', icon: 'hi-instagram', weight: 'fw-semibold fs-lg' },
  { name: 'YouTube', icon: 'hi-youtube', weight: 'fw-bold fs-lg' },
  { name: 'X', icon: 'hi-twitter-x', weight: 'fw-semibold fs-lg' },
  { name: 'WhatsApp', icon: 'hi-whatsapp', weight: 'fw-semibold fs-lg' },
  { name: 'Telegram', icon: 'hi-telegram', weight: 'fw-semibold fs-lg' },
];
</script>

<template>
  <section class="boodoo-logo-cloud py-5" :aria-label="props.title">
    <div class="container">
      <div class="text-center mb-3">
        <h2 class="fs-2xl fw-bold mb-0.5">{{ props.title }}</h2>
        <p class="text-muted fs-sm mb-0"><span>{{ props.subtitle }}</span></p>
      </div>

      <div class="row g-2 align-items-center justify-content-center text-center">
        <div v-for="logo in logos" :key="logo.name" class="col-6 col-md-4 col-lg-2">
          <div
            :class="`boodoo-logo-cloud__item d-inline-flex align-items-center gap-0.5 ${logo.weight ?? 'fw-semibold fs-lg'}`"
            @click="emit('logo-click', logo.name)"
          >
            <i :class="logo.icon" aria-hidden="true"></i>
            <span>{{ logo.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
