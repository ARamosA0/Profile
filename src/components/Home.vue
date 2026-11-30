<script setup lang="ts">
import { onMounted } from 'vue'
import Inicio from './Inicio.vue'
import Proyectos from './Proyectos.vue'
import Servicios from './Servicios.vue'
import Proceso from './Proceso.vue'
import Contacto from './Contacto.vue'
import { site } from '../data/site'
import { useScrollSpy } from '../composables/useScrollSpy'

useScrollSpy(['inicio', 'proyectos', 'servicios', 'proceso', 'contacto'])

onMounted(() => {
  document.title = `${site.name} — Desarrollo web en Arequipa`
})
</script>

<template>
  <Inicio />
  <Proyectos />
  <Servicios />
  <Proceso />
  <Contacto />
</template>
