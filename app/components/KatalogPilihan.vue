<script setup lang="ts">
import produk from '~~/data/produk.json'

const base = useRuntimeConfig().app.baseURL
</script>

<template>
  <section id="katalog" class="katalog">
    <div class="wadah">
      <h2>Pilih barang gemesmu</h2>
      <ul>
        <li v-for="p in produk" :key="p.slug">
          <div class="foto"><img :src="base + p.foto.slice(1)" :alt="p.nama" width="500" height="500" loading="lazy"></div>
          <h3>{{ p.nama }}</h3>
          <p>{{ p.mulai ? 'mulai ' : '' }}{{ rupiah(p.harga) }}</p>
          <div class="aksi">
            <a class="tombol tombol-raspberry" :href="LINK.shopee" target="_blank" rel="noopener" :aria-label="`Beli ${p.nama} di Shopee`">Shopee</a>
            <a class="tombol tombol-garis" :href="wa(`Halo Minott, aku mau tanya ${p.nama}`)" target="_blank" rel="noopener" :aria-label="`Tanya ${p.nama} lewat WhatsApp`">Tanya</a>
          </div>
        </li>
      </ul>
      <a class="lengkap" :href="LINK.katalog" target="_blank" rel="noopener">Buka katalog lengkap (PDF)</a>
    </div>
  </section>
  <div class="renda renda-lilac" aria-hidden="true" />
</template>

<style scoped>
.katalog { background: var(--lilac); padding-block: 72px 40px; }
ul { list-style: none; padding: 0; margin: 0 0 32px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 16px; }
li { display: flex; flex-direction: column; }
.foto { background: #fff; padding: 8px; border-radius: 24px; box-shadow: 0 6px 0 rgb(74 46 42 / .18); rotate: -1.5deg; transition: translate .2s, rotate .2s; }
li:nth-child(even) .foto { rotate: 1.5deg; }
@media (hover: hover) { li:hover .foto { translate: 0 -4px; rotate: 0deg; } }
.foto img { display: block; width: 100%; height: auto; border-radius: 16px; }
h3 { font-size: 20px; line-height: 1.15; margin: 14px 0 2px; }
p { margin: 0 0 12px; font-weight: 800; }
.aksi { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; }
.aksi .tombol { flex: 1; text-align: center; padding: 10px 12px; font-size: 14px; }
.lengkap { font-weight: 800; }
@media (min-width: 640px) { ul { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1024px) {
  ul { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 40px 24px; }
  h3 { font-size: 24px; }
}
</style>
