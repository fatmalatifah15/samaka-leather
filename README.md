# SAMAKA — Marketplace Kerajinan Kulit Asli Nusantara

Website e-commerce kerajinan kulit full-grain buatan tangan pengrajin Nusantara dengan:

- **Halaman Utama bergaya Marketplace**: pencarian langsung, filter kategori, rentang harga, warna kulit, promo, sortir, rating/terjual, dan mitra bengkel pengrajin.
- **Halaman Detail Produk ala Ottil**: layout split-screen sticky asimetris (`11fr / 9fr`), varian ukuran model *underline-tab*, pemilih warna kulit, quantity stepper + tombol beli dinamis, 3 accordion native `<details>`, pengalih siluet geometris (*Karya ikonik lainnya*), serta toast & slide-over bag drawer dengan fitur *Undo* dan progres bonus.

## Struktur File

- `index.html` — Markup aplikasi (Marketplace + Product Detail Page + Bag & Wishlist Drawer + Checkout Modal)
- `styles.css` — Sistem desain parchment, espresso, saddle cognac & responsif
- `data.js` — Data 12 produk kulit, 5 bengkel pengrajin, varian, dan siluet SVG
- `app.js` — Interaktivitas pencarian, filter, routing `#produk/<id>`, keranjang belanja (`localStorage`), dan checkout
- `assets/` — Foto studio produk kerajinan kulit & meja pengrajin

## Menjalankan Secara Lokal

Cukup buka `index.html` di browser modern, atau jalankan server statis apa saja di folder root proyek ini.
