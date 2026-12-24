export const LINK = {
  shopee: 'https://shopee.co.id/notte.id',
  tokopedia: 'https://www.tokopedia.com/notteid',
  tiktok: 'https://www.tiktok.com/@notte.id',
  instagram: 'https://instagram.com/notte.id',
  katalog: 'https://drive.google.com/file/d/1I7wAi2UMB63zpuUNNaoG3DV0MsnSpQDq/view',
  poGbk: 'https://bit.ly/POBTSMerchNotte',
}

export const wa = (pesan: string) =>
  `https://wa.me/6281957161718?text=${encodeURIComponent(pesan)}`

export const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID')
