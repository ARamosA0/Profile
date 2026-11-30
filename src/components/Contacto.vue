<script setup lang="ts">
import { site } from '../data/site'
</script>

<template>
  <section id="contacto" class="on-basalt bg-ink py-20 text-paper md:py-28">
    <div class="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-end lg:gap-12 lg:px-8">
      <h2 class="type-display text-5xl md:text-6xl lg:col-span-7 lg:text-7xl">¿Tienes un proyecto en mente?</h2>

      <div class="lg:col-span-5 lg:pb-2">
        <p class="type-lead text-basalt-muted">Cuéntanos tu idea. Respondemos en menos de 24 horas.</p>
        <a :href="site.whatsapp" target="_blank" rel="noopener noreferrer" class="btn btn-light mt-7">
          Escríbenos por WhatsApp
        </a>
        <ul class="mt-8 space-y-1 text-basalt-muted">
          <li><a :href="`mailto:${site.email}`" class="link-quiet hover:text-paper">{{ site.email }}</a></li>
          <li><a :href="`tel:${site.phone.replace(/\s/g, '')}`" class="link-quiet num hover:text-paper">{{ site.phone }}</a></li>
        </ul>
      </div>
    </div>
  </section>
</template>
