/* ==========================================================================
   SAMAKA — Curated Handcrafted Leather Goods Catalog Data
   ========================================================================== */

window.SAMAKA_DATA = {
  brandName: "SAMAKA",

  categories: [
    {
      id: "travel",
      label: "Weekender & Travel",
      image: "./assets/hero-weekender.jpg",
    },
    {
      id: "tote",
      label: "Tote & Shoulder",
      image: "./assets/prod-weave-shoulder.jpg",
    },
    {
      id: "boots",
      label: "Boots & Sepatu",
      image: "./assets/prod-moc-boots.jpg",
    },
    {
      id: "small",
      label: "Dompet & Kecil",
      image: "./assets/prod-wallet.jpg",
    },
    {
      id: "belt",
      label: "Ikat Pinggang",
      image: "./assets/prod-belt.jpg",
    },
  ],

  workshops: [
    { name: "Bengkel Garut", city: "Garut, Jawa Barat", specialty: "Tas Travel & Saddle" },
    { name: "Studio Jogja", city: "Yogyakarta", specialty: "Anyaman & Tote" },
    { name: "Workshop Bandung", city: "Bandung", specialty: "Goodyear Boots" },
    { name: "Pengrajin Magetan", city: "Magetan, Jawa Timur", specialty: "Sabuk & Kulit Tebal" },
    { name: "Atelier Solo", city: "Surakarta", specialty: "Dompet & Small Goods" },
  ],

  // 6 Geometric Flat Silhouettes echoing Ottil's iconic "The other letters" switcher
  signatureGlyphs: [
    {
      productId: "erg-weekender",
      label: "Weekender",
      svg: `<svg class="pdp-glyph-svg" viewBox="0 0 64 56" fill="currentColor" aria-hidden="true">
        <path d="M22 18V12a10 10 0 0 1 20 0v6h-5v-6a5 5 0 0 0-10 0v6h-5Z"/>
        <rect x="6" y="18" width="52" height="32" rx="7"/>
        <rect x="17" y="18" width="4" height="32" fill="#f8f5ef" opacity="0.45"/>
        <rect x="43" y="18" width="4" height="32" fill="#f8f5ef" opacity="0.45"/>
      </svg>`,
    },
    {
      productId: "weave-shoulder",
      label: "Shoulder",
      svg: `<svg class="pdp-glyph-svg" viewBox="0 0 58 56" fill="currentColor" aria-hidden="true">
        <path d="M14 24V16a15 15 0 0 1 30 0v8h-5v-8a10 10 0 0 0-20 0v8h-5Z"/>
        <path d="M8 24h42c0 16-9 26-21 26S8 40 8 24Z"/>
      </svg>`,
    },
    {
      productId: "fold-tote",
      label: "Tote",
      svg: `<svg class="pdp-glyph-svg" viewBox="0 0 58 56" fill="currentColor" aria-hidden="true">
        <path d="M19 20V11a10 10 0 0 1 20 0v9h-5v-9a5 5 0 0 0-10 0v9h-5Z"/>
        <path d="M8 20h42l-4 30H12L8 20Z"/>
      </svg>`,
    },
    {
      productId: "arc-clutch",
      label: "Clutch",
      svg: `<svg class="pdp-glyph-svg" viewBox="0 0 62 56" fill="currentColor" aria-hidden="true">
        <path d="M7 22h48c0 17-10.5 28-24 28S7 39 7 22Z"/>
        <circle cx="31" cy="24" r="5" fill="#f8f5ef" opacity="0.6"/>
      </svg>`,
    },
    {
      productId: "moc-toe-boots",
      label: "Boots",
      svg: `<svg class="pdp-glyph-svg" viewBox="0 0 58 56" fill="currentColor" aria-hidden="true">
        <path d="M14 8h16v22l16 6c4 1.5 6 4.5 6 9v5H10V8h4Z"/>
        <rect x="10" y="45" width="42" height="5" rx="2" fill="#f8f5ef" opacity="0.45"/>
      </svg>`,
    },
    {
      productId: "saddle-belt",
      label: "Sabuk",
      svg: `<svg class="pdp-glyph-svg" viewBox="0 0 58 56" fill="currentColor" aria-hidden="true">
        <circle cx="29" cy="30" r="20"/>
        <circle cx="29" cy="30" r="9.5" fill="#f8f5ef"/>
        <rect x="25" y="6" width="8" height="10" rx="2"/>
      </svg>`,
    },
  ],

  products: [
    {
      id: "erg-weekender",
      name: "Erg Weekender",
      subtitle: "Tas perjalanan kulit nabati 45 L",
      category: "travel",
      categoryLabel: "Tas & Travel",
      workshop: "Bengkel Garut",
      city: "Garut",
      maker: "Kang Hasan",
      benchTime: "31 jam 40 mnt",
      editionLabel: "No. 0412 dari 60",
      badge: "Edisi 60 pcs",
      rating: 4.9,
      sold: 148,
      shortSpec: "Kulit nabati full-grain • 45 L • 31 jam kerja",
      image: "./assets/hero-weekender.jpg",
      description:
        "Tas perjalanan akhir pekan yang dipotong dari selembar kulit sapi samak nabati pilihan. Jahitan saddle-stitch berlilin menahan beban berat bertahun-tahun tanpa kehilangan siluet kokohnya.",
      variants: [
        { label: "Reguler 45 L", price: 3850000 },
        { label: "Kabin 32 L", price: 3250000 },
      ],
      colors: [
        { name: "Cognac", hex: "#9d5025", filter: "none" },
        { name: "Tobacco", hex: "#5c341d", filter: "brightness(0.84) contrast(1.08) saturate(0.95)" },
        { name: "Espresso", hex: "#332018", filter: "brightness(0.68) contrast(1.15) saturate(0.75)" },
        { name: "Noir", hex: "#1c1b1a", filter: "grayscale(0.95) brightness(0.62) contrast(1.18)" },
      ],
      care: "Lap debu dengan kain katun kering setelah perjalanan jauh. Oleskan tipis balsam lilin lebah alami setiap enam bulan sekali, lalu diamkan semalaman di ruang sejuk agar pori-pori kulit tetap lembap dan berkilau patina.",
      materialSummary:
        "100% kulit sapi full-grain samak nabati (vegetable-tanned) tanpa lapisan plastik sintetis. Bagian dalam dilapisi kanvas katun 16 oz dengan saku ritsleting kuningan.",
      specs: {
        leather: "Full-Grain Vegetable-Tanned Cowhide",
        thickness: "2,2 – 2,4 mm",
        stitching: "Hand Saddle-Stitch Linen 0,8 mm",
        hardware: "Kuningan Solid (Solid Cast Brass)",
      },
    },
    {
      id: "weave-shoulder",
      name: "Weave Shoulder",
      subtitle: "Tas bahu anyaman tangan siluet bulan sabit",
      category: "tote",
      categoryLabel: "Tote & Clutch",
      workshop: "Studio Jogja",
      city: "Yogyakarta",
      maker: "Ibu Ratna",
      benchTime: "24 jam 15 mnt",
      editionLabel: "No. 018 dari 60",
      badge: "Best Seller",
      rating: 5.0,
      sold: 214,
      shortSpec: "Anyaman kulit tangan • Ring kuningan solid",
      image: "./assets/prod-weave-shoulder.jpg",
      description:
        "Siluet bulan sabit yang tersusun dari puluhan bilah kulit nabati yang dianyam satu per satu dengan tangan. Lentur mengikuti bahu, namun tetap berdiri tegak ketika diletakkan di meja.",
      variants: [
        { label: "Medium 30 cm", price: 2650000 },
        { label: "Petite 23 cm", price: 2150000 },
      ],
      colors: [
        { name: "Cognac", hex: "#9d5025", filter: "none" },
        { name: "Saddle Tan", hex: "#c17d42", filter: "brightness(1.08) saturate(1.06)" },
        { name: "Espresso", hex: "#332018", filter: "brightness(0.7) contrast(1.14) saturate(0.8)" },
      ],
      care: "Isi bagian dalam dengan kertas bebas asam saat disimpan di dalam kantong belacu agar lekuk anyaman tetap terjaga. Hindari menaruh benda tajam langsung menekan sela anyaman.",
      materialSummary:
        "Bilah kulit sapi samak nabati yang dipotong presisi 14 mm, dihaluskan tepinya (burnished) satu per satu sebelum dianyam manual tanpa lem sintetis berlebih.",
      specs: {
        leather: "Vegetable-Tanned Full-Grain Strips",
        thickness: "1,8 mm tiap bilah anyaman",
        stitching: "Whipstitch Tepi & Saddle-Stitch Tali",
        hardware: "Cincin O Kuningan Solid Brushed",
      },
    },
    {
      id: "fold-tote",
      name: "Fold Tote",
      subtitle: "Tas tote arsitektural harian muat laptop 15 inci",
      category: "tote",
      categoryLabel: "Tote & Clutch",
      workshop: "Studio Jogja",
      city: "Yogyakarta",
      maker: "Mas Dimas",
      benchTime: "16 jam 30 mnt",
      editionLabel: "No. 031 dari 60",
      badge: "Favorit Harian",
      rating: 4.9,
      sold: 176,
      shortSpec: "Muat laptop 15\" • Lipatan origami samping",
      image: "./assets/prod-fold-tote.jpg",
      description:
        "Tas kerja harian dengan lipatan samping yang dapat dibuka lebar atau dilipat ramping lewat pengait magnet tersembunyi. Ringan di pundak, kokoh di dasar.",
      variants: [
        { label: "Standar 15\"", price: 2290000 },
        { label: "Compact 13\"", price: 1890000 },
      ],
      colors: [
        { name: "Cognac", hex: "#9d5025", filter: "none" },
        { name: "Tobacco", hex: "#5c341d", filter: "brightness(0.84) contrast(1.08)" },
        { name: "Noir", hex: "#1c1b1a", filter: "grayscale(0.95) brightness(0.64) contrast(1.16)" },
      ],
      care: "Jika terkena gerimis, segera tepuk perlahan dengan kain lembut lalu angin-anginkan pada suhu ruang. Jangan gunakan pengering rambut atau sinar matahari terik langsung.",
      materialSummary:
        "Kulit pull-up nabati yang lembut namun berstruktur. Dilengkapi saku laptop berlapis felt wol merino dan gantungan kunci kulit di bagian dalam.",
      specs: {
        leather: "Full-Grain Pull-Up Vegetable-Tanned",
        thickness: "2,0 mm",
        stitching: "Waxed Linen Hand Stitch di Handle",
        hardware: "Magnet Neodymium Terbungkus Kulit",
      },
    },
    {
      id: "arc-clutch",
      name: "Arc Clutch",
      subtitle: "Clutch setengah lingkaran dengan jahitan whipstitch",
      category: "tote",
      categoryLabel: "Tote & Clutch",
      workshop: "Atelier Solo",
      city: "Surakarta",
      maker: "Mbak Sekar",
      benchTime: "11 jam 20 mnt",
      editionLabel: "No. 014 dari 60",
      badge: "Sale -15%",
      originalPrice: 1650000,
      rating: 4.9,
      sold: 93,
      shortSpec: "Jahitan whipstitch krem • Pengait kuningan",
      image: "./assets/prod-arc-clutch.jpg",
      description:
        "Clutch setengah lingkaran yang memadukan kelengkungan halus kulit nabati dengan aksen jahitan whipstitch benang krem dan kancing cakram kuningan pahat tangan.",
      variants: [
        { label: "Clutch Reguler", price: 1390000 },
        { label: "Dengan Tali Rantai", price: 1590000 },
      ],
      colors: [
        { name: "Cognac", hex: "#9d5025", filter: "none" },
        { name: "Tobacco", hex: "#5c341d", filter: "brightness(0.84) contrast(1.08)" },
        { name: "Espresso", hex: "#332018", filter: "brightness(0.68) contrast(1.15)" },
      ],
      care: "Simpan di dalam kantong katun terpisah agar kancing cakram kuningan tidak tergores kunci atau perhiasan lain. Poles kuningan dengan kain microfiber kering bila diinginkan.",
      materialSummary:
        "Kulit nabati padat 2,0 mm dengan tepian dilukis lilin lebah (beeswax burnished) dan benang linen krem alami dari Belgia.",
      specs: {
        leather: "Bridle Vegetable-Tanned Cowhide",
        thickness: "2,0 mm",
        stitching: "Hand Whipstitch Linen Alami 1,0 mm",
        hardware: "Cakram Kuningan Brushed Custom",
      },
    },
    {
      id: "moc-toe-boots",
      name: "Heritage Moc-Toe",
      subtitle: "Sepatu boots kulit Goodyear welt sol traksi krem",
      category: "boots",
      categoryLabel: "Sepatu & Boots",
      workshop: "Workshop Bandung",
      city: "Bandung",
      maker: "Kang Asep",
      benchTime: "28 jam 00 mnt",
      editionLabel: "No. 047 dari 60",
      badge: "Best Seller",
      rating: 5.0,
      sold: 312,
      shortSpec: "Goodyear welt 360° • Bisa resole seumur hidup",
      image: "./assets/prod-moc-boots.jpg",
      description:
        "Sepatu boots kerja klasik yang dibentuk di atas last kayu anatomis dan dijahit Goodyear welt 360°. Semakin sering dipakai berjalan, alas kulit di dalamnya semakin mengikuti bentuk telapak kaki Anda.",
      variants: [
        { label: "EU 41", price: 2450000 },
        { label: "EU 42", price: 2450000 },
        { label: "EU 43", price: 2450000 },
        { label: "EU 44", price: 2450000 },
      ],
      colors: [
        { name: "Cognac", hex: "#9d5025", filter: "none" },
        { name: "Tobacco", hex: "#5c341d", filter: "brightness(0.82) contrast(1.1)" },
        { name: "Espresso", hex: "#332018", filter: "brightness(0.66) contrast(1.16)" },
        { name: "Noir", hex: "#1c1b1a", filter: "grayscale(0.95) brightness(0.62) contrast(1.2)" },
      ],
      care: "Sikat debu menggunakan sikat bulu kuda setelah pemakaian. Gunakan shoe tree kayu cedar agar lipatan punggung sepatu tetap rapi. Sol luar dapat diganti ulang (resole) di bengkel kami kapan pun aus.",
      materialSummary:
        "Upper kulit pull-up minyak penuh 2,2 mm, midsole kulit nabati 4 mm, bantalan gabus alami (natural cork footbed), serta outsole traction krem empuk.",
      specs: {
        leather: "Oil-Tanned Full-Grain Pull-Up",
        thickness: "2,2 mm Upper + 4 mm Insole",
        stitching: "Goodyear Welt 360° + Hand Moc Stitch",
        hardware: "Eyelet Kuningan Anti-Karat + Tali Kulit",
      },
    },
    {
      id: "erg-cabin",
      name: "Erg Cabin 32",
      subtitle: "Tas kabin pesawat kulit tobacco tahan gores",
      category: "travel",
      categoryLabel: "Tas & Travel",
      workshop: "Bengkel Garut",
      city: "Garut",
      maker: "Kang Hasan",
      benchTime: "26 jam 10 mnt",
      editionLabel: "No. 029 dari 60",
      badge: "Ukuran Kabin",
      rating: 4.9,
      sold: 119,
      shortSpec: "32 L pas kompartemen kabin • Tali bahu kulit",
      image: "./assets/prod-cabin.jpg",
      description:
        "Adik dari Erg Weekender yang dirancang pas masuk kompartemen kabin pesawat mana pun. Berbalut warna tobacco pekat yang cepat memunculkan gradasi patina hangat di pegangan tangan.",
      variants: [
        { label: "Kabin 32 L", price: 3250000 },
        { label: "Kabin + Tag Nama", price: 3420000 },
      ],
      colors: [
        { name: "Tobacco", hex: "#5c341d", filter: "none" },
        { name: "Cognac", hex: "#9d5025", filter: "brightness(1.12) saturate(1.18)" },
        { name: "Noir", hex: "#1c1b1a", filter: "grayscale(0.95) brightness(0.68) contrast(1.15)" },
      ],
      care: "Goresan kuku ringan pada kulit tobacco dapat disamarkan cukup dengan menggosoknya perlahan memakai ujung jari hangat. Rawat dengan kondisioner kulit nabati tiap 6 bulan.",
      materialSummary:
        "Kulit sapi full-grain samak nabati dengan finishing lilin alami (waxed finish) untuk ketahanan percikan air ringan, lengkap dengan kaki pelindung kuningan di alas tas.",
      specs: {
        leather: "Waxed Full-Grain Vegetable-Tanned",
        thickness: "2,3 mm",
        stitching: "Hand Saddle-Stitch Linen 0,8 mm",
        hardware: "Gesper & Kaki Tas Kuningan Solid",
      },
    },
    {
      id: "saddle-belt",
      name: "Saddle Belt 38",
      subtitle: "Ikat pinggang kulit utuh 4 mm tanpa sambungan",
      category: "belt",
      categoryLabel: "Ikat Pinggang",
      workshop: "Pengrajin Magetan",
      city: "Magetan",
      maker: "Pak Darmo",
      benchTime: "4 jam 45 mnt",
      editionLabel: "No. 052 dari 60",
      badge: "Sale -12%",
      originalPrice: 780000,
      rating: 4.9,
      sold: 287,
      shortSpec: "Single-layer 4 mm • Gesper kuningan solid",
      image: "./assets/prod-belt.jpg",
      description:
        "Dipotong lurus dari bagian punggung kulit sapi (bend leather) setebal 4 mm tanpa lem atau lapisan kertas pengisi. Mustahil mengelupas—hanya semakin lentur dan mengilap mengikuti lingkar pinggang Anda.",
      variants: [
        { label: "S / M (28–32)", price: 685000 },
        { label: "L (33–36)", price: 685000 },
        { label: "XL (37–40)", price: 715000 },
      ],
      colors: [
        { name: "Saddle Tan", hex: "#c17d42", filter: "none" },
        { name: "Cognac", hex: "#9d5025", filter: "brightness(0.88) saturate(1.1)" },
        { name: "Espresso", hex: "#332018", filter: "brightness(0.62) contrast(1.15)" },
        { name: "Noir", hex: "#1c1b1a", filter: "grayscale(0.95) brightness(0.55) contrast(1.2)" },
      ],
      care: "Gantung vertikal atau gulung longgar setelah dipakai. Tepian kulit sudah dibakar lilin (burnished) sehingga tidak akan berserabut meski dipakai setiap hari.",
      materialSummary:
        "Selembar tunggal kulit bend samak nabati 4,0 mm, dijahit tangan di pangkal gesper dengan dua paku keling tembaga murni.",
      specs: {
        leather: "Single-Layer Vegetable-Tanned Bend",
        thickness: "4,0 mm (Lebar 38 mm)",
        stitching: "Hand Saddle-Stitch + Copper Rivets",
        hardware: "Gesper Solid Sand-Cast Brass",
      },
    },
    {
      id: "bifold-wallet",
      name: "Bifold & Card Set",
      subtitle: "Dompet lipat tipis & tempat kartu jahit tangan",
      category: "small",
      categoryLabel: "Dompet & Kecil",
      workshop: "Atelier Solo",
      city: "Surakarta",
      maker: "Pak Wawan",
      benchTime: "6 jam 30 mnt",
      editionLabel: "No. 039 dari 60",
      badge: "Terlaris",
      rating: 5.0,
      sold: 418,
      shortSpec: "6 slot kartu + uang kertas • Profil tipis saku",
      image: "./assets/prod-wallet.jpg",
      description:
        "Dompet lipat dua yang ditipiskan (skived) secara presisi pada setiap sambungan tepinya agar tetap rata di saku celana. Dibuat dengan jahitan pelana tangan yang tidak akan terurai walau satu simpul terpotong.",
      variants: [
        { label: "Bifold Saja", price: 545000 },
        { label: "Set Bifold + Cardholder", price: 790000 },
      ],
      colors: [
        { name: "Cognac", hex: "#9d5025", filter: "none" },
        { name: "Tobacco", hex: "#5c341d", filter: "brightness(0.82) contrast(1.08)" },
        { name: "Saddle Tan", hex: "#c17d42", filter: "brightness(1.1) saturate(1.05)" },
        { name: "Noir", hex: "#1c1b1a", filter: "grayscale(0.95) brightness(0.62) contrast(1.16)" },
      ],
      care: "Isi maksimal dua kartu per slot agar kulit tetap membentuk kontur rapat. Dalam dua minggu pertama, kulit akan menyesuaikan ketebalan kartu secara alami.",
      materialSummary:
        "Kulit sapi samak nabati full-grain 1,4 mm dengan tepian dipoles tokonole dan lilin lebah hingga mengilap seperti kaca.",
      specs: {
        leather: "Full-Grain Vegetable-Tanned Calf",
        thickness: "1,4 mm (Skived Edges 0,8 mm)",
        stitching: "Hand Saddle-Stitch 3,38 mm Pitch",
        hardware: "Tanpa Logam (Pure Leather Fold)",
      },
    },
    {
      id: "satchel-messenger",
      name: "Satchel Messenger",
      subtitle: "Tas kerja selempang kulit espresso muat laptop 16 inci",
      category: "travel",
      categoryLabel: "Tas & Travel",
      workshop: "Bengkel Garut",
      city: "Garut",
      maker: "Kang Ridwan",
      benchTime: "22 jam 50 mnt",
      editionLabel: "No. 021 dari 60",
      badge: "Sale -10%",
      originalPrice: 3100000,
      rating: 4.8,
      sold: 84,
      shortSpec: "Espresso bridle • Klip cepat tersembunyi",
      image: "./assets/prod-messenger.jpg",
      description:
        "Tas kerja selempang bergaya arsip pos klasik dengan gesper kuningan di bagian depan—menyembunyikan pengait bukaan cepat di bawahnya sehingga praktis untuk komuter harian.",
      variants: [
        { label: "Laptop 16\"", price: 2790000 },
        { label: "Laptop 14\"", price: 2490000 },
      ],
      colors: [
        { name: "Espresso", hex: "#332018", filter: "none" },
        { name: "Tobacco", hex: "#5c341d", filter: "brightness(1.16) saturate(1.1)" },
        { name: "Cognac", hex: "#9d5025", filter: "brightness(1.26) saturate(1.25)" },
      ],
      care: "Bersihkan secara berkala dengan kain lembap peras tuntas. Tali bahu dilengkapi bantalan kulit geser yang bisa dilepas bila ingin dijinjing sebagai briefcase.",
      materialSummary:
        "Kulit bridle espresso 2,3 mm dengan sekat laptop empuk dan dua saku depan untuk adaptor serta buku catatan A5.",
      specs: {
        leather: "Bridle Full-Grain Cowhide",
        thickness: "2,3 mm",
        stitching: "Hand Saddle-Stitch + Rivet Penguat",
        hardware: "Quick-Release Tuck Lock Kuningan",
      },
    },
    {
      id: "slim-cardholder",
      name: "Minimal Cardholder",
      subtitle: "Tempat kartu 4 slot saku depan jahit tangan",
      category: "small",
      categoryLabel: "Dompet & Kecil",
      workshop: "Atelier Solo",
      city: "Surakarta",
      maker: "Pak Wawan",
      benchTime: "2 jam 40 mnt",
      editionLabel: "No. 058 dari 60",
      badge: "Baru",
      rating: 4.9,
      sold: 263,
      shortSpec: "4 slot kartu + 1 slot tengah uang lipat",
      image: "./assets/prod-wallet.jpg",
      description:
        "Solusi ringkas bagi pengguna cashless. Empat slot kartu dengan potongan jempol melengkung ditambah satu kantong tengah untuk uang kertas terlipat atau struk penting.",
      variants: [
        { label: "4 Slot Standar", price: 325000 },
        { label: "6 Slot Ekstra", price: 385000 },
      ],
      colors: [
        { name: "Saddle Tan", hex: "#c17d42", filter: "brightness(1.1) saturate(1.06)" },
        { name: "Cognac", hex: "#9d5025", filter: "none" },
        { name: "Espresso", hex: "#332018", filter: "brightness(0.68) contrast(1.12)" },
      ],
      care: "Cukup pakai setiap hari—minyak alami dari telapak tangan adalah perawatan terbaik untuk mempercepat pembentukan patina cokelat karamel.",
      materialSummary:
        "Kulit nabati full-grain 1,3 mm tanpa kain pelapis sintetis sehingga awet puluhan tahun.",
      specs: {
        leather: "Full-Grain Vegetable-Tanned",
        thickness: "1,3 mm",
        stitching: "Hand Saddle-Stitch Linen 0,6 mm",
        hardware: "Tanpa Logam",
      },
    },
    {
      id: "field-chelsea",
      name: "Field Work Boots",
      subtitle: "Boots kulit tobacco tahan cuaca sol lug",
      category: "boots",
      categoryLabel: "Sepatu & Boots",
      workshop: "Workshop Bandung",
      city: "Bandung",
      maker: "Kang Asep",
      benchTime: "26 jam 20 mnt",
      editionLabel: "No. 016 dari 60",
      badge: "Stok Terbatas",
      rating: 4.8,
      sold: 109,
      shortSpec: "Storm welt tahan air • Kulit tobacco tebal",
      image: "./assets/prod-moc-boots.jpg",
      description:
        "Dirancang untuk perjalanan luar kota dan musim hujan. Konstruksi storm welt menutup celah air di sekeliling sol sambil menjaga kenyamanan dipakai berjalan seharian.",
      variants: [
        { label: "EU 41", price: 2590000 },
        { label: "EU 42", price: 2590000 },
        { label: "EU 43", price: 2590000 },
      ],
      colors: [
        { name: "Tobacco", hex: "#5c341d", filter: "brightness(0.84) contrast(1.08)" },
        { name: "Cognac", hex: "#9d5025", filter: "none" },
        { name: "Noir", hex: "#1c1b1a", filter: "grayscale(0.95) brightness(0.6) contrast(1.2)" },
      ],
      care: "Keringkan secara alami jauh dari panas langsung setelah terkena hujan, lalu oleskan mink oil tipis untuk mengembalikan lapisan penolak air.",
      materialSummary:
        "Kulit sapi full-grain berlilin minyak 2,3 mm, lining kulit anak sapi bernapas, konstruksi storm Goodyear welt.",
      specs: {
        leather: "Waxed Oil-Tanned Full-Grain",
        thickness: "2,3 mm",
        stitching: "Storm Goodyear Welt 360°",
        hardware: "Speed Hooks Kuningan Solid",
      },
    },
    {
      id: "dress-belt-30",
      name: "Dress Belt 30",
      subtitle: "Sabuk formal ramping 30 mm tepian burnished",
      category: "belt",
      categoryLabel: "Ikat Pinggang",
      workshop: "Pengrajin Magetan",
      city: "Magetan",
      maker: "Pak Darmo",
      benchTime: "3 jam 50 mnt",
      editionLabel: "No. 044 dari 60",
      badge: "Klasik",
      rating: 4.8,
      sold: 154,
      shortSpec: "Lebar ramping 30 mm • Pas untuk celana bahan",
      image: "./assets/prod-belt.jpg",
      description:
        "Proporsi ramping 30 mm dengan tepian dipapas melengkung (beveled) dan dipoles manual hingga mulus. Serasi untuk celana bahan, chino, maupun busana kerja formal.",
      variants: [
        { label: "S / M (28–32)", price: 595000 },
        { label: "L (33–36)", price: 595000 },
        { label: "XL (37–40)", price: 625000 },
      ],
      colors: [
        { name: "Espresso", hex: "#332018", filter: "brightness(0.64) contrast(1.14)" },
        { name: "Saddle Tan", hex: "#c17d42", filter: "none" },
        { name: "Noir", hex: "#1c1b1a", filter: "grayscale(0.95) brightness(0.56) contrast(1.2)" },
      ],
      care: "Simpan tergantung dari gesper agar lekukan kulit kembali lurus. Hindari melipat sabuk terlalu tajam.",
      materialSummary:
        "Kulit bridle full-grain 3,5 mm dengan gesper tipis kuningan solid dan loop penjaga jahit tangan.",
      specs: {
        leather: "Bridle Vegetable-Tanned Cowhide",
        thickness: "3,5 mm (Lebar 30 mm)",
        stitching: "Hand Saddle-Stitch Linen",
        hardware: "Slim Roller Brass Buckle",
      },
    },
  ],
};
