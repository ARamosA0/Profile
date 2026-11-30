<script setup lang="ts">
import { site } from '../data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="on-basalt bg-ink text-basalt-muted">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-2 border-t border-basalt-line px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
    >
      <p>© {{ year }} {{ site.name }}</p>
      <p>{{ site.city }}</p>
    </div>
  </footer>
</template>
