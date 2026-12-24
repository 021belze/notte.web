<script setup lang="ts">
import produk from '~~/data/produk.json'

const pilihan = ref(produk[0]!.nama)
const jumlah = ref(1)
const pesan = computed(() => `Halo Minott, aku mau custom ${pilihan.value}, jumlah ${jumlah.value}. Foto/desainnya aku kirim di chat ini ya.`)
</script>

<template>
  <section id="custom" class="custom">
    <div class="wadah">
      <h2>Custom dalam 3 langkah</h2>
      <ol>
        <li>
          <h3>Pilih produk</h3>
          <div class="chip-baris" role="group" aria-label="Produk">
            <button v-for="p in produk" :key="p.slug" type="button" :aria-pressed="pilihan === p.nama" @click="pilihan = p.nama">{{ p.nama }}</button>
          </div>
        </li>
        <li>
          <h3>Tentukan jumlah</h3>
          <p>Satu pun bisa. Harga grosir tersedia untuk semua produk.</p>
          <div class="hitung">
            <button type="button" aria-label="Kurangi jumlah" @click="jumlah = Math.max(1, jumlah - 1)">−</button>
            <output aria-live="polite">{{ jumlah }}</output>
            <button type="button" aria-label="Tambah jumlah" @click="jumlah++">+</button>
          </div>
        </li>
        <li class="kirim">
          <h3>Kirim di WhatsApp</h3>
          <p class="ringkas">{{ jumlah }} × {{ pilihan }}</p>
          <p>Lampirkan foto atau desainmu di chat, lalu admin konfirmasi harganya.</p>
          <a class="tombol tombol-raspberry" :href="wa(pesan)" target="_blank" rel="noopener">Lanjut ke WhatsApp</a>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.custom { background: var(--peach); padding-block: 56px 72px; }
ol { list-style: none; padding: 0; margin: 0; display: grid; gap: 20px; counter-reset: langkah; }
li { background: var(--susu); border-radius: 28px; padding: 24px; counter-increment: langkah; }
li::before { content: counter(langkah); font: 72px/1 'Lilita One', sans-serif; color: var(--raspberry); }
h3 { font-size: 26px; margin: 4px 0 12px; }
p { margin: 0 0 16px; }
button { font: 800 14px Nunito, sans-serif; color: var(--cokelat); background: transparent; border: 2px solid var(--cokelat); border-radius: 99px; padding: 8px 14px; cursor: pointer; }
button[aria-pressed='true'] { background: var(--cokelat); color: var(--susu); }
.chip-baris { display: flex; flex-wrap: wrap; gap: 8px; }
.hitung { display: flex; align-items: center; gap: 20px; }
.hitung button { width: 48px; height: 48px; font-size: 24px; padding: 0; }
output { font: 40px 'Lilita One', sans-serif; min-width: 2ch; text-align: center; }
.kirim { background: #fff; border: 3px solid var(--raspberry); }
.ringkas { font: 28px/1.15 'Lilita One', sans-serif; }
@media (min-width: 1024px) { ol { grid-template-columns: 1.3fr 1fr 1.1fr; gap: 24px; } }
</style>
