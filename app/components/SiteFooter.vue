<script setup lang="ts">
const kanal = [
  ['Shopee', LINK.shopee],
  ['Tokopedia', LINK.tokopedia],
  ['WhatsApp', wa('Halo Minott, aku mau order')],
  ['TikTok', LINK.tiktok],
  ['Instagram', LINK.instagram],
]
</script>

<template>
  <footer id="tentang" class="kaki">
    <div class="wadah isi">
      <img src="/img/alpaka.webp" alt="" width="420" height="478" loading="lazy">
      <div>
        <h2>Temui Notte di sini</h2>
        <p>Merchandise K-pop multifandom dari Jakarta, sejak 2017. Semua produk tersedia dengan harga grosir untuk reseller.</p>
        <p v-if="DEMO"><small>Ini usulan desain, bukan situs resmi. Nama, foto, dan maskot adalah milik Notte.</small></p>
        <ul>
          <li v-for="[nama, href] in kanal" :key="nama"><a class="tombol tombol-susu" :href="href" target="_blank" rel="noopener">{{ nama }}</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.kaki { background: var(--raspberry); color: var(--susu); padding-block: 56px 40px; }
.isi { display: grid; gap: 24px; }
img { width: 140px; height: auto; }
p { max-width: 46ch; margin: 0 0 24px; }
ul { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 12px; }
@media (min-width: 1024px) {
  .isi { grid-template-columns: 260px 1fr; align-items: center; gap: 48px; }
  img { width: 240px; }
}
</style>
