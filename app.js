(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const tl = n => n.toLocaleString('tr-TR') + ' ₺';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const urun = id => URUNLER.find(u => u.id === id);

  /* ---------- Kesit çizimleri ---------- */
  let gid = 0;
  const daire = r => `M${-r},0a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0z`;
  const dikd = (x, y, w, h) => `M${x},${y}h${w}v${h}h${-w}z`;
  const ydikd = (x, y, w, h, r) => `M${x + r},${y}h${w - 2 * r}a${r},${r} 0 0 1 ${r},${r}v${h - 2 * r}a${r},${r} 0 0 1 ${-r},${r}h${-(w - 2 * r)}a${r},${r} 0 0 1 ${-r},${-r}v${-(h - 2 * r)}a${r},${r} 0 0 1 ${r},${-r}z`;

  function sekil(s) {
    const { w, h, k } = s;
    switch (s.t) {
      case 'kutu':
        return { w, h, olcu: !s.ikon, d: (s.r ? ydikd(-w / 2, -h / 2, w, h, s.r) : dikd(-w / 2, -h / 2, w, h)) + (s.r ? ydikd(-w / 2 + k, -h / 2 + k, w - 2 * k, h - 2 * k, Math.max(s.r - k, 1)) : dikd(-w / 2 + k, -h / 2 + k, w - 2 * k, h - 2 * k)) };
      case 'boru':
        return { w, h: w, olcu: true, cap: true, d: daire(w / 2) + daire(w / 2 - k) };
      case 'L':
        return { w, h, olcu: !s.ikon, d: `M${-w / 2},${-h / 2}h${k}v${h - k}h${w - k}v${k}h${-w}z` };
      case 'U':
        return { w, h, olcu: !s.ikon, d: `M${-w / 2},${-h / 2}h${k}v${h - k}h${w - 2 * k}v${-(h - k)}h${k}v${h}h${-w}z` };
      case 'T':
        return { w, h, olcu: true, d: `M${-w / 2},${-h / 2}h${w}v${k}h${-(w - k) / 2}v${h - k}h${-k}v${-(h - k)}h${-(w - k) / 2}z` };
      case 'lama':
        return { w, h: k, olcu: true, d: dikd(-w / 2, -k / 2, w, k) };
      case 'lamel': {
        const b = w * 0.2;
        return { w, h: b + 4, olcu: true, yalnizEn: true, d: `M${-w / 2},${b / 2}q${w / 2},${-b * 1.6} ${w},0v4q${-w / 2},${-b * 1.6} ${-w},0z M${w / 2 - 1},${b / 2 + 4}h3v4h-6v-2h3z M${-w / 2 - 2},${b / 2 - 4}h3v6h-3z` };
      }
      case 'lambri': {
        let d = dikd(-100, -5, 200, 10) + dikd(100, -1.5, 8, 3) ;
        for (let i = 0; i < 9; i++) d += dikd(-98 + i * 21.9, -3.4, 20.3, 6.8);
        return { w: 208, h: 10, olcu: true, yalnizEn: true, enYazi: '200', d };
      }
      case 'kasa':
        return { w: 60, h: 50, olcu: true, d: 'M-30,-25h44v8h16v10h-6v32h-10v-4h-6v4h-22v-4h-6v4h-10z M-27,-22h38v20h-38z M-27,1h48v17h-48z' };
      case 'kanat':
        return { w: 60, h: 56, olcu: true, yalnizEn: true, d: 'M-30,-20h60v10h-8v38h-12v-4h-6v4h-18v-10h-8v-18h-8z M-27,-17h46v14h-46z M-19,0h38v13h-38z' };
      case 'orta':
        return { w: 60, h: 60, olcu: true, yalnizEn: true, d: 'M-30,-30h60v10h-10v40h10v10h-60v-10h10v-40h-10z M-17,-27h34v24h-34z M-17,0h34v27h-34z' };
      case 'dirsek':
        return { w: 80, h: 80, d: 'M-36,36v-26a46,46 0 0 1 46,-46h26v24h-26a22,22 0 0 0 -22,22v26z' };
      case 'flans':
        return { w: 80, h: 80, d: daire(38) + daire(14) + [[-24, -24], [24, -24], [-24, 24], [24, 24]].map(([x, y]) => `M${x - 4},${y}a4,4 0 1,0 8,0a4,4 0 1,0 -8,0z`).join('') };
      case 'kol':
        return { w: 80, h: 80, d: ydikd(-26, -34, 18, 68, 6) + 'M-12,-12h42a7,7 0 0 1 0,14h-42z' + 'M-19,-26a2,2 0 1,0 4,0a2,2 0 1,0 -4,0z M-19,26a2,2 0 1,0 4,0a2,2 0 1,0 -4,0z' };
      case 'mentese':
        return { w: 80, h: 84, d: dikd(-30, -30, 24, 60) + dikd(6, -30, 24, 60) + ydikd(-5, -38, 10, 76, 4) + [[-18, -18], [-18, 18], [18, -18], [18, 18]].map(([x, y]) => `M${x - 3},${y}a3,3 0 1,0 6,0a3,3 0 1,0 -6,0z`).join('') };
      case 'ispanyolet':
        return { w: 90, h: 90, d: dikd(-3, -45, 6, 90) + ydikd(-10, -14, 20, 28, 3) + 'M-4,0a4,4 0 1,0 8,0a4,4 0 1,0 -8,0z' + dikd(-6, -40, 12, 6) + dikd(-6, 34, 12, 6) };
      case 'fitil':
        return { w: 84, h: 84, d: daire(40) + daire(33) + daire(27) + daire(20) + daire(14) + daire(7) };
      case 'tul': {
        let d = '';
        for (let i = -36; i <= 36; i += 8) d += dikd(i - 0.7, -40, 1.4, 80) + dikd(-40, i - 0.7, 80, 1.4);
        return { w: 80, h: 80, nonzero: true, d: dikd(-40, -40, 80, 2) + dikd(-40, 38, 80, 2) + dikd(-40, -40, 2, 80) + dikd(38, -40, 2, 80) + d };
      }
      case 'plise': {
        let d = dikd(-34, -44, 6, 88) + dikd(28, -44, 6, 88) + dikd(-34, -44, 68, 4) + dikd(-34, 40, 68, 4);
        for (let i = 0; i < 7; i++) { const x = -24 + i * 7; d += `M${x},-40` + Array.from({ length: 10 }, (_, j) => `l${j % 2 ? -3 : 3},8`).join('') + 'h1.4' + Array.from({ length: 10 }, (_, j) => `l${j % 2 ? 3 : -3},-8`).reverse().join('') + 'z'; }
        return { w: 80, h: 90, nonzero: true, d };
      }
    }
    return { w: 10, h: 10, d: '' };
  }

  function kesit(u, renkId, buyuk) {
    const R = RENKLER[renkId] || RENKLER.eloksal;
    const g = sekil(u.s); if (u.s.ikon) g.olcu = false;
    const id = 'g' + (++gid);
    const alan = g.olcu ? 104 : 96;
    const sc = Math.min(alan / g.w, alan / g.h, 4.4);
    const cx = g.olcu && !g.yalnizEn ? 92 : 100, cy = g.olcu ? 90 : 100;
    const x0 = cx - (g.w * sc) / 2, x1 = cx + (g.w * sc) / 2, y0 = cy - (g.h * sc) / 2, y1 = cy + (g.h * sc) / 2;
    let olcu = '';
    if (g.olcu) {
      const yy = Math.min(y1 + 20, 176);
      const en = g.enYazi || (g.cap ? 'Ø' + u.s.w : String(g.w).replace('.', ','));
      olcu += `<g class="olcu"><path d="M${x0} ${yy}H${x1}M${x0} ${yy - 5}v10M${x1} ${yy - 5}v10"/><text x="${cx}" y="${yy + 15}" text-anchor="middle">${en}</text>`;
      if (!g.yalnizEn && !g.cap) {
        const xx = x1 + 16;
        olcu += `<path d="M${xx} ${y0}V${y1}M${xx - 5} ${y0}h10M${xx - 5} ${y1}h10"/><text x="${xx + 9}" y="${cy + 4}">${String(g.h).replace('.', ',')}</text>`;
      }
      olcu += '</g>';
    }
    return `<svg class="kesit${buyuk ? ' kesit-buyuk' : ''}" viewBox="0 0 200 200" aria-hidden="true">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${R.a}"/><stop offset="1" stop-color="${R.b}"/></linearGradient></defs>
      <path transform="translate(${cx} ${cy}) scale(${sc})" d="${g.d}" fill="url(#${id})" fill-rule="${g.nonzero ? 'nonzero' : 'evenodd'}" stroke="${R.k}" stroke-width="${0.9 / sc}" stroke-linejoin="round"/>
      ${olcu}</svg>`;
  }

  /* ---------- Ortak durum ---------- */
  const durum = { kat: 'hepsi', q: '', secim: {} };
  const norm = s => s.toLocaleLowerCase('tr-TR').replace(/×/g, 'x').replace(/\s+/g, ' ').trim();
  const katAd = id => KATEGORILER.find(k => k.id === id).ad;
  const waLink = m => `https://wa.me/${MAGAZA.whatsapp}?text=${encodeURIComponent(m)}`;

  const swatchlar = (u, secili, grup) => u.renk.length < 2 ? '' :
    `<div class="renkler" role="group" aria-label="Renk">${u.renk.map(r =>
      `<button type="button" class="renk" data-renk="${r}" data-u="${u.id}" data-grup="${grup}" aria-pressed="${r === secili}" title="${RENKLER[r].ad}" style="--c1:${RENKLER[r].a};--c2:${RENKLER[r].b}"><span class="sr">${RENKLER[r].ad}</span></button>`).join('')}</div>`;

  function kartCiz(u) {
    const r = durum.secim[u.id] || u.renk[0];
    return `<article class="kart" data-id="${u.id}">
      <button type="button" class="kart-cizim" data-detay="${u.id}" aria-label="${esc(u.ad)} detayını aç">
        ${u.one ? '<span class="rozet">Çok satan</span>' : ''}${kesit(u, r)}
      </button>
      <div class="kart-govde">
        <h3><button type="button" class="kart-ad" data-detay="${u.id}">${esc(u.ad)}</button></h3>
        <p class="kart-olcu">${esc(u.olcu)}</p>
        ${swatchlar(u, r, 'kart')}
        <p class="kart-renk">${RENKLER[r].ad}</p>
        <div class="kart-alt">
          <p class="fiyat"><b>${tl(u.fiyat)}</b><span>/ ${esc(u.birim)}</span></p>
          <button type="button" class="ekle" data-ekle="${u.id}" aria-label="${esc(u.ad)} sepete ekle">Sepete ekle</button>
        </div>
      </div>
    </article>`;
  }

  /* ---------- Sayfa kurulumları ---------- */
  function kategoriSatirlari(c) {
    $$('[data-kategoriler]', c).forEach(ul => {
      ul.innerHTML = KATEGORILER.map(k => {
        const n = URUNLER.filter(u => u.kat === k.id).length;
        return `<li><a class="satir-ic" href="katalog.html#${k.id}"><span class="ad">${k.ad}</span><span class="ornek">${k.ornek}</span><span class="say">${n} ürün</span></a><i class="cizgi" data-anim="cizgi"></i></li>`;
      }).join('');
    });
  }

  function katalogKur(c) {
    const el = { filtre: $('[data-filtre]', c), grid: $('[data-grid]', c), ara: $('[data-ara]', c), bos: $('[data-bos]', c), sonuc: $('[data-sonuc]', c) };
    const h = location.hash.slice(1);
    durum.kat = KATEGORILER.some(k => k.id === h) ? h : 'hepsi';
    durum.q = '';
    const say = id => URUNLER.filter(u => id === 'hepsi' || u.kat === id).length;
    el.filtre.innerHTML = [{ id: 'hepsi', ad: 'Tüm ürünler' }, ...KATEGORILER].map(k =>
      `<button type="button" class="cip" data-kat="${k.id}">${k.ad}<span>${say(k.id)}</span></button>`).join('');
    const ciz = () => {
      const q = norm(durum.q);
      const liste = URUNLER.filter(u => (durum.kat === 'hepsi' || u.kat === durum.kat) &&
        (!q || norm(`${u.ad} ${u.olcu} ${katAd(u.kat)} ${u.acik}`).includes(q)));
      el.grid.innerHTML = liste.map(kartCiz).join('');
      el.bos.hidden = liste.length > 0;
      el.sonuc.textContent = liste.length ? `${liste.length} ürün` : '';
      $$('.cip', el.filtre).forEach(b => b.setAttribute('aria-pressed', b.dataset.kat === durum.kat));
    };
    el.filtre.addEventListener('click', e => { const b = e.target.closest('.cip'); if (b) { durum.kat = b.dataset.kat; ciz(); } });
    el.ara.addEventListener('input', e => { durum.q = e.target.value; if (durum.q) durum.kat = 'hepsi'; ciz(); });
    $('[data-temizle]', c).addEventListener('click', () => { el.ara.value = ''; durum.q = ''; ciz(); el.ara.focus(); });
    c._hash = () => { const k = location.hash.slice(1); if (KATEGORILER.some(x => x.id === k)) { durum.kat = k; ciz(); } };
    ciz();
  }

  // Footer'daki firma adı: profil kalıptan çıkar gibi derinlik kazanır, imleci (dokunmatikte kaydırmayı) izler.
  const EXT_KAT = 16;
  function extKur(c) {
    $$('[data-ext]', c).forEach(e => {
      if (e._kuruldu) return; e._kuruldu = true;
      const ic = e.innerHTML; let h = '';
      for (let i = EXT_KAT; i >= 1; i--) h += `<span class="k" aria-hidden="true" style="--i:${i}">${ic}</span>`;
      e.innerHTML = h + `<span class="on" aria-hidden="true">${ic}</span>`;
    });
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let hx = 0.5, hy = 0.85, x = hx, y = hy, calisiyor = false, imlecli = false;
    const kare = () => {
      x += (hx - x) * 0.12; y += (hy - y) * 0.12;
      $$('[data-ext]').forEach(e => { e.style.setProperty('--dx', x.toFixed(3)); e.style.setProperty('--dy', y.toFixed(3)); });
      if (Math.abs(hx - x) + Math.abs(hy - y) > 0.004) requestAnimationFrame(kare); else calisiyor = false;
    };
    const kos = () => { if (!calisiyor) { calisiyor = true; requestAnimationFrame(kare); } };
    const gorunen = () => $$('[data-ext]').find(e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    const sinir = v => Math.max(-1, Math.min(1, v));
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const el = gorunen(); if (!el) return;
      imlecli = true;
      const r = el.getBoundingClientRect();
      hx = sinir((e.clientX - (r.left + r.width / 2)) / (innerWidth * 0.42));
      hy = sinir((e.clientY - (r.top + r.height / 2)) / (innerHeight * 0.42));
      kos();
    }, { passive: true });
    addEventListener('scroll', () => {
      if (imlecli) return;
      const el = gorunen(); if (!el) return;
      const r = el.getBoundingClientRect();
      const p = sinir(1 - (r.top + r.height / 2) / innerHeight);
      hx = -1 + p * 2.6; hx = sinir(hx); hy = 0.9;
      kos();
    }, { passive: true });
  }

  function sayfaKur(c) {
    $$('[data-yil]', c).forEach(e => e.textContent = new Date().getFullYear());
    $$('[data-wa]', c).forEach(a => a.href = waLink(a.dataset.wa));
    kategoriSatirlari(c);
    extKur(c);
    const one = $('[data-one-cikan]', c);
    if (one) one.innerHTML = URUNLER.filter(u => u.one).slice(0, 4).map(kartCiz).join('');
    if (c.dataset.namespace === 'katalog') katalogKur(c);
    const mf = $('[data-mesaj-form]', c);
    if (mf) {
      const a = $('[data-mesaj-gonder]', mf);
      const guncelle = () => { a.href = waLink(`Merhaba, web sitenizden yazıyorum.\n${mf.elements.ad.value ? 'Ad: ' + mf.elements.ad.value + '\n' : ''}${mf.elements.mesaj.value}`); };
      mf.addEventListener('input', guncelle);
      mf.addEventListener('submit', e => e.preventDefault());
      a.addEventListener('click', e => { if (!mf.elements.mesaj.value.trim()) { e.preventDefault(); mf.elements.mesaj.focus(); toast('Önce mesajınızı yazın'); } else guncelle(); });
      guncelle();
    }
  }

  /* ---------- Sepet ---------- */
  const ANAHTAR = 'gorkem-sepet-v1';
  let sepet = [];
  try { sepet = JSON.parse(localStorage.getItem(ANAHTAR) || '[]').filter(s => urun(s.id) && RENKLER[s.renk]); } catch (e) { sepet = []; }
  const kaydet = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(sepet)); } catch (e) { /* depolama kapalıysa sepet oturumda kalır */ } };

  let toastZ;
  function toast(m) {
    const t = $('#toast'); t.textContent = m; t.classList.add('acik');
    clearTimeout(toastZ); toastZ = setTimeout(() => t.classList.remove('acik'), 2200);
  }

  function ekle(id, renk, adet = 1) {
    const s = sepet.find(x => x.id === id && x.renk === renk);
    if (s) s.adet += adet; else sepet.push({ id, renk, adet });
    kaydet(); sepetCiz(true);
    toast(`Sepete eklendi: ${urun(id).ad}`);
  }

  const form = $('#siparisForm'), gonder = $('#siparisGonder');
  function siparisLink() {
    const f = new FormData(form);
    const satirlar = sepet.map(s => { const u = urun(s.id); return `• ${s.adet} × ${u.ad} (${RENKLER[s.renk].ad}, ${u.birim}): ${tl(u.fiyat * s.adet)}`; });
    const toplam = tl(sepet.reduce((a, s) => a + urun(s.id).fiyat * s.adet, 0));
    gonder.href = waLink(['Merhaba, web sitesinden sipariş vermek istiyorum.', '', ...satirlar, '', `Ara toplam: ${toplam}`, `Ad: ${f.get('ad') || ''}`, `Teslimat: ${f.get('teslim')}`, ...(f.get('not') ? [`Not: ${f.get('not')}`] : [])].join('\n'));
  }
  form.addEventListener('input', siparisLink);
  form.addEventListener('submit', e => e.preventDefault());
  gonder.addEventListener('click', e => {
    if (!form.elements.ad.value.trim()) { e.preventDefault(); form.elements.ad.focus(); toast('Sipariş için ad soyad ya da firma yazın'); return; }
    siparisLink();
  });

  function sepetCiz(ziplat) {
    const adet = sepet.reduce((a, s) => a + s.adet, 0);
    const toplam = tl(sepet.reduce((a, s) => a + urun(s.id).fiyat * s.adet, 0));
    $('#sepetAdet').textContent = adet;
    $('#sepetAc').classList.toggle('dolu', adet > 0);
    document.documentElement.classList.toggle('sepet-dolu', adet > 0);
    const alt = $('#altSepet'), altAdet = $('#altAdet');
    alt.tabIndex = adet > 0 ? 0 : -1; alt.setAttribute('aria-hidden', adet > 0 ? 'false' : 'true');
    alt.setAttribute('aria-label', `Sepeti aç: ${adet} ürün, ${toplam}`);
    altAdet.textContent = adet; $('#altToplam').textContent = toplam;
    if (ziplat) { altAdet.classList.remove('zipla'); void altAdet.offsetWidth; altAdet.classList.add('zipla'); }
    $('#sepetOzet').textContent = sepet.length ? `${sepet.length} kalem, ${adet} adet` : '';
    const liste = $('#sepetListe'), foot = $('#sepetFoot');
    if (!sepet.length) {
      liste.innerHTML = `<div class="sepet-bos"><p>Sepetiniz boş.</p><p class="muted">Katalogdan profil ekleyin, listeyi tek mesajla mağazaya gönderin.</p><a class="btn btn-ghost" href="katalog.html" data-kapat>Kataloğa git</a></div>`;
      form.hidden = true; foot.hidden = true; return;
    }
    form.hidden = false; foot.hidden = false;
    liste.innerHTML = sepet.map((s, i) => {
      const u = urun(s.id);
      return `<div class="satir">
        <div class="satir-cizim">${kesit({ s: { ...u.s, ikon: true } }, s.renk)}</div>
        <div class="satir-bilgi"><b>${esc(u.ad)}</b><span>${RENKLER[s.renk].ad}, ${esc(u.birim)}</span></div>
        <b class="satir-fiyat">${tl(u.fiyat * s.adet)}</b>
        <div class="satir-alt">
          <div class="adet"><button type="button" data-az="${i}" aria-label="Azalt">−</button><output>${s.adet}</output><button type="button" data-cok="${i}" aria-label="Artır">+</button></div>
          <span>× ${tl(u.fiyat)}</span>
          <button type="button" class="sil" data-sil="${i}" aria-label="${esc(u.ad)} sepetten çıkar">Çıkar</button>
        </div>
      </div>`;
    }).join('');
    $('#sepetToplam').textContent = toplam;
    siparisLink();
  }

  const sepetDlg = $('#sepet'), detayDlg = $('#detay');
  const dlgler = [sepetDlg, detayDlg];
  $('#sepetAc').addEventListener('click', () => sepetDlg.showModal());
  $('#altSepet').addEventListener('click', () => sepetDlg.showModal());
  dlgler.forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-kapat]')) d.close(); }));

  $('#sepetListe').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.az !== undefined) { const s = sepet[+b.dataset.az]; s.adet -= 1; if (s.adet < 1) sepet.splice(+b.dataset.az, 1); }
    else if (b.dataset.cok !== undefined) sepet[+b.dataset.cok].adet += 1;
    else if (b.dataset.sil !== undefined) sepet.splice(+b.dataset.sil, 1);
    else return;
    kaydet(); sepetCiz();
  });

  /* ---------- Ürün detayı ---------- */
  let dAdet = 1;
  function detayCiz(id) {
    const u = urun(id), r = durum.secim[id] || u.renk[0];
    $('#detayIcerik').innerHTML = `
      <div class="detay-cizim">${kesit(u, r, true)}</div>
      <div class="detay-bilgi">
        <p class="muted">${katAd(u.kat)}</p>
        <h2 id="detayAd">${esc(u.ad)}</h2>
        <p>${esc(u.acik)}</p>
        <dl class="ozellik">
          <div><dt>Ölçü</dt><dd>${esc(u.olcu)}</dd></div>
          <div><dt>Satış birimi</dt><dd>${esc(u.birim)}</dd></div>
          <div><dt>Renk</dt><dd>${RENKLER[r].ad}</dd></div>
        </dl>
        ${swatchlar(u, r, 'detay')}
        <div class="detay-al">
          <p class="fiyat fiyat-buyuk"><b>${tl(u.fiyat)}</b><span>/ ${esc(u.birim)}</span></p>
          <div class="adet"><button type="button" data-daz aria-label="Azalt">−</button><output>${dAdet}</output><button type="button" data-dcok aria-label="Artır">+</button></div>
          <button type="button" class="btn btn-primary" data-dekle="${u.id}">Sepete ekle</button>
        </div>
      </div>`;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.detay) { dAdet = 1; detayCiz(b.dataset.detay); detayDlg.dataset.id = b.dataset.detay; detayDlg.showModal(); }
    else if (b.dataset.ekle) ekle(b.dataset.ekle, durum.secim[b.dataset.ekle] || urun(b.dataset.ekle).renk[0]);
    else if (b.dataset.renk) {
      durum.secim[b.dataset.u] = b.dataset.renk;
      if (b.dataset.grup === 'detay') detayCiz(b.dataset.u);
      $$(`.kart[data-id="${b.dataset.u}"]`).forEach(k => { k.outerHTML = kartCiz(urun(b.dataset.u)); });
    }
    else if (b.dataset.daz !== undefined) { dAdet = Math.max(1, dAdet - 1); detayCiz(detayDlg.dataset.id); }
    else if (b.dataset.dcok !== undefined) { dAdet += 1; detayCiz(detayDlg.dataset.id); }
    else if (b.dataset.dekle) { ekle(b.dataset.dekle, durum.secim[b.dataset.dekle] || urun(b.dataset.dekle).renk[0], dAdet); detayDlg.close(); }
  });

  /* ---------- Sayfa geçişi ve giriş animasyonu ---------- */
  const G = window.gsap;
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animVar = !!(G && window.CustomEase && window.SplitText) && !azHareket;
  let gecisEase = 'power3.inOut';
  if (animVar) {
    G.registerPlugin(CustomEase, SplitText);
    if (window.ScrollTrigger) G.registerPlugin(ScrollTrigger);
    gecisEase = CustomEase.create('sayfaGecis', 'M0,0 C0.38,0.05 0.48,0.58 0.65,0.82 0.82,1 1,1 1,1');
  }

  // Başlık harfleri alttan dönerek yükselir, metin satırları ve ince çizgiler arkasından gelir.
  function giris(c, gecikme = 0) {
    if (!animVar) return;
    const h = $('h1', c);
    const zaman = G.timeline({ defaults: { force3D: true } });
    if (h) {
      const s = new SplitText(h, { type: 'words,chars', wordsClass: 'kelime' });
      G.set(s.chars, { yPercent: 110, rotateX: 60 });
      zaman.to(s.chars, { yPercent: 0, rotateX: 0, duration: 1.5, stagger: { amount: 0.5 }, ease: 'expo.out', onComplete: () => s.revert() }, gecikme);
    }
    const ps = $$('[data-anim="satir"]', c);
    if (ps.length) {
      const p = new SplitText(ps, { type: 'lines', mask: 'lines' });
      G.set(p.lines, { yPercent: 100 });
      zaman.to(p.lines, { yPercent: 0, duration: 1.3, stagger: { amount: 0.12 }, ease: 'power3.out', onComplete: () => p.revert() }, gecikme + 0.2);
    }
    const cz = $$('[data-anim="cizgi"]', c);
    if (cz.length) {
      G.set(cz, { scaleX: 0, transformOrigin: '0 50%' });
      zaman.to(cz, { scaleX: 1, duration: 1, stagger: { amount: 0.35 }, ease: 'power2.inOut', clearProps: 'transform' }, gecikme);
    }
  }

  // Açılış: monogram ortada kurulur, firma adı içinden açılır, logo header'daki yerine
  // oturur ve aynı akışta sayfa içeriği gelir.
  function acilis(c) {
    const kok = document.documentElement;
    const kat = $('#acilis'), marka = $('#acilisMarka'), hedef = $('.header .brand');
    const bitir = () => { kok.classList.remove('acilis-var'); if (kat) kat.remove(); };
    if (!animVar || !kat || !hedef || !kok.classList.contains('acilis-var')) { bitir(); giris(c, 0.1); return; }

    const dur = e => e.preventDefault();
    const tus = e => { if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'End', 'Home'].includes(e.key)) e.preventDefault(); };
    addEventListener('wheel', dur, { passive: false }); addEventListener('touchmove', dur, { passive: false }); addEventListener('keydown', tus);
    const serbest = () => { removeEventListener('wheel', dur); removeEventListener('touchmove', dur); removeEventListener('keydown', tus); };

    const baslat = () => {
      const r = hedef.getBoundingClientRect();
      const isaret = $('.brand-mark', marka), satirlar = $$('.am-sat > span', marka);
      const mw = isaret.getBoundingClientRect().width || 34;
      const vw = innerWidth, vh = innerHeight;
      const S = Math.max(1.6, Math.min(3.2, Math.min(vw * 0.64, 430) / r.width));
      const y0 = vh / 2 - r.top - (r.height * S) / 2;
      const xIsaret = vw / 2 - r.left - (mw * S) / 2;
      const xTam = vw / 2 - r.left - (r.width * S) / 2;
      const ust = $$('.header-in > :not(.brand)').filter(e => getComputedStyle(e).display !== 'none');

      G.set(marka, { left: r.left, top: r.top, x: xIsaret, y: y0, scale: S, visibility: 'visible' });
      G.set(satirlar, { xPercent: -104 });
      G.set($('.am-cerceve', marka), { clipPath: 'inset(100% 0% 0% 0%)' });
      G.set($('.am-ic', marka), { opacity: 0, x: -5, y: -5 });
      G.set(ust, { opacity: 0, y: -10 });

      const T = 2.05; // logonun yerine gitmeye başladığı an
      G.timeline({ defaults: { force3D: 'auto' }, onComplete: () => {
        G.set(ust, { clearProps: 'opacity,transform' });
        bitir(); serbest();
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      } })
        .to($('.am-cerceve', marka), { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' }, 0.1)
        .to($('.am-ic', marka), { opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power3.out' }, 0.5)
        .to(marka, { x: xTam, duration: 1.15, ease: 'expo.inOut' }, 0.8)
        .to(satirlar, { xPercent: 0, duration: 1.05, stagger: 0.09, ease: 'expo.out' }, 1.05)
        .to(marka, { x: 0, y: 0, scale: 1, duration: 1.25, ease: gecisEase }, T)
        .to($('#acilisZemin'), { opacity: 0, duration: 0.95, ease: 'power2.inOut' }, T + 0.3)
        .to(ust, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out' }, T + 0.75);
      giris(c, T + 0.45);
    };
    const hazir = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]) : Promise.resolve();
    hazir.then(baslat);
  }

  // Bölüm başlıkları kaydırdıkça harf harf kurulur.
  // Açık zeminde harfler öne doğru dönerek gelir, koyu bantlarda uzayıp oturarak yükselir.
  function kaydirmaYazi(c) {
    if (!animVar || !window.ScrollTrigger) return;
    c._st = [];
    $$('h2', c).forEach(h => {
      if (h.closest('.mesaj-form')) return;
      const s = new SplitText(h, { type: 'words,chars', wordsClass: 'kelime2' });
      const koyu = !!h.closest('.bolum-koyu, .toptan, .ozg');
      let t;
      if (koyu) {
        t = G.fromTo(s.chars,
          { willChange: 'opacity, transform', opacity: 0, yPercent: 120, scaleY: 2.3, scaleX: 0.7, transformOrigin: '50% 0%' },
          { ease: 'back.inOut(2)', opacity: 1, yPercent: 0, scaleY: 1, scaleX: 1, stagger: 0.03,
            scrollTrigger: { trigger: h, start: 'top bottom', end: 'clamp(top 58%)', scrub: true } });
      } else {
        G.set(s.words, { perspective: 2000 });
        t = G.fromTo(s.chars,
          { willChange: 'opacity, transform', opacity: 0, rotationX: -90, yPercent: 50 },
          { ease: 'power1.inOut', opacity: 1, rotationX: 0, yPercent: 0, stagger: { each: 0.03, from: 0 },
            scrollTrigger: { trigger: h, start: 'top bottom', end: 'clamp(top 62%)', scrub: 0.9 } });
      }
      c._st.push(t.scrollTrigger);
    });
  }
  const kaydirmaTemizle = c => (c._st || []).forEach(t => t.kill());

  /* ---------- Açılır menü ----------
     Düğme köşeden büyüyerek panele dönüşür; etiket Menü'den Kapat'a kayar,
     bağlantılar alttan dönerek sırayla yerine oturur. Kapatınca aynı zaman çizelgesi geri oynar. */
  const menuBtn = $('#menuAc'), menuPanel = $('#menuPanel'), menuNav = $('#menuNav'), menuKaydir = $('#menuKaydir'), menuPerde = $('#menuPerde'), acilir = $('#acilir');
  let menuAcik = false, menuTl = null;
  $$('[data-wa]', acilir).forEach(a => a.href = waLink(a.dataset.wa));

  function menuOlcu() {
    const r = menuBtn.getBoundingClientRect(), bosluk = 8;
    return {
      width: Math.min(480, window.innerWidth - bosluk * 2),
      height: Math.min(650, window.innerHeight - bosluk * 2),
      top: -(r.top - bosluk),
      right: -(window.innerWidth - r.right - bosluk),
    };
  }
  function menuKapandi() {
    menuNav.classList.remove('acik'); menuNav.inert = true; menuPerde.hidden = true;
    G && G.set(menuPanel, { clearProps: 'width,height,top,right' });
    acilir.classList.remove('acik');
  }
  function menuAc() {
    if (menuAcik) return;
    menuAcik = true;
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Menüyü kapat');
    menuPerde.hidden = false; menuNav.inert = false; acilir.classList.add('acik');
    const olcu = menuOlcu();
    if (!G || azHareket) {
      Object.assign(menuPanel.style, { width: olcu.width + 'px', height: olcu.height + 'px', top: olcu.top + 'px', right: olcu.right + 'px' });
      menuKaydir.style.top = '-100%'; menuNav.classList.add('acik');
      return;
    }
    const linkler = $$('.acilir-link', menuNav), altlar = $$('.acilir-alt-link', menuNav);
    if (menuTl) menuTl.kill();
    menuTl = G.timeline({ defaults: { ease: 'power3.inOut' }, onReverseComplete: menuKapandi });
    menuTl.to(menuPanel, { ...olcu, duration: 0.75 })
      .to(menuKaydir, { top: '-100%', duration: 0.5 }, 0)
      .add(() => menuNav.classList.add('acik'), 0.2)
      .set(linkler, { opacity: 0, rotateX: 90, y: 80, x: -20, transformPerspective: 300, transformOrigin: 'bottom' }, 0)
      .to(linkler, { opacity: 1, rotateX: 0, y: 0, x: 0, duration: 0.65, ease: 'back.out(1.2)', stagger: 0.1 }, 0.5)
      .set(altlar, { opacity: 0, y: 20 }, 0)
      .to(altlar, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.1 }, 0.75);
  }
  function menuKapat() {
    if (!menuAcik) return;
    menuAcik = false;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Menüyü aç');
    if (!G || azHareket || !menuTl) { menuKaydir.style.top = ''; menuPanel.removeAttribute('style'); menuKapandi(); return; }
    menuTl.timeScale(1.35).reverse();
  }
  menuBtn.addEventListener('click', () => (menuAcik ? menuKapat() : menuAc()));
  menuPerde.addEventListener('click', menuKapat);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuAcik) { menuKapat(); menuBtn.focus(); } });
  window.addEventListener('resize', () => { if (menuAcik && window.innerWidth > 1100) menuKapat(); });

  const sahne = $('[data-transition="wrapper"]');
  const dosya = u => { const p = new URL(u, location.href).pathname.split('/').pop(); return p || 'index.html'; };
  let suAnki = dosya(location.href), mesgul = false;

  function navGuncelle() {
    $$('.nav a, .acilir-link').forEach(a => { if (dosya(a.href) === suAnki) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }

  async function git(url, gecmiseYaz) {
    if (mesgul) return;
    mesgul = true;
    try {
      const yanit = await fetch(url, { credentials: 'same-origin' });
      if (!yanit.ok) throw new Error('sayfa yüklenemedi');
      const belge = new DOMParser().parseFromString(await yanit.text(), 'text/html');
      const kaynak = $('[data-transition="container"]', belge);
      if (!kaynak) throw new Error('kapsayıcı yok');
      const eski = $('[data-transition="container"]', sahne);
      const yeni = document.importNode(kaynak, true);
      if (gecmiseYaz) { try { history.pushState({}, '', url); } catch (e) { /* gömülü önizlemede adres değişmez */ } }
      suAnki = dosya(url);
      sahne.appendChild(yeni);
      document.title = belge.title;
      sayfaKur(yeni);
      kaydirmaYazi(yeni);
      navGuncelle();

      kaydirmaTemizle(eski);
      if (!animVar) {
        eski.remove(); window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        // Yeni sayfa alttan yukarı açılır; eski sayfa küçülüp soluklaşarak yukarı çekilir.
        G.set(yeni, { clipPath: 'inset(100% 0% 0% 0%)', position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', overflow: 'hidden', zIndex: 10 });
        G.set(eski, { transformOrigin: `50% ${window.scrollY + window.innerHeight / 2}px` });
        const zaman = G.timeline();
        zaman.to(eski, { y: '-30vh', opacity: 0.4, scale: 0.8, duration: 0.7, force3D: true, ease: gecisEase }, 0)
             .to(yeni, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, force3D: true, ease: gecisEase }, 0);
        giris(yeni, 0.3);
        await zaman;
        eski.remove();
        window.scrollTo({ top: 0, behavior: 'instant' });
        G.set(yeni, { clearProps: 'clipPath,position,top,left,width,height,overflow,zIndex,transform' });
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }
      $('#icerik', yeni).setAttribute('tabindex', '-1');
    } catch (e) {
      location.href = url; // geçiş kurulamazsa normal sayfa yüklemesi
    } finally {
      mesgul = false;
    }
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target || a.hasAttribute('download') || a.origin !== location.origin) return;
    const yol = a.pathname.split('/').pop();
    if (yol && !yol.endsWith('.html')) return;
    dlgler.forEach(d => d.open && d.close());
    menuKapat();
    if (dosya(a.href) === suAnki) {
      if (a.hash) return; // aynı sayfada çapa: tarayıcıya bırak
      e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
    }
    e.preventDefault();
    git(a.href, true);
  });
  document.addEventListener('click', e => { if (e.target.closest('[data-basa]')) window.scrollTo({ top: 0, behavior: azHareket ? 'auto' : 'smooth' }); });
  window.addEventListener('popstate', () => { if (dosya(location.href) !== suAnki) git(location.href, false); });
  window.addEventListener('hashchange', () => { const c = $('[data-transition="container"]', sahne); if (c && c._hash) c._hash(); });

  /* ---------- Başlat ---------- */
  const ilk = $('[data-transition="container"]', sahne);
  sayfaKur(ilk); sepetCiz(); navGuncelle(); kaydirmaYazi(ilk);
  acilis(ilk);
  if (animVar && window.ScrollTrigger && document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
