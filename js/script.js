/* ==========================================================
   EL CAPITAN MIND — script.js
   Satu file JavaScript untuk semua halaman.
   Setiap halaman punya <body data-page="..."> sebagai penanda,
   jadi kode hanya berjalan di halaman yang membutuhkannya.
   ========================================================== */

"use strict";

/* ----------------------------------------------------------
   1. DATA PRODUK
   Setiap produk punya ID unik, gambar, deskripsi, kategori, harga.
   ---------------------------------------------------------- */
const PRODUCTS = [
  {id:"ecm-k01",name:"DISCIPLINE 101",price:129000,oldPrice:199000,rating:4.9,sold:2310,type:"kelas",category:"Kelas Video",image:"https://img.youtube.com/vi/zITTQueMWXc/hqdefault.jpg",short:"Kelas dasar disiplin: berhenti menunggu motivasi.",description:"Kelas pembuka untuk memahami perbedaan motivasi dan disiplin, lalu mulai membangun rutinitas yang tetap jalan walaupun kamu sedang tidak semangat.",details:["Materi video yang bisa diputar ulang","Fokus: disiplin vs motivasi","Cocok untuk pemula","Dipadukan dengan The Discipline Journal"],lessons:[{title:"Disiplin vs Motivasi, Mana yang Lebih Penting?",videoId:"zITTQueMWXc"},{title:"Motivation Will FAIL You (bahasa Inggris)",videoId:"7feQE6PADrc"}]},
  {id:"ecm-k02",name:"DEEP FOCUS",price:99000,oldPrice:149000,rating:4.8,sold:1480,type:"kelas",category:"Kelas Video",image:"https://img.youtube.com/vi/eqiV9zcKzr0/hqdefault.jpg",short:"Latih fokus mendalam untuk tugas yang sulit.",description:"Belajar konsep deep work: cara bekerja tanpa gangguan agar tugas yang rumit selesai lebih cepat dan hasilnya lebih baik.",details:["Dua video tentang fokus dan deep work","Berbahasa Indonesia","Tips mengurangi distraksi","Cocok untuk pelajar dan pekerja"],lessons:[{title:"Kekuatan Fokus untuk Menyelesaikan Masalah yang Sulit",videoId:"eqiV9zcKzr0"},{title:"Fokus Mendalam untuk Hasil yang Luar Biasa",videoId:"NDiNE2Bhn1Y"}]},
  {id:"ecm-k03",name:"MEMBANGUN KEBIASAAN",price:89000,oldPrice:129000,rating:4.8,sold:3050,type:"kelas",category:"Kelas Video",image:"https://img.youtube.com/vi/l82SI6lhZaE/hqdefault.jpg",short:"Ubah kebiasaan kecil jadi hasil besar lewat Atomic Habits.",description:"Pelajari cara membentuk kebiasaan baik dengan langkah kecil yang konsisten, berdasarkan ide dari buku Atomic Habits karya James Clear.",details:["Dua video ringkasan Atomic Habits","Berbahasa Indonesia","Mulai dari kebiasaan 2 menit","Pas dipakai bersama Pocket Notes"],lessons:[{title:"Atomic Habits: Kebiasaan Kecil yang Membuat Sukses",videoId:"l82SI6lhZaE"},{title:"Atomic Habits: Summary 5 Menit",videoId:"YR4EqVyMdGc"}]},
  {id:"ecm-k04",name:"BERPIKIR KRITIS",price:109000,oldPrice:159000,rating:4.7,sold:1120,type:"kelas",category:"Kelas Video",image:"https://img.youtube.com/vi/M45-ZdEnnbo/hqdefault.jpg",short:"Asah cara berpikir sendiri sebelum mengikuti orang lain.",description:"Kelas untuk melatih critical thinking: bertanya, menimbang bukti, lalu mengambil keputusan dengan kepala sendiri.",details:["Tiga video tentang berpikir kritis","Berbahasa Indonesia","Latihan bertanya dan menilai informasi","Sejalan dengan nilai Independent Thinking"],lessons:[{title:"Cara Berpikir Kritis (Critical Thinking)",videoId:"M45-ZdEnnbo"},{title:"Gimana Caranya Melatih Critical Thinking?",videoId:"jiNruu8Mhv4"},{title:"Cara Mengembangkan Kemampuan Berpikir Kritis",videoId:"6vbYkN_Hqdg"}]},
  {id:"ecm-k05",name:"MANAJEMEN WAKTU",price:79000,oldPrice:119000,rating:4.6,sold:1760,type:"kelas",category:"Kelas Video",image:"https://img.youtube.com/vi/fBkLkMJhfps/hqdefault.jpg",short:"Atur 24 jam supaya hari terasa lebih terarah.",description:"Belajar menyusun prioritas dan jadwal harian agar waktu tidak habis untuk hal yang tidak penting.",details:["Tiga video tentang waktu dan prioritas","Berbahasa Indonesia","Cara membuat prioritas","Cocok dipadukan dengan Daily Reminder"],lessons:[{title:"Tips Mengatur Waktu Dalam 24 Jam agar Lebih Produktif",videoId:"fBkLkMJhfps"},{title:"Cara Membuat Prioritas",videoId:"mQhfRbwbbXU"},{title:"Cara Mengatur Waktu agar Produktif dan Efektif",videoId:"pLNiaeYi3ZM"}]},
  {id:"ecm-k06",name:"MINDSET PILIHAN",price:89000,oldPrice:129000,rating:4.8,sold:540,type:"kelas",category:"Kelas Video",image:"https://img.youtube.com/vi/pAjenYnH8h8/hqdefault.jpg",short:"Kumpulan materi pilihan untuk memperkuat pola pikir.",description:"Kumpulan tiga video pilihan untuk memperkuat pola pikir dan menjaga konsistensi belajar setiap hari.",details:["Tiga materi video pilihan","Bisa diputar ulang kapan saja","Cocok untuk melengkapi kelas lain"],lessons:[{title:"Materi 1",videoId:"pAjenYnH8h8"},{title:"Materi 2",videoId:"cds-Zd9msdQ"},{title:"Materi 3",videoId:"t_4iTF_px9s"}]},
  {
    id: "ecm-001",
    name: "THE DISCIPLINE JOURNAL",
    price: 89000,
    category: "Stationery",
    image: "assets/images/discipline-journal.jpg",
    short: "Jurnal harian untuk melatih konsistensi, bukan motivasi.",
    description:
      "Jurnal hardcover hitam dengan halaman terstruktur untuk menetapkan prioritas harian, mencatat kebiasaan, dan melakukan refleksi singkat setiap malam. Dirancang agar kamu fokus pada hal yang benar-benar penting dan tetap konsisten, walaupun sedang tidak bersemangat.",
    details: ["Hardcover hitam 120 halaman", "Kertas 100 gsm, nyaman untuk pulpen gel", "Tali elastis penutup", "Layout harian, mingguan, dan refleksi"]
  },
  {
    id: "ecm-002",
    name: "NO EXCUSES TEE",
    price: 149000,
    category: "Apparel",
    image: "assets/images/no-excuses-tee.jpg",
    sizes: ["S", "M", "L", "XL"],
    short: "Kaos hitam oversized dengan desain minimalis dan tegas.",
    description:
      "Kaos hitam berbahan cotton combed 24s yang lembut dan kuat, dengan potongan oversized dan sablon minimalis di bagian dada. Nyaman dipakai untuk aktivitas harian, olahraga ringan, maupun bersantai. Pilih ukuranmu sebelum menambahkan ke keranjang.",
    details: ["Cotton combed 24s", "Oversized fit, unisex", "Sablon plastisol tahan cuci", "Pilihan ukuran S, M, L, dan XL"]
  },
  {
    id: "ecm-003",
    name: "MINDSET POSTER",
    price: 49000,
    category: "Wall Art",
    image: "assets/images/mindset-poster.jpg",
    short: "Poster tipografi hitam untuk dinding ruang belajar atau kerja.",
    description:
      "Poster berukuran A3 berlatar hitam dengan satu pesan singkat dan tegas: say less, do more. Pengingat visual yang bekerja diam-diam setiap kali kamu melihat dinding di depan meja belajarmu.",
    details: ["Ukuran A3 (29,7 x 42 cm)", "Art paper 230 gsm", "Tinta pigmen tahan pudar", "Bingkai dijual terpisah"]
  },
  {
    id: "ecm-004",
    name: "DAILY FOCUS TOTE",
    price: 69000,
    category: "Accessories",
    image: "assets/images/daily-focus-tote.jpg",
    short: "Tote bag kanvas hitam yang kuat untuk buku dan laptop.",
    description:
      "Tote bag kanvas hitam dengan jahitan yang diperkuat pada tali dan badan tas. Muat untuk buku, tablet, atau laptop 14 inci. Desain bersih dan polos yang cocok untuk gaya sehari-hari.",
    details: ["Kanvas hitam tebal", "Kapasitas hingga laptop 14 inci", "Jahitan ganda yang diperkuat", "Tali panjang yang nyaman di bahu"]
  },
  {
    id: "ecm-005",
    name: "POCKET NOTES",
    price: 39000,
    category: "Stationery",
    image: "assets/images/pocket-notes.jpg",
    short: "Buku catatan saku untuk menangkap ide kapan saja.",
    description:
      "Buku catatan saku berukuran ringkas yang ringan dan mudah dibawa. Gunakan untuk mencatat ide, target kecil, atau hal-hal yang ingin kamu pelajari hari ini. Dilengkapi pita penanda halaman.",
    details: ["Sampul soft cover hitam", "Isi 96 halaman", "Pita penanda halaman", "Ringkas, muat di saku tas"]
  },
  {
    id: "ecm-006",
    name: "THE DAILY REMINDER",
    price: 59000,
    category: "Desk Essentials",
    image: "assets/images/daily-reminder.jpg",
    short: "Kalender meja hitam sebagai pengingat harian.",
    description:
      "Kalender meja minimalis serba hitam dengan ring spiral dan angka putih yang tegas. Setiap hari terlihat jelas di meja belajar atau kerja sebagai pengingat untuk tetap disiplin dan menepati rencana.",
    details: ["Kalender meja 12 bulan", "Ring spiral hitam", "Dudukan lipat yang kokoh", "Cocok untuk meja belajar dan kerja"]
  }
];

/* Data contoh untuk simulasi: tipe, rating, jumlah terjual, harga coret */
const EXTRA = {
  "ecm-001": { rating: 4.9, sold: 1240, oldPrice: 109000 },
  "ecm-002": { rating: 4.8, sold: 2100, oldPrice: 179000 },
  "ecm-003": { rating: 4.7, sold: 860 },
  "ecm-004": { rating: 4.8, sold: 1530, oldPrice: 89000 },
  "ecm-005": { rating: 4.6, sold: 970 },
  "ecm-006": { rating: 4.7, sold: 640 }
};
PRODUCTS.forEach(function (p) {
  p.type = p.type || "merch";
  Object.assign(p, EXTRA[p.id] || {});
});

const PAYMENT_METHODS = {
  "Transfer Bank": ["BCA", "BRI", "Mandiri", "BNI", "BSI"],
  "E-Wallet": ["DANA", "ShopeePay", "GoPay", "OVO", "LinkAja"],
  "Bayar di Tempat (COD)": []
};
const WA_NUMBER = "6282335814469";

const CATEGORIES = ["Kelas Video", "Stationery", "Apparel", "Wall Art", "Accessories", "Desk Essentials"];

/* ----------------------------------------------------------
   2. KONSTANTA & FUNGSI BANTU
   ---------------------------------------------------------- */
const CART_KEY = "ecm_cart";
const ORDER_KEY = "ecm_last_order";
const MAX_QTY = 10;
const FREE_SHIPPING_MIN = 200000;
const SHIPPING_FEE = 15000;
const VOUCHER_KEY = "ecm_voucher";
const VOUCHERS = {
  MINDSET10: { type: "percent", value: 10, label: "diskon 10%" },
  ONGKIRFREE: { type: "shipping", label: "gratis ongkos kirim" }
};

/* Kelas digital hanya perlu dibeli 1 kali */
function maxQtyFor(id) {
  const p = findProduct(id);
  return p && p.type === "kelas" ? 1 : MAX_QTY;
}
function getVoucher() {
  try {
    const code = localStorage.getItem(VOUCHER_KEY);
    return VOUCHERS[code] ? code : "";
  } catch (error) {
    return "";
  }
}
function setVoucher(code) {
  try {
    if (code) localStorage.setItem(VOUCHER_KEY, code);
    else localStorage.removeItem(VOUCHER_KEY);
  } catch (error) {}
}

/* Mengubah angka menjadi format rupiah: 89000 -> Rp89.000 */
function formatRupiah(number) {
  return "Rp" + Number(number).toLocaleString("id-ID");
}

/* Mencari produk berdasarkan ID */
function findProduct(id) {
  return PRODUCTS.find(function (p) {
    return p.id === id;
  });
}

/* Mencegah karakter HTML berbahaya saat menampilkan input pengguna */
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* Memilih elemen dengan singkat */
function $(selector, parent) {
  return (parent || document).querySelector(selector);
}

/* ----------------------------------------------------------
   3. KERANJANG (localStorage)
   Format data: [{ id: "ecm-001", qty: 2 }, ...]
   ---------------------------------------------------------- */
/* Dua item dianggap sama jika ID dan ukurannya sama */
function sameItem(item, id, size) {
  return item.id === id && (item.size || "") === (size || "");
}

function getCart() {
  try {
    const data = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(data)) return [];
    // Buang item yang produknya tidak ada, jumlahnya tidak valid, atau ukurannya hilang
    return data.filter(function (item) {
      const p = findProduct(item.id);
      if (!p || !Number.isInteger(item.qty) || item.qty < 1) return false;
      if (p.sizes) return p.sizes.indexOf(item.size) !== -1;
      return true;
    });
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    showToast("Penyimpanan browser tidak tersedia.", "error");
  }
  updateCartCount();
}

/* Mengembalikan true jika berhasil ditambahkan */
function addToCart(id, qty, size) {
  const product = findProduct(id);
  if (!product) return false;

  if (product.sizes && product.sizes.indexOf(size) === -1) {
    showToast("Pilih ukuran terlebih dahulu.", "error");
    return false;
  }

  const cartSize = product.sizes ? size : "";
  const amount = Math.max(1, Math.min(maxQtyFor(id), parseInt(qty, 10) || 1));
  const cart = getCart();
  const existing = cart.find(function (item) {
    return sameItem(item, id, cartSize);
  });

  if (existing) {
    existing.qty = Math.min(maxQtyFor(id), existing.qty + amount);
  } else {
    cart.push({ id: id, size: cartSize, qty: amount });
  }

  saveCart(cart);
  showToast(product.name + (cartSize ? " (" + cartSize + ")" : "") + " ditambahkan ke keranjang.", "success");
  return true;
}

function changeQty(id, size, change) {
  const cart = getCart();
  const item = cart.find(function (i) {
    return sameItem(i, id, size);
  });
  if (!item) return;

  const newQty = item.qty + change;
  if (newQty < 1) return;
  if (newQty > maxQtyFor(id)) {
    showToast("Maksimal " + maxQtyFor(id) + " item per produk.", "error");
    return;
  }
  item.qty = newQty;
  saveCart(cart);
}

function removeFromCart(id, size) {
  const cart = getCart().filter(function (item) {
    return !sameItem(item, id, size);
  });
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

/* Menghitung subtotal, ongkos kirim, dan total */
function calculateTotals(cart) {
  const subtotal = cart.reduce(function (sum, item) {
    return sum + findProduct(item.id).price * item.qty;
  }, 0);
  const physical = cart.some(function (item) {
    return findProduct(item.id).type !== "kelas";
  });
  let shipping = !physical || subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const code = getVoucher();
  const v = VOUCHERS[code];
  let discount = 0;
  if (v && subtotal > 0) {
    if (v.type === "percent") discount = Math.round((subtotal * v.value) / 100);
    if (v.type === "shipping") shipping = 0;
  }
  return { subtotal: subtotal, shipping: shipping, discount: discount, voucher: code, total: subtotal - discount + shipping };
}

function getCartItemCount() {
  return getCart().reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
}

/* Memperbarui angka kecil pada ikon keranjang di navbar */
function updateCartCount() {
  const count = getCartItemCount();
  document.querySelectorAll("[data-cart-count]").forEach(function (el) {
    el.textContent = count;
    el.classList.toggle("is-empty", count === 0);
  });
}

/* ----------------------------------------------------------
   4. NOTIFIKASI (toast)
   ---------------------------------------------------------- */
function showToast(message, type) {
  const region = $("#toastRegion");
  if (!region) return;

  const toast = document.createElement("div");
  toast.className = "toast toast--" + (type || "success");
  toast.textContent = message;
  region.appendChild(toast);

  setTimeout(function () {
    toast.classList.add("is-leaving");
    setTimeout(function () {
      toast.remove();
    }, 300);
  }, 2800);
}

/* ----------------------------------------------------------
   5. NAVBAR
   ---------------------------------------------------------- */
function initNavbar() {
  const header = $("#siteHeader");
  const toggle = $("#navToggle");
  const nav = $("#mainNav");
  const page = document.body.dataset.page;

  // Tandai link yang aktif sesuai halaman
  const activeMap = {
    home: "home",
    produk: "produk",
    detail: "produk",
    cart: "cart",
    checkout: "checkout",
    konfirmasi: "checkout"
  };
  const activeKey = activeMap[page];
  document.querySelectorAll("[data-nav]").forEach(function (link) {
    if (link.dataset.nav === activeKey) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Efek header saat halaman di-scroll
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Menu hamburger untuk layar kecil
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    document.body.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-open"));
  });
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });
}

/* ----------------------------------------------------------
   6. KARTU PRODUK (dipakai di beranda, produk, dan detail)
   ---------------------------------------------------------- */
function formatSold(n) {
  return n >= 1000 ? (n / 1000).toFixed(1).replace(".", ",") + "rb" : String(n);
}
function discountPct(p) {
  return p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
}
function priceHTML(p) {
  return p.oldPrice
    ? '<span class="price-now">' + formatRupiah(p.price) + '</span> <s class="price-old">' + formatRupiah(p.oldPrice) + "</s>"
    : formatRupiah(p.price);
}
function productCardHTML(p) {
  const badges =
    (p.type === "kelas" ? '<span class="badge badge--kelas">Kelas Video</span>' : "") +
    (p.oldPrice ? '<span class="badge badge--disc">-' + discountPct(p) + "%</span>" : "");
  const meta = p.rating
    ? '<p class="product-card__meta"><span class="star">&#9733;</span> ' + p.rating.toFixed(1) + " &middot; " + formatSold(p.sold) + " terjual</p>"
    : "";
  return (
    '<article class="product-card">' +
    '<a class="product-card__media" href="detail.html?id=' + p.id + '" aria-label="Lihat detail ' + escapeHTML(p.name) + '">' +
    '<img src="' + p.image + '" alt="' + escapeHTML(p.name) + '" loading="lazy" width="800" height="1000">' +
    badges + "</a>" +
    '<div class="product-card__body">' +
    '<p class="product-card__category">' + escapeHTML(p.category) + "</p>" +
    '<h3 class="product-card__name"><a href="detail.html?id=' + p.id + '">' + escapeHTML(p.name) + "</a></h3>" +
    meta +
    '<p class="product-card__price">' + priceHTML(p) + "</p>" +
    '<div class="product-card__actions">' +
    '<a class="btn btn--ghost btn--sm" href="detail.html?id=' + p.id + '">View Detail</a>' +
    '<button class="btn btn--solid btn--sm" type="button" data-add="' + p.id + '">Add to Cart</button>' +
    "</div></div></article>"
  );
}

/* Satu event listener untuk semua tombol "Add to Cart" di halaman */
function initAddButtons() {
  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-add]");
    if (!button) return;
    const product = findProduct(button.dataset.add);
    // Produk dengan pilihan ukuran harus memilih ukuran di halaman detail dulu
    if (product && product.sizes) {
      window.location.href = "detail.html?id=" + product.id + "&pilih=ukuran";
      return;
    }
    addToCart(button.dataset.add, 1, "");
  });
}

/* ----------------------------------------------------------
   7. HALAMAN HOME
   ---------------------------------------------------------- */
function initHome() {
  const grid = $("#featuredGrid");
  if (grid) {
    grid.innerHTML = PRODUCTS.slice(0, 3).map(productCardHTML).join("");
  }

  // Form newsletter dengan validasi email
  const form = $("#newsletterForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const input = $("#newsletterEmail");
      const error = $("#newsletterError");
      const email = input.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (!valid) {
        error.textContent = "Masukkan alamat email yang valid, contoh: nama@email.com";
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      error.textContent = "";
      input.removeAttribute("aria-invalid");
      form.reset();
      showToast("Terima kasih! Kamu sudah terdaftar di newsletter.", "success");
    });
  }
}

/* ----------------------------------------------------------
   8. HALAMAN PRODUK: search, filter, sort
   ---------------------------------------------------------- */
function initProductPage() {
  const grid = $("#productGrid");
  const searchInput = $("#searchInput");
  const sortSelect = $("#sortSelect");
  const filterBox = $("#categoryFilter");
  const resultCount = $("#resultCount");
  const emptyState = $("#emptyState");
  const resetBtn = $("#resetFilters");

  // Kategori awal bisa dikirim lewat URL: produk.html?cat=Apparel
  const params = new URLSearchParams(window.location.search);
  const startCat = params.get("cat");
  const state = {
    query: "",
    category: CATEGORIES.indexOf(startCat) !== -1 ? startCat : "All",
    sort: "default"
  };

  // Buat tombol filter kategori
  const labels = ["All"].concat(CATEGORIES);
  filterBox.innerHTML = labels
    .map(function (cat) {
      return '<button type="button" class="chip" data-cat="' + cat + '">' + (cat === "All" ? "Semua" : cat) + "</button>";
    })
    .join("");

  function render() {
    let list = PRODUCTS.filter(function (p) {
      const matchCat = state.category === "All" || p.category === state.category;
      const text = (p.name + " " + p.category + " " + p.short).toLowerCase();
      const matchSearch = text.indexOf(state.query.toLowerCase()) !== -1;
      return matchCat && matchSearch;
    });

    if (state.sort === "low") {
      list = list.slice().sort(function (a, b) { return a.price - b.price; });
    } else if (state.sort === "high") {
      list = list.slice().sort(function (a, b) { return b.price - a.price; });
    } else if (state.sort === "name") {
      list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    }

    grid.innerHTML = list.map(productCardHTML).join("");
    emptyState.hidden = list.length > 0;
    grid.hidden = list.length === 0;
    resultCount.textContent = list.length + " produk ditemukan";

    filterBox.querySelectorAll(".chip").forEach(function (chip) {
      const active = chip.dataset.cat === state.category;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  searchInput.addEventListener("input", function () {
    state.query = searchInput.value.trim();
    render();
  });
  sortSelect.addEventListener("change", function () {
    state.sort = sortSelect.value;
    render();
  });
  filterBox.addEventListener("click", function (event) {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.cat;
    render();
  });
  resetBtn.addEventListener("click", function () {
    state.query = "";
    state.category = "All";
    state.sort = "default";
    searchInput.value = "";
    sortSelect.value = "default";
    render();
  });

  render();
}

/* ----------------------------------------------------------
   9. HALAMAN DETAIL PRODUK (data dinamis dari ?id=...)
   ---------------------------------------------------------- */
function initDetailPage() {
  const wrapper = $("#detailContent");
  const notFound = $("#detailNotFound");
  const id = new URLSearchParams(window.location.search).get("id");
  const product = findProduct(id);

  if (!product) {
    wrapper.hidden = true;
    notFound.hidden = false;
    return;
  }

  document.title = product.name + " | EL CAPITAN MIND";
  $("#detailImage").src = product.image;
  $("#detailImage").alt = product.name;
  $("#detailCategory").textContent = product.category;
  $("#detailName").textContent = product.name;
  $("#detailPrice").innerHTML = priceHTML(product);
  $("#detailDescription").textContent = product.description;
  $("#detailBreadcrumb").textContent = product.name;
  $("#detailList").innerHTML = product.details
    .map(function (d) { return "<li>" + escapeHTML(d) + "</li>"; })
    .join("");

  // Quantity selector dengan validasi
  const qtyInput = $("#qtyInput");
  function setQty(value) {
    let n = parseInt(value, 10);
    if (isNaN(n) || n < 1) n = 1;
    if (n > maxQtyFor(product.id)) {
      n = maxQtyFor(product.id);
      showToast("Maksimal " + n + " item per pembelian.", "error");
    }
    qtyInput.value = n;
  }
  $("#qtyMinus").addEventListener("click", function () {
    setQty(parseInt(qtyInput.value, 10) - 1);
  });
  $("#qtyPlus").addEventListener("click", function () {
    setQty(parseInt(qtyInput.value, 10) + 1);
  });
  qtyInput.addEventListener("change", function () {
    setQty(qtyInput.value);
  });

  // Pilihan ukuran (hanya untuk produk yang punya ukuran, misalnya kaos)
  const sizeBox = $("#sizeBox");
  function selectedSize() {
    const checked = document.querySelector('input[name="size"]:checked');
    return checked ? checked.value : "";
  }
  if (product.sizes) {
    sizeBox.hidden = false;
    $("#sizeOptions").innerHTML = product.sizes
      .map(function (size) {
        return '<label class="size-opt"><input type="radio" name="size" value="' + size + '"><span>' + size + "</span></label>";
      })
      .join("");
    $("#sizeOptions").addEventListener("change", function () {
      $("#sizeError").textContent = "";
    });
    if (new URLSearchParams(window.location.search).get("pilih") === "ukuran") {
      showToast("Pilih ukuran dulu sebelum menambahkan ke keranjang.", "info");
      sizeBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  $("#detailAdd").addEventListener("click", function () {
    setQty(qtyInput.value);
    const size = selectedSize();
    if (product.sizes && !size) {
      $("#sizeError").textContent = "Pilih ukuran terlebih dahulu.";
      showToast("Pilih ukuran terlebih dahulu.", "error");
      return;
    }
    addToCart(product.id, parseInt(qtyInput.value, 10), size);
  });

  // Produk terkait: kategori yang sama dulu, lalu produk lain
  const related = PRODUCTS.filter(function (p) {
    return p.id !== product.id;
  })
    .sort(function (a, b) {
      return (b.category === product.category) - (a.category === product.category);
    })
    .slice(0, 3);
  $("#relatedGrid").innerHTML = related.map(productCardHTML).join("");
  if (product.lessons) initPlayer(product);
}

/* ----------------------------------------------------------
   10. HALAMAN KERANJANG
   ---------------------------------------------------------- */
function initCartPage() {
  const list = $("#cartItems");
  const layout = $("#cartLayout");
  const empty = $("#cartEmpty");
  const checkoutBtn = $("#checkoutBtn");

  function render() {
    const cart = getCart();
    const hasItems = cart.length > 0;
    layout.hidden = !hasItems;
    empty.hidden = hasItems;
    if (!hasItems) return;

    list.innerHTML = cart
      .map(function (item) {
        const p = findProduct(item.id);
        return (
          '<li class="cart-item">' +
          '<a class="cart-item__img" href="detail.html?id=' + p.id + '"><img src="' + p.image + '" alt="' + escapeHTML(p.name) + '" width="800" height="1000"></a>' +
          '<div class="cart-item__info">' +
          '<p class="product-card__category">' + escapeHTML(p.category) + "</p>" +
          '<h3><a href="detail.html?id=' + p.id + '">' + escapeHTML(p.name) + "</a></h3>" +
          (item.size ? '<p class="cart-item__unit">Ukuran: ' + escapeHTML(item.size) + "</p>" : "") +
          '<p class="cart-item__unit">' + formatRupiah(p.price) + " / item</p>" +
          '<button class="link-btn" type="button" data-remove="' + p.id + '" data-size="' + escapeHTML(item.size || "") + '">Remove</button>' +
          "</div>" +
          '<div class="qty qty--sm" role="group" aria-label="Jumlah ' + escapeHTML(p.name) + '">' +
          '<button type="button" data-minus="' + p.id + '" data-size="' + escapeHTML(item.size || "") + '" aria-label="Kurangi jumlah"' + (item.qty <= 1 ? " disabled" : "") + ">&minus;</button>" +
          '<span class="qty__value" aria-live="polite">' + item.qty + "</span>" +
          '<button type="button" data-plus="' + p.id + '" data-size="' + escapeHTML(item.size || "") + '" aria-label="Tambah jumlah">+</button>' +
          "</div>" +
          '<p class="cart-item__total">' + formatRupiah(p.price * item.qty) + "</p>" +
          "</li>"
        );
      })
      .join("");

    const totals = calculateTotals(cart);
    $("#sumSubtotal").textContent = formatRupiah(totals.subtotal);
    $("#sumShipping").textContent = totals.shipping === 0 ? "Gratis" : formatRupiah(totals.shipping);
    $("#sumTotal").textContent = formatRupiah(totals.total);
    $("#sumDiscountRow").hidden = totals.discount === 0;
    $("#sumDiscount").textContent = "-" + formatRupiah(totals.discount);

    const remaining = FREE_SHIPPING_MIN - totals.subtotal;
    const physical = cart.some(function (item) { return findProduct(item.id).type !== "kelas"; });
    $("#shippingNote").textContent = !physical
      ? "Kelas video adalah produk digital, tanpa ongkos kirim."
      : remaining > 0 && totals.shipping > 0
        ? "Belanja " + formatRupiah(remaining) + " lagi untuk gratis ongkos kirim."
        : "Kamu mendapatkan gratis ongkos kirim.";
  }

  list.addEventListener("click", function (event) {
    const minus = event.target.closest("[data-minus]");
    const plus = event.target.closest("[data-plus]");
    const remove = event.target.closest("[data-remove]");

    if (minus) changeQty(minus.dataset.minus, minus.dataset.size, -1);
    if (plus) changeQty(plus.dataset.plus, plus.dataset.size, 1);
    if (remove) {
      const p = findProduct(remove.dataset.remove);
      removeFromCart(remove.dataset.remove, remove.dataset.size);
      showToast(p.name + " dihapus dari keranjang.", "info");
    }
    if (minus || plus || remove) render();
  });

  $("#clearCartBtn").addEventListener("click", function () {
    if (window.confirm("Kosongkan seluruh isi keranjang?")) {
      clearCart();
      render();
    }
  });

  checkoutBtn.addEventListener("click", function (event) {
    if (getCart().length === 0) {
      event.preventDefault();
      showToast("Keranjang masih kosong.", "error");
    }
  });

  const vForm = $("#voucherForm");
  const vInput = $("#voucherInput");
  const vMsg = $("#voucherMsg");
  vInput.value = getVoucher();
  vForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const code = vInput.value.trim().toUpperCase();
    if (!code) {
      setVoucher("");
      vMsg.className = "voucher__msg";
      vMsg.textContent = "Voucher dilepas.";
    } else if (!VOUCHERS[code]) {
      vMsg.className = "voucher__msg is-error";
      vMsg.textContent = "Kode voucher tidak valid.";
      return;
    } else {
      setVoucher(code);
      vInput.value = code;
      vMsg.className = "voucher__msg";
      vMsg.textContent = "Voucher " + code + " dipakai: " + VOUCHERS[code].label + ".";
    }
    render();
  });

  render();
}

/* ----------------------------------------------------------
   11. HALAMAN CHECKOUT (validasi form)
   ---------------------------------------------------------- */
function initCheckoutPage() {
  const cart = getCart();
  const layout = $("#checkoutLayout");
  const empty = $("#checkoutEmpty");

  if (cart.length === 0) {
    layout.hidden = true;
    empty.hidden = false;
    return;
  }

  // Ringkasan pesanan di samping form
  const totals = calculateTotals(cart);
  $("#checkoutItems").innerHTML = cart
    .map(function (item) {
      const p = findProduct(item.id);
      return (
        '<li><span>' + escapeHTML(p.name) + (item.size ? " (" + escapeHTML(item.size) + ")" : "") + ' <small>x' + item.qty + "</small></span>" +
        "<span>" + formatRupiah(p.price * item.qty) + "</span></li>"
      );
    })
    .join("");
  $("#coSubtotal").textContent = formatRupiah(totals.subtotal);
  $("#coShipping").textContent = totals.shipping === 0 ? "Gratis" : formatRupiah(totals.shipping);
  $("#coTotal").textContent = formatRupiah(totals.total);
  $("#coDiscountRow").hidden = totals.discount === 0;
  $("#coDiscount").textContent = "-" + formatRupiah(totals.discount);

  const form = $("#checkoutForm");

  // Pilihan pembayaran bertingkat: metode dulu, lalu bank atau e-wallet
  const providerBox = $("#providerBox");
  function renderProviders(method) {
    const list = PAYMENT_METHODS[method] || [];
    providerBox.hidden = list.length === 0;
    $("#providerLegend").textContent = method === "Transfer Bank" ? "Pilih bank tujuan transfer" : "Pilih e-wallet";
    $("#providerOptions").innerHTML = list
      .map(function (name) {
        return '<label class="pay-option"><input type="radio" name="provider" value="' + name + '"><span>' + name + "</span></label>";
      })
      .join("");
    $("#error-provider").textContent = "";
  }
  form.querySelectorAll('input[name="payment"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      $("#error-payment").textContent = "";
      renderProviders(radio.value);
    });
  });
  $("#providerOptions").addEventListener("change", function () {
    $("#error-provider").textContent = "";
  });

  // Aturan validasi untuk tiap kolom
  const rules = {
    name: function (v) {
      if (v.length < 3) return "Nama minimal 3 karakter.";
      if (!/^[A-Za-z\u00C0-\u024F .'-]+$/.test(v)) return "Nama hanya boleh berisi huruf.";
      return "";
    },
    phone: function (v) {
      const digits = v.replace(/[\s-]/g, "");
      if (!/^(\+62|62|0)8[0-9]{8,11}$/.test(digits)) {
        return "Nomor telepon tidak valid. Contoh: 081234567890";
      }
      return "";
    },
    address: function (v) {
      return v.length < 15 ? "Alamat minimal 15 karakter (jalan, nomor, kota)." : "";
    }
  };

  function showError(field, message) {
    const input = form.elements[field];
    const errorEl = $("#error-" + field);
    errorEl.textContent = message;
    input.classList.toggle("is-invalid", message !== "");
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  function validateField(field) {
    const message = rules[field](form.elements[field].value.trim());
    showError(field, message);
    return message === "";
  }

  Object.keys(rules).forEach(function (field) {
    form.elements[field].addEventListener("blur", function () {
      validateField(field);
    });
    form.elements[field].addEventListener("input", function () {
      if (form.elements[field].classList.contains("is-invalid")) validateField(field);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Cek semua kolom, jangan berhenti di kesalahan pertama
    const results = Object.keys(rules).map(validateField);
    const method = form.elements.payment.value;
    const paymentChosen = method !== "";
    const needsProvider = paymentChosen && PAYMENT_METHODS[method].length > 0;
    const providerField = form.elements.provider;
    const provider = needsProvider && providerField ? providerField.value : "";
    const providerChosen = !needsProvider || provider !== "";

    $("#error-payment").textContent = paymentChosen ? "" : "Pilih salah satu metode pembayaran.";
    $("#error-provider").textContent = providerChosen ? "" : (method === "Transfer Bank" ? "Pilih bank tujuan transfer." : "Pilih e-wallet yang akan dipakai.");

    if (results.indexOf(false) !== -1 || !paymentChosen || !providerChosen) {
      showToast("Periksa kembali data yang kamu isi.", "error");
      const firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      else (providerChosen ? $("#error-payment") : $("#error-provider")).scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Buat pesanan simulasi lalu simpan, kemudian kosongkan keranjang
    const now = new Date();
    const stamp = now.getFullYear() + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0");
    const order = {
      number: "ECM-" + stamp + "-" + Math.floor(1000 + Math.random() * 9000),
      date: now.toISOString(),
      customer: {
        name: form.elements.name.value.trim(),
        phone: form.elements.phone.value.trim(),
        address: form.elements.address.value.trim()
      },
      payment: { method: method, provider: provider },
      items: cart.map(function (item) {
        const p = findProduct(item.id);
        return { name: p.name, size: item.size || "", price: p.price, qty: item.qty, image: p.image };
      }),
      totals: calculateTotals(cart)
    };

    try {
      localStorage.setItem(ORDER_KEY, JSON.stringify(order));
    } catch (error) {
      showToast("Pesanan tidak dapat disimpan di browser ini.", "error");
      return;
    }
    clearCart();
    setVoucher("");
    window.location.href = "konfirmasi.html";
  });
}

/* ----------------------------------------------------------
   12. HALAMAN KONFIRMASI
   ---------------------------------------------------------- */
function initConfirmationPage() {
  const content = $("#confirmContent");
  const empty = $("#confirmEmpty");
  let order = null;

  try {
    order = JSON.parse(localStorage.getItem(ORDER_KEY));
  } catch (error) {
    order = null;
  }

  if (!order || !order.items) {
    content.hidden = true;
    empty.hidden = false;
    return;
  }

  const date = new Date(order.date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  $("#orderNumber").textContent = order.number;
  $("#orderDate").textContent = date;
  $("#orderName").textContent = order.customer.name;
  $("#orderPhone").textContent = order.customer.phone;
  $("#orderAddress").textContent = order.customer.address;
  const pay = order.payment;
  const payText = pay && typeof pay === "object" ? (pay.provider ? pay.method + " - " + pay.provider : pay.method) : String(pay);
  $("#orderPayment").textContent = payText;
  $("#thanksName").textContent = order.customer.name.split(" ")[0];

  $("#orderItems").innerHTML = order.items
    .map(function (item) {
      return (
        '<li><img src="' + item.image + '" alt="" width="800" height="1000">' +
        "<span>" + escapeHTML(item.name) + (item.size ? " (" + escapeHTML(item.size) + ")" : "") + " <small>x" + item.qty + "</small></span>" +
        "<span>" + formatRupiah(item.price * item.qty) + "</span></li>"
      );
    })
    .join("");

  $("#orderSubtotal").textContent = formatRupiah(order.totals.subtotal);
  if (order.totals.discount) {
    $("#orderDiscountRow").hidden = false;
    $("#orderDiscount").textContent = "-" + formatRupiah(order.totals.discount);
  }
  $("#orderShipping").textContent = order.totals.shipping === 0 ? "Gratis" : formatRupiah(order.totals.shipping);
  $("#orderTotal").textContent = formatRupiah(order.totals.total);

  // Tombol konfirmasi ke WhatsApp dengan pesan yang sudah terisi
  const lines = order.items.map(function (item) {
    return "- " + item.name + (item.size ? " (" + item.size + ")" : "") + " x" + item.qty;
  });
  const message =
    "Halo El Capitan Mind, saya ingin konfirmasi pesanan.\n" +
    "No. pesanan: " + order.number + "\n" +
    "Nama: " + order.customer.name + "\n" +
    lines.join("\n") + "\n" +
    "Total: " + formatRupiah(order.totals.total) + "\n" +
    "Pembayaran: " + payText;
  $("#waConfirm").href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
}

/* ----------------------------------------------------------
   13. INISIALISASI
   Dijalankan saat halaman selesai dimuat.
   ---------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  initNavbar();
  initAddButtons();
  updateCartCount();

  const pages = {
    home: initHome,
    produk: initProductPage,
    detail: initDetailPage,
    cart: initCartPage,
    checkout: initCheckoutPage,
    konfirmasi: initConfirmationPage
  };
  const init = pages[document.body.dataset.page];
  if (init) init();

  // Sinkronkan angka keranjang jika tab lain mengubahnya
  window.addEventListener("storage", function (event) {
    if (event.key === CART_KEY) updateCartCount();
  });
});

/* ----------------------------------------------------------
   14. PEMUTAR VIDEO KELAS (YouTube)
   ---------------------------------------------------------- */
function initPlayer(product) {
  const box = $("#playerBox");
  if (!box) return;
  box.hidden = false;
  const frame = $("#playerFrame");
  const title = $("#playerTitle");
  const link = $("#playerLink");
  const list = $("#lessonList");

  list.innerHTML = product.lessons
    .map(function (l, i) {
      return '<li><button type="button" class="lesson" data-i="' + i + '"><span class="lesson__no">' + (i + 1) + "</span><span>" + escapeHTML(l.title) + "</span></button></li>";
    })
    .join("");

  function play(i) {
    const l = product.lessons[i];
    frame.src = "https://www.youtube-nocookie.com/embed/" + l.videoId;
    link.href = "https://www.youtube.com/watch?v=" + l.videoId;
    title.textContent = l.title;
    list.querySelectorAll(".lesson").forEach(function (b, j) {
      b.classList.toggle("is-active", j === i);
    });
  }
  list.addEventListener("click", function (event) {
    const b = event.target.closest(".lesson");
    if (b) play(Number(b.dataset.i));
  });
  play(0);
}
