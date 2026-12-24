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
  <header class="hero">
    <nav class="nav wadah" aria-label="Utama">
      <a class="logo" href="/">Notte<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3c8 0 14 6 14 14" /></svg></a>
      <button class="menu-tombol" type="button" :aria-expanded="buka" aria-controls="menu" @click="buka = !buka">
        {{ buka ? 'Tutup' : 'Menu' }}
      </button>
      <div id="menu" class="menu" :class="{ buka }">
        <a v-for="[href, label] in menu" :key="href" :href="href" @click="buka = false">{{ label }}</a>
        <a class="tombol tombol-susu menu-wa" :href="wa('Halo Minott, aku mau tanya produk Notte')" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </nav>

    <div class="wadah isi">
      <div class="teks">
        <h1>Merch bias kamu, bikin sendiri</h1>
        <p>Custom tanpa minimum order. Dibuat dan dikirim dari Jakarta sejak 2017.</p>
        <div class="aksi">
          <a class="tombol tombol-susu" href="#katalog">Lihat katalog</a>
          <a class="tombol tombol-garis" href="#custom">Custom order</a>
        </div>
      </div>

      <div class="kolase">
        <img class="s tas" src="/img/s-tas.webp" alt="Tas belanja lipat motif karakter">
        <img class="s sandal" src="/img/s-sandal.webp" alt="Sandal motif bebek">
        <img class="s serigala" src="/img/s-serigala.webp" alt="Pouch karakter serigala biru">
        <img class="s kucing" src="/img/s-kucing.webp" alt="Pouch karakter kucing pink">
        <img class="s anjing" src="/img/s-anjing.webp" alt="Pouch karakter anjing">
        <img class="s masker" src="/img/s-masker.webp" alt="Penutup mata motif custom">
        <img class="s alpaka" src="/img/alpaka.webp" alt="Alpaka, maskot Notte">
        <svg class="cap" viewBox="0 0 120 120" role="img" aria-label="Tanpa minimum order">
          <circle cx="60" cy="60" r="59" />
          <path id="lingkar" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" />
          <text><textPath href="#lingkar" textLength="262">tanpa minimum order, bebas custom,</textPath></text>
          <text class="satu" x="60" y="74">1</text>
          <text class="pcs" x="60" y="86">pcs bisa</text>
        </svg>
        <span class="tulis">boleh pakai foto bias</span>
      </div>
    </div>
  </header>
  <div class="renda renda-raspberry" aria-hidden="true" />
</template>

<style scoped>
.hero { background: var(--raspberry); color: var(--susu); overflow: hidden; }
.nav { display: flex; align-items: center; justify-content: space-between; padding-block: 16px; position: relative; }
.logo { font-family: 'DM Serif Display', serif; font-size: 36px; line-height: 1; text-decoration: none; display: flex; }
.logo svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 4; }
.menu-tombol { background: var(--susu); color: var(--cokelat); border: 0; border-radius: 99px; padding: 10px 20px; font: 800 14px Nunito, sans-serif; }
.menu { display: none; position: absolute; top: 100%; left: 16px; right: 16px; z-index: 5; flex-direction: column; gap: 4px; padding: 16px; background: var(--cokelat); border-radius: 20px; }
.menu.buka { display: flex; }
.menu a { text-decoration: none; font-weight: 800; padding: 10px 8px; }
.menu-wa { text-align: center; margin-top: 8px; }

.isi { padding-block: 16px 40px; display: grid; gap: 24px; }
h1 { font-size: clamp(56px, 17vw, 96px); line-height: .92; margin: 0 0 16px; text-wrap: balance; }
.teks p { font-size: 18px; max-width: 34ch; margin: 0 0 24px; }
.aksi { display: flex; flex-wrap: wrap; gap: 12px; }

.kolase { position: relative; aspect-ratio: 1 / 1; width: 100%; max-width: 640px; margin-inline: auto; }
.s { position: absolute; height: auto; filter: drop-shadow(0 8px 0 rgb(74 46 42 / .22)); rotate: var(--r); animation: tempel .5s cubic-bezier(.3, 1.4, .5, 1) backwards; animation-delay: var(--d); transition: translate .2s; }
.s:hover { translate: 0 -6px; }
.tas { width: 56%; left: 22%; top: 8%; --r: 5deg; --d: .1s; }
.sandal { width: 44%; right: -1%; bottom: 1%; --r: 9deg; --d: .2s; }
.serigala { width: 29%; left: 0; top: 4%; --r: -12deg; --d: .3s; }
.kucing { width: 28%; right: 0; top: 0; --r: 11deg; --d: .4s; }
.anjing { width: 30%; left: 34%; bottom: 0; --r: -5deg; --d: .5s; }
.masker { width: 46%; left: -2%; top: 40%; --r: -10deg; --d: .6s; }
.alpaka { width: 27%; left: 3%; bottom: 0; --r: -4deg; --d: .7s; }
.cap { position: absolute; width: 27%; right: 1%; top: 34%; rotate: 12deg; }
.cap circle { fill: var(--lilac); }
.cap path { fill: none; }
.cap text { fill: var(--cokelat); font: 800 10.5px Nunito, sans-serif; }
.cap .satu { font: 40px 'Lilita One', sans-serif; text-anchor: middle; }
.cap .pcs { font-size: 11px; text-anchor: middle; }
.tulis { position: absolute; left: 30%; top: -2%; font: 600 22px Caveat, cursive; rotate: -4deg; white-space: nowrap; }
@keyframes tempel { from { opacity: 0; scale: 1.35; } }

@media (min-width: 640px) {
  h1 { font-size: 104px; }
}
@media (min-width: 1024px) {
  .menu-tombol { display: none; }
  .menu { display: flex; position: static; flex-direction: row; align-items: center; gap: 32px; padding: 0; background: none; }
  .menu-wa { margin: 0; }
  .isi { grid-template-columns: 1fr 1.1fr; align-items: center; padding-block: 24px 48px; min-height: min(680px, calc(100vh - 140px)); }
  h1 { font-size: clamp(80px, 8.4vw, 112px); }
  .teks p { font-size: 20px; }
  .tulis { font-size: 28px; }
  .kolase { max-width: min(640px, max(440px, calc(100vh - 170px))); }
}
</style>
