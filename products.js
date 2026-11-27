// Mağaza ayarları: numara ve fiyatlar müşteri onayıyla güncellenecek.
const MAGAZA = {
  ad: 'Görkem Alüminyum',
  whatsapp: '905325982872', // DOĞRULANACAK: firmanın eski X profilindeki GSM
  telefon: '+902526464647',
};

const RENKLER = {
  eloksal:  { ad: 'Mat eloksal',        a: '#E3E6E8', b: '#A7AEB3', k: '#7F878D' },
  beyaz:    { ad: 'Beyaz RAL 9016',     a: '#FFFFFF', b: '#DADDDD', k: '#A9AEB0' },
  antrasit: { ad: 'Antrasit RAL 7016',  a: '#59626A', b: '#343B40', k: '#22272B' },
  bronz:    { ad: 'Bronz eloksal',      a: '#A98A63', b: '#6F5538', k: '#4E3B26' },
  siyah:    { ad: 'Siyah RAL 9005',     a: '#474C50', b: '#1D2022', k: '#0E1011' },
  mese:     { ad: 'Altın meşe',         a: '#C89A63', b: '#946537', k: '#6B4622' },
  ceviz:    { ad: 'Ceviz',              a: '#8A5F3F', b: '#5B3B24', k: '#3C2515' },
};

const KATEGORILER = [
  { id: 'profil',   ad: 'Alüminyum profil',    ornek: 'Kutu, köşebent, U, T, lama, boru' },
  { id: 'dograma',  ad: 'Doğrama serileri',    ornek: 'C 60 kasa, kanat, orta kayıt' },
  { id: 'kupeste',  ad: 'Küpeşte ve korkuluk', ornek: 'El bandı, cam U profili, dirsek, flanş' },
  { id: 'sineklik', ad: 'Sineklik',            ornek: 'Kasa profili, plise takım, tül' },
  { id: 'panjur',   ad: 'Panjur ve kepenk',    ornek: 'Lamel, yan ray' },
  { id: 'lambri',   ad: 'PVC lambri',          ornek: 'Tavan, duvar, köşe çıtası' },
  { id: 'aksesuar', ad: 'Aksesuar',            ornek: 'İspanyolet, kol, menteşe, fitil' },
];

const STD = ['eloksal', 'beyaz', 'antrasit', 'bronz'];
const STD5 = ['eloksal', 'beyaz', 'antrasit', 'bronz', 'siyah'];

// s: kesit tanımı (ölçüler mm). fiyat: ₺, KDV dahil, tanıtım amaçlı.
const URUNLER = [
  // Alüminyum profil
  { id: 'kutu-20', kat: 'profil', ad: 'Kare kutu profil 20×20', olcu: '20×20 mm, et 1,2 mm', birim: '6 m boy', fiyat: 520, renk: STD5, s: { t: 'kutu', w: 20, h: 20, k: 1.6 }, acik: 'Sineklik kasası, hafif çerçeve ve dekoratif işler için ince kutu profil.' },
  { id: 'kutu-30', kat: 'profil', ad: 'Kare kutu profil 30×30', olcu: '30×30 mm, et 1,4 mm', birim: '6 m boy', fiyat: 890, renk: STD5, s: { t: 'kutu', w: 30, h: 30, k: 1.8 }, acik: 'Korkuluk dikmesi, pergola ara kaydı ve raf sistemlerinde en çok tercih edilen ölçü.' },
  { id: 'kutu-40', kat: 'profil', ad: 'Kare kutu profil 40×40', olcu: '40×40 mm, et 1,5 mm', birim: '6 m boy', fiyat: 1340, renk: STD5, s: { t: 'kutu', w: 40, h: 40, k: 2 }, acik: 'Taşıyıcı çerçeve, korkuluk dikmesi ve bahçe kapısı için genel amaçlı kutu profil.', one: true },
  { id: 'kutu-40-20', kat: 'profil', ad: 'Dikdörtgen kutu profil 40×20', olcu: '40×20 mm, et 1,4 mm', birim: '6 m boy', fiyat: 940, renk: STD5, s: { t: 'kutu', w: 40, h: 20, k: 1.8 }, acik: 'Kapı kanadı, ara kayıt ve yatay korkuluk çıtaları için.' },
  { id: 'kutu-60-40', kat: 'profil', ad: 'Dikdörtgen kutu profil 60×40', olcu: '60×40 mm, et 2 mm', birim: '6 m boy', fiyat: 2180, renk: STD5, s: { t: 'kutu', w: 60, h: 40, k: 2.4 }, acik: 'Pergola kirişi, sundurma ve ağır çerçeveler için kalın etli profil.' },
  { id: 'kosebent-30', kat: 'profil', ad: 'Eşkenar köşebent 30×30', olcu: '30×30 mm, et 2 mm', birim: '6 m boy', fiyat: 610, renk: STD, s: { t: 'L', w: 30, h: 30, k: 2.4 }, acik: 'Köşe dönüşü, bitiş ve takviye işleri için L profil.' },
  { id: 'u-20', kat: 'profil', ad: 'U profil 20×20', olcu: '20×20 mm, et 1,5 mm', birim: '6 m boy', fiyat: 480, renk: STD, s: { t: 'U', w: 20, h: 20, k: 1.8 }, acik: 'Cam ve panel yuvası, kenar bitişi ve ray uygulamaları için.' },
  { id: 't-30', kat: 'profil', ad: 'T profil 30×30', olcu: '30×30 mm, et 2 mm', birim: '6 m boy', fiyat: 640, renk: STD, s: { t: 'T', w: 30, h: 30, k: 2.4 }, acik: 'Bölme, birleşim kapatma ve asma tavan taşıyıcısı.' },
  { id: 'lama-40', kat: 'profil', ad: 'Lama 40×3', olcu: '40×3 mm', birim: '6 m boy', fiyat: 560, renk: STD, s: { t: 'lama', w: 40, k: 3 }, acik: 'Bağlantı, takviye ve dekoratif çıta işleri için düz lama.' },
  { id: 'boru-25', kat: 'profil', ad: 'Yuvarlak boru Ø25', olcu: 'Ø25 mm, et 1,5 mm', birim: '6 m boy', fiyat: 590, renk: STD5, s: { t: 'boru', w: 25, k: 1.8 }, acik: 'Korkuluk ara çubuğu, perde ve askı sistemleri.' },

  // Doğrama
  { id: 'c60-kasa', kat: 'dograma', ad: 'C 60 serisi kasa profili', olcu: '60 mm seri', birim: '6 m boy', fiyat: 2650, renk: STD, s: { t: 'kasa' }, acik: 'C 60 serisi kapı ve pencere doğramaları için kasa profili.', one: true },
  { id: 'c60-kanat', kat: 'dograma', ad: 'C 60 serisi kanat profili', olcu: '60 mm seri', birim: '6 m boy', fiyat: 2890, renk: STD, s: { t: 'kanat' }, acik: 'C 60 serisi açılır kanatlar için, conta kanallı kanat profili.' },
  { id: 'c60-orta', kat: 'dograma', ad: 'C 60 serisi orta kayıt', olcu: '60 mm seri', birim: '6 m boy', fiyat: 3120, renk: STD, s: { t: 'orta' }, acik: 'Çift kanat ve sabit bölmeli doğramalar için orta kayıt profili.' },

  // Küpeşte
  { id: 'kupeste-50', kat: 'kupeste', ad: 'Yuvarlak küpeşte Ø50', olcu: 'Ø50 mm, et 1,5 mm', birim: '6 m boy', fiyat: 1560, renk: STD5, s: { t: 'boru', w: 50, k: 2.2 }, acik: 'Merdiven ve balkon korkuluğu için yuvarlak el bandı.', one: true },
  { id: 'kupeste-kare', kat: 'kupeste', ad: 'Kare küpeşte 40×40', olcu: '40×40 mm, köşe radyuslu', birim: '6 m boy', fiyat: 1480, renk: STD5, s: { t: 'kutu', w: 40, h: 40, k: 2.2, r: 6 }, acik: 'Modern cepheler için köşeleri yumuşatılmış kare el bandı.' },
  { id: 'cam-u', kat: 'kupeste', ad: 'Camlı korkuluk U profili', olcu: '8+8 lamine cam için', birim: '6 m boy', fiyat: 4350, renk: ['eloksal', 'antrasit', 'siyah'], s: { t: 'U', w: 46, h: 62, k: 9 }, acik: 'Dikmesiz cam korkuluk sistemleri için zemin U profili.' },
  { id: 'dirsek-50', kat: 'kupeste', ad: 'Küpeşte dirseği Ø50', olcu: '90°, Ø50 mm', birim: 'adet', fiyat: 145, renk: STD5, s: { t: 'dirsek' }, acik: 'Yuvarlak küpeşte köşe dönüşleri için geçme dirsek.' },
  { id: 'flans', kat: 'kupeste', ad: 'Dikme flanşı', olcu: 'Ø100 mm taban', birim: 'adet', fiyat: 120, renk: STD5, s: { t: 'flans' }, acik: 'Korkuluk dikmesini zemine sabitlemek için dört delikli taban flanşı.' },

  // Sineklik
  { id: 'sineklik-kasa', kat: 'sineklik', ad: 'Sürme sineklik kasa profili', olcu: '25×10 mm', birim: '6 m boy', fiyat: 390, renk: ['beyaz', 'antrasit', 'bronz'], s: { t: 'U', w: 25, h: 10, k: 1.6 }, acik: 'Sürme ve sabit sineklik kasaları için hafif profil.' },
  { id: 'plise', kat: 'sineklik', ad: 'Plise sineklik takımı', olcu: '100×220 cm kapıya kadar', birim: 'takım', fiyat: 2450, renk: ['beyaz', 'antrasit', 'bronz'], s: { t: 'plise' }, acik: 'Kapılar için akordeon tüllü plise sineklik, profilleri ve aksesuarlarıyla takım halinde.', one: true },
  { id: 'tul', kat: 'sineklik', ad: 'Fiberglas sineklik tülü', olcu: '120 cm en', birim: 'metre', fiyat: 85, renk: ['antrasit', 'eloksal'], s: { t: 'tul' }, acik: 'Yanmaz fiberglas tül, metre ile satılır.' },
  { id: 'kose-takoz', kat: 'sineklik', ad: 'Sineklik köşe takozu', olcu: '25×10 kasa için', birim: '4\'lü paket', fiyat: 40, renk: ['beyaz', 'antrasit', 'bronz'], s: { t: 'L', w: 30, h: 30, k: 9, ikon: true }, acik: 'Sineklik kasası köşe birleşimleri için plastik takoz.' },

  // Panjur
  { id: 'lamel-39', kat: 'panjur', ad: 'Panjur lameli 39 mm', olcu: '39 mm, poliüretan dolgulu', birim: '6 m boy', fiyat: 360, renk: ['beyaz', 'antrasit', 'bronz', 'mese'], s: { t: 'lamel', w: 39 }, acik: 'Pencere panjurları için dolgulu alüminyum lamel.' },
  { id: 'lamel-55', kat: 'panjur', ad: 'Kepenk lameli 55 mm', olcu: '55 mm, poliüretan dolgulu', birim: '6 m boy', fiyat: 540, renk: ['beyaz', 'antrasit', 'bronz', 'mese'], s: { t: 'lamel', w: 55 }, acik: 'Dükkân ve garaj kepenkleri için geniş lamel.' },
  { id: 'yan-ray', kat: 'panjur', ad: 'Panjur yan rayı', olcu: '53×22 mm, fırçalı', birim: '6 m boy', fiyat: 720, renk: ['beyaz', 'antrasit', 'bronz'], s: { t: 'U', w: 22, h: 53, k: 2 }, acik: 'Lamelin içinde çalıştığı fırça kanallı dikey ray.' },

  // Lambri
  { id: 'lambri-beyaz', kat: 'lambri', ad: 'PVC tavan lambrisi 20 cm', olcu: '20 cm en, 6 m boy', birim: 'm²', fiyat: 310, renk: ['beyaz'], s: { t: 'lambri' }, acik: 'Banyo, balkon ve saçak altı için geçmeli PVC tavan lambrisi.', one: true },
  { id: 'lambri-ahsap', kat: 'lambri', ad: 'PVC duvar lambrisi, ahşap desen', olcu: '20 cm en, 6 m boy', birim: 'm²', fiyat: 395, renk: ['mese', 'ceviz'], s: { t: 'lambri' }, acik: 'Saçak altı ve duvar kaplaması için ahşap görünümlü lambri.' },
  { id: 'lambri-cita', kat: 'lambri', ad: 'Lambri köşe çıtası', olcu: '30×30 mm', birim: '6 m boy', fiyat: 130, renk: ['beyaz', 'mese', 'ceviz'], s: { t: 'L', w: 30, h: 30, k: 2 }, acik: 'Lambri bitiş ve köşe dönüşleri için PVC çıta.' },

  // Aksesuar
  { id: 'ispanyolet', kat: 'aksesuar', ad: 'İspanyolet', olcu: '1200 mm, tek açılım', birim: 'adet', fiyat: 380, renk: ['eloksal'], s: { t: 'ispanyolet' }, acik: 'Açılır kanatlar için kilitleme mekanizması.' },
  { id: 'isp-karsilik', kat: 'aksesuar', ad: 'İspanyolet karşılığı', olcu: 'C 60 seri uyumlu', birim: 'adet', fiyat: 35, renk: ['eloksal'], s: { t: 'U', w: 34, h: 16, k: 5, ikon: true }, acik: 'İspanyolet kilit pimlerinin oturduğu kasa karşılığı.' },
  { id: 'pencere-kolu', kat: 'aksesuar', ad: 'Pencere kolu', olcu: 'Standart 43 mm aks', birim: 'adet', fiyat: 165, renk: ['beyaz', 'antrasit', 'eloksal', 'siyah'], s: { t: 'kol' }, acik: 'Alüminyum ve PVC pencereler için kol.' },
  { id: 'mentese', kat: 'aksesuar', ad: 'Kapı menteşesi', olcu: '3 kanatlı, 120 kg', birim: 'adet', fiyat: 290, renk: ['beyaz', 'antrasit', 'eloksal', 'siyah'], s: { t: 'mentese' }, acik: 'Alüminyum kapılar için ayarlı menteşe.' },
  { id: 'fitil', kat: 'aksesuar', ad: 'EPDM conta fitili', olcu: 'Kasa ve kanat için', birim: 'metre', fiyat: 22, renk: ['siyah'], s: { t: 'fitil' }, acik: 'Doğrama yalıtımı için EPDM fitil, metre ile satılır.' },
];
