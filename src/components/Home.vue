<script setup lang="ts">
import { onMounted } from 'vue'
import Inicio from './Inicio.vue'
import Proyectos from './Proyectos.vue'
import Servicios from './Servicios.vue'
import Trayectoria from './Trayectoria.vue'
import Contacto from './Contacto.vue'
import { site } from '../data/site'
import { useScrollSpy } from '../composables/useScrollSpy'

useScrollSpy(['inicio', 'proyectos', 'servicios', 'trayectoria', 'contacto'])

onMounted(() => {
  document.title = `${site.name} — ${site.role} | ${site.specialty}`
})
</script>

<template>
  <Inicio />
  <Proyectos />
  <Servicios />
  <Trayectoria />
  <Contacto />
</template>
