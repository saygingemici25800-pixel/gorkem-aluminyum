#!/usr/bin/env python3
"""sayfalar/ altındaki gövdeleri ortak kabukla birleştirip kök dizine yazar.
Kullanım: python3 build.py"""
from pathlib import Path

KOK = Path(__file__).parent
SAYFALAR = {
    "index.html": ("home", "Görkem Alüminyum | Fethiye alüminyum ve PVC profil, toptan ve perakende",
                   "Fethiye Karaçulha'da alüminyum profil, küpeşte, sineklik, panjur, PVC lambri ve doğrama aksesuarları. Toptan ve perakende satış, online sipariş."),
    "katalog.html": ("katalog", "Katalog | Görkem Alüminyum",
                     "Alüminyum ve PVC profil, küpeşte, sineklik, panjur, lambri ve aksesuar kataloğu. Ölçüyle arayın, sepete ekleyin."),
    "toptan.html": ("toptan", "Toptan satış | Görkem Alüminyum",
                    "Doğramacı, usta ve müteahhitler için metraj listesine göre toptan alüminyum ve PVC profil fiyatı."),
    "hakkimizda.html": ("hakkimizda", "Hakkımızda | Görkem Alüminyum",
                        "Görkem Alüminyum, Fethiye Karaçulha'da alüminyum ve PVC profil ile doğrama aksesuarı satan toptan ve perakende mağazadır."),
    "iletisim.html": ("iletisim", "İletişim | Görkem Alüminyum",
                      "Görkem Alüminyum adres, telefon, WhatsApp ve yol tarifi. Karaçulha Mah. Atatürk Cad. No:58 Fethiye."),
}

kabuk = (KOK / "sayfalar" / "_kabuk.html").read_text(encoding="utf-8")
for dosya, (ad, baslik, aciklama) in SAYFALAR.items():
    govde = (KOK / "sayfalar" / f"{ad}.html").read_text(encoding="utf-8").rstrip()
    html = (kabuk.replace("{{BASLIK}}", baslik).replace("{{ACIKLAMA}}", aciklama)
                 .replace("{{AD}}", ad).replace("{{GOVDE}}", govde))
    (KOK / dosya).write_text(html, encoding="utf-8")
    print("yazıldı:", dosya)
