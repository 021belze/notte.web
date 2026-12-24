<script setup lang="ts">
const buka = ref(false)
const menu = [
  ['#katalog', 'Katalog'],
  ['#custom', 'Custom order'],
  ['#po-event', 'PO dan event'],
  ['#tentang', 'Tentang'],
]
</script>

<template>
  <!-- HP: spanduk dan navbar menempel bersama. Desktop: hanya spanduk yang menempel. -->
  <div class="atas">
    <p class="konsep">
      {{ DEMO ? 'Konsep desain dari pihak luar, bukan situs resmi Notte. Pemesanan dimatikan.' : 'Konsep demo, bukan situs resmi Notte' }}
    </p>
    <div class="bilah">
      <nav class="nav wadah" aria-label="Utama">
        <a class="logo" href="#">Notte<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3c8 0 14 6 14 14" /></svg></a>
        <button class="menu-tombol" type="button" :aria-expanded="buka" aria-controls="menu" @click="buka = !buka">
          {{ buka ? 'Tutup' : 'Menu' }}
        </button>
        <div id="menu" class="menu" :class="{ buka }">
          <a v-for="[href, label] in menu" :key="href" :href="href" @click="buka = false">{{ label }}</a>
          <a class="tombol tombol-susu menu-wa" :href="wa('Halo Minott, aku mau tanya produk Notte')" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.atas { position: sticky; top: 0; z-index: 10; }
.konsep { margin: 0; background: var(--cokelat); color: var(--susu); text-align: center; font-size: 13px; padding: 4px 12px; }
.bilah { background: var(--raspberry); color: var(--susu); }
.bilah :focus-visible { outline-color: var(--susu); }
.nav { display: flex; align-items: center; justify-content: space-between; padding-block: 10px; position: relative; }
.logo { font-family: 'DM Serif Display', serif; font-size: 32px; line-height: 1; text-decoration: none; display: flex; }
.logo svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 4; }
.menu-tombol { background: var(--susu); color: var(--cokelat); border: 0; border-radius: 99px; padding: 10px 20px; font: 800 14px Nunito, sans-serif; }
.menu { display: none; position: absolute; top: 100%; left: 16px; right: 16px; flex-direction: column; gap: 4px; padding: 16px; background: var(--cokelat); border-radius: 20px; max-height: calc(100dvh - 130px); overflow-y: auto; }
.menu.buka { display: flex; }
.menu a { text-decoration: none; font-weight: 800; padding: 10px 8px; }
.menu-wa { text-align: center; margin-top: 8px; }

@media (min-width: 1024px) {
  .atas { display: contents; }
  .konsep { position: sticky; top: 0; z-index: 10; }
  .nav { padding-block: 16px; }
  .logo { font-size: 36px; }
  .menu-tombol { display: none; }
  .menu { display: flex; position: static; flex-direction: row; align-items: center; gap: 32px; padding: 0; background: none; max-height: none; overflow: visible; }
  .menu-wa { margin: 0; }
}
</style>
