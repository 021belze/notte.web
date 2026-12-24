<template>
  <section id="po-event" class="po wadah">
    <h2>PO dan event</h2>
    <div class="dua">
      <article class="tiket">
        <h3>PO ambil di GBK, edisi BTS</h3>
        <p>Pesan dulu lewat form, barangnya diambil di GBK.</p>
        <a class="tombol tombol-raspberry" :href="LINK.poGbk" target="_blank" rel="noopener">Isi form PO</a>
        <img src="/img/s-kucing.webp" alt="" loading="lazy">
      </article>
      <article class="acara">
        <p class="tanggal">26–29 Desember 2026</p>
        <h3>Notte di Just Fun Day</h3>
        <p>Lapangan Panahan, GBK. Freebies dibagikan pukul 10.00 dan 15.00 WIB selama persediaan ada.</p>
        <ul>
          <li>Belanja minimal Rp100.000 dapat scrunchie</li>
          <li>Belanja minimal Rp200.000 dapat mini shopping bag</li>
          <li>Follow dan tag @notte.id dapat photo card atau pas foto</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.po { padding-block: 40px 64px; }
.dua { display: grid; gap: 20px; }
h3 { font-size: 28px; line-height: 1.1; margin: 0 0 8px; }
.tiket, .acara { border-radius: 28px; padding: 28px; position: relative; }
.tiket { background: var(--peach); padding-bottom: 130px; }
.tiket img { position: absolute; right: 12px; bottom: 4px; width: 130px; rotate: 9deg; }
.acara { border: 3px dashed var(--raspberry); }
.tanggal { font: 40px/1 'Lilita One', sans-serif; color: var(--raspberry); margin: 0 0 16px; }
ul { margin: 16px 0 0; padding-left: 20px; }
li { margin-bottom: 4px; }
li::marker { color: var(--raspberry); }
@media (min-width: 1024px) {
  .dua { grid-template-columns: 1fr 1.25fr; }
  .tiket { padding: 40px; }
  .tiket img { width: 180px; right: 24px; }
  .acara { padding: 40px; }
  .tanggal { font-size: 56px; }
}
</style>
