<script setup lang="ts">
const servicios = [
  { title: 'Diseño UI/UX', text: 'Interfaces claras, pensadas para convertir.' },
  { title: 'Frontend', text: 'Código rápido y escalable con React, Next.js y Vue.' },
  { title: 'Backend', text: 'APIs y bases de datos que crecen con tu negocio.' },
  { title: 'SEO y rendimiento', text: 'Optimización técnica y tiempos de carga cortos.' },
]
</script>

<template>
  <section id="servicios" class="py-20 md:py-28">
    <div class="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
      <h2 class="type-heading text-4xl md:text-5xl lg:col-span-4">Servicios</h2>

      <dl class="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
        <div v-for="s in servicios" :key="s.title" class="border-t border-line py-6">
          <dt class="type-title text-xl">{{ s.title }}</dt>
          <dd class="mt-2 text-muted">{{ s.text }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
