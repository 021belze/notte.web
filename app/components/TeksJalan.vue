<script setup lang="ts">
const jenis = ['Pouch', 'Tas', 'Piyama', 'Bantal', 'Selimut', 'Scrunchie', 'Bucket hat', 'Sandal', 'Hand banner']
</script>

<template>
  <div class="jalan" aria-label="Jenis produk: pouch, tas, piyama, bantal, selimut, scrunchie, bucket hat, sandal, hand banner">
    <div class="rel" aria-hidden="true">
      <span v-for="(j, i) in [...jenis, ...jenis]" :key="i">{{ j }}</span>
    </div>
  </div>
</template>

<style scoped>
.jalan { background: var(--cokelat); color: var(--susu); overflow: hidden; rotate: -2deg; margin: 0 -20px -12px; position: relative; z-index: 2; padding-block: 12px; }
.rel { display: flex; width: max-content; animation: geser 30s linear infinite; }
span { font: 30px/1 'Lilita One', sans-serif; display: flex; align-items: center; white-space: nowrap; }
span::after { content: ''; width: 14px; height: 14px; border-radius: 50%; background: var(--peach); margin-inline: 24px; }
@keyframes geser { to { translate: -50% 0; } }
@media (min-width: 1024px) { span { font-size: 44px; } }
</style>
