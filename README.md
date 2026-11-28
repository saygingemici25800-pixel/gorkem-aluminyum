# Görkem Alüminyum

Fethiye Karaçulha'daki Görkem Alüminyum için e-ticaret sitesi. Statik, sunucu tarafı build yok.

- `sayfalar/`: sayfa gövdeleri ve ortak kabuk (`_kabuk.html`). Değişiklikten sonra `python3 build.py` çalıştırın; kökteki `.html` dosyalarını üretir.
- `products.js`: ürünler, renkler, fiyatlar, WhatsApp numarası
- `app.js`: katalog, sepet, sayfa geçişi (GSAP) ve giriş animasyonu
- `vendor/`: GSAP dosyaları
- `fonts/`: General Sans (değişken ağırlık, 200–700)

Sipariş akışı: sepet → WhatsApp mesajı. Vercel'de "Other" preset, build komutu yok.
