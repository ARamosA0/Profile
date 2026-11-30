<script setup lang="ts">
// Es una secuencia real, por eso lleva numeración.
const pasos = [
  { title: 'Planificación', text: 'Objetivos, audiencia y estrategia.' },
  { title: 'Diseño', text: 'Prototipos para validar la experiencia antes del código.' },
  { title: 'Desarrollo', text: 'Código limpio, probado y con buenas prácticas.' },
  { title: 'Lanzamiento', text: 'Despliegue, optimización y soporte continuo.' },
]
</script>

<template>
  <section id="proceso" class="bg-stone py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h2 class="type-heading text-4xl md:text-5xl">Proceso</h2>

      <ol class="mt-12 grid gap-y-10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-0">
        <li v-for="(p, i) in pasos" :key="p.title" class="step relative">
          <div class="flex items-center">
            <span class="num step-index">{{ i + 1 }}</span>
            <span v-if="i < pasos.length - 1" class="step-line hidden lg:block" aria-hidden="true"></span>
          </div>
          <h3 class="type-title mt-5 text-xl lg:pr-8">{{ p.title }}</h3>
          <p class="mt-2 text-muted lg:pr-8">{{ p.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.step-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  flex-shrink: 0;
  border: 1.5px solid var(--color-ink);
  border-radius: 999px;
  font-stretch: 112%;
  font-weight: 600;
}

.step-line {
  height: 1.5px;
  flex: 1;
  margin: 0 0.75rem;
  background: #bfc6c0;
}
</style>
