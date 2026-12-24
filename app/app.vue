<script setup lang="ts">
const info = ref(false)
let waktu: ReturnType<typeof setTimeout>

// Di demo publik semua link keluar mengarah ke #demo: tahan klik dan beri tahu.
function tahan(e: MouseEvent) {
  if (!(e.target as HTMLElement).closest('a[href="#demo"]')) return
  e.preventDefault()
  info.value = true
  clearTimeout(waktu)
  waktu = setTimeout(() => (info.value = false), 3000)
}
</script>

<template>
  <div @click.capture="tahan">
    <NuxtPage />
    <p class="info" role="status" :class="{ tampil: info }">{{ info ? 'Tautan ini dimatikan di versi demo.' : '' }}</p>
  </div>
</template>

<style scoped>
.info { position: fixed; left: 50%; bottom: 20px; translate: -50% 0; z-index: 20; margin: 0; width: max-content; max-width: 90vw; background: var(--cokelat); color: var(--susu); border-radius: 99px; padding: 12px 20px; font-weight: 800; visibility: hidden; }
.info.tampil { visibility: visible; }
</style>
