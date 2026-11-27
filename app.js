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

  /* ---------- Katalog ---------- */
  const durum = { kat: 'hepsi', q: '', secim: {} };
  const grid = $('#grid'), filtre = $('#filtre');
  const norm = s => s.toLocaleLowerCase('tr-TR').replace(/×/g, 'x').replace(/\s+/g, ' ').trim();

  function filtreCiz() {
    const say = id => URUNLER.filter(u => id === 'hepsi' || u.kat === id).length;
    filtre.innerHTML = [{ id: 'hepsi', ad: 'Tüm ürünler' }, ...KATEGORILER].map(k =>
      `<button type="button" class="cip" data-kat="${k.id}" aria-pressed="${durum.kat === k.id}">${k.ad}<span>${say(k.id)}</span></button>`).join('');
  }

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

  function katalogCiz() {
    const q = norm(durum.q);
    const liste = URUNLER.filter(u => (durum.kat === 'hepsi' || u.kat === durum.kat) &&
      (!q || norm(`${u.ad} ${u.olcu} ${KATEGORILER.find(k => k.id === u.kat).ad} ${u.acik}`).includes(q)));
    grid.innerHTML = liste.map(kartCiz).join('');
    $('#bos').hidden = liste.length > 0;
    $('#sonucBilgi').textContent = liste.length ? `${liste.length} ürün` : '';
    $$('.cip', filtre).forEach(c => c.setAttribute('aria-pressed', c.dataset.kat === durum.kat));
  }

  filtre.addEventListener('click', e => {
    const c = e.target.closest('.cip'); if (!c) return;
    durum.kat = c.dataset.kat; katalogCiz();
  });
  $('#ara').addEventListener('input', e => { durum.q = e.target.value; if (durum.q) durum.kat = 'hepsi'; katalogCiz(); });
  $('#aramaTemizle').addEventListener('click', () => { $('#ara').value = ''; durum.q = ''; katalogCiz(); $('#ara').focus(); });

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
    kaydet(); sepetCiz();
    toast(`Sepete eklendi: ${urun(id).ad}`);
  }

  function sepetCiz() {
    const adet = sepet.reduce((a, s) => a + s.adet, 0);
    $('#sepetAdet').textContent = adet;
    $('#sepetAc').classList.toggle('dolu', adet > 0);
    const liste = $('#sepetListe'), form = $('#siparisForm');
    if (!sepet.length) {
      liste.innerHTML = `<div class="sepet-bos"><p>Sepetiniz boş.</p><p class="muted">Katalogdan profil ekleyin, listeyi tek mesajla mağazaya gönderin.</p><button type="button" class="btn btn-ghost" data-kapat>Kataloğa dön</button></div>`;
      form.hidden = true; return;
    }
    form.hidden = false;
    liste.innerHTML = sepet.map((s, i) => {
      const u = urun(s.id);
      return `<div class="satir">
        <div class="satir-cizim">${kesit({ s: { ...u.s, ikon: true } }, s.renk)}</div>
        <div class="satir-bilgi">
          <b>${esc(u.ad)}</b>
          <span class="muted">${RENKLER[s.renk].ad}, ${esc(u.birim)}</span>
          <div class="satir-alt">
            <div class="adet"><button type="button" data-az="${i}" aria-label="Azalt">−</button><output>${s.adet}</output><button type="button" data-cok="${i}" aria-label="Artır">+</button></div>
            <b>${tl(u.fiyat * s.adet)}</b>
          </div>
        </div>
        <button type="button" class="sil" data-sil="${i}" aria-label="${esc(u.ad)} sepetten çıkar">×</button>
      </div>`;
    }).join('');
    $('#sepetToplam').textContent = tl(sepet.reduce((a, s) => a + urun(s.id).fiyat * s.adet, 0));
    siparisLink();
  }

  const sepetDlg = $('#sepet'), detayDlg = $('#detay');
  $('#sepetAc').addEventListener('click', () => sepetDlg.showModal());
  [sepetDlg, detayDlg].forEach(d => d.addEventListener('click', e => {
    if (e.target === d || e.target.closest('[data-kapat]')) d.close();
  }));

  $('#sepetListe').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.az !== undefined) { const s = sepet[+b.dataset.az]; s.adet -= 1; if (s.adet < 1) sepet.splice(+b.dataset.az, 1); }
    else if (b.dataset.cok !== undefined) sepet[+b.dataset.cok].adet += 1;
    else if (b.dataset.sil !== undefined) sepet.splice(+b.dataset.sil, 1);
    else return;
    kaydet(); sepetCiz();
  });

  const waLink = m => `https://wa.me/${MAGAZA.whatsapp}?text=${encodeURIComponent(m)}`;
  $('#toptanWa').href = waLink('Merhaba, toptan fiyat almak istiyorum. Metraj listem:');

  const form = $('#siparisForm'), gonder = $('#siparisGonder');
  function siparisLink() {
    const f = new FormData(form);
    const satirlar = sepet.map(s => { const u = urun(s.id); return `• ${s.adet} × ${u.ad} (${RENKLER[s.renk].ad}, ${u.birim}): ${tl(u.fiyat * s.adet)}`; });
    const toplam = tl(sepet.reduce((a, s) => a + urun(s.id).fiyat * s.adet, 0));
    const m = ['Merhaba, web sitesinden sipariş vermek istiyorum.', '', ...satirlar, '', `Ara toplam: ${toplam}`, `Ad: ${f.get('ad') || ''}`, `Teslimat: ${f.get('teslim')}`, ...(f.get('not') ? [`Not: ${f.get('not')}`] : [])].join('\n');
    gonder.href = waLink(m);
  }
  form.addEventListener('input', siparisLink);
  form.addEventListener('submit', e => e.preventDefault());
  gonder.addEventListener('click', e => {
    if (!form.elements.ad.value.trim()) { e.preventDefault(); form.elements.ad.focus(); toast('Sipariş için ad soyad ya da firma yazın'); return; }
    siparisLink();
  });

  /* ---------- Ürün detayı ---------- */
  let dAdet = 1;
  function detayCiz(id) {
    const u = urun(id), r = durum.secim[id] || u.renk[0];
    const kat = KATEGORILER.find(k => k.id === u.kat).ad;
    $('#detayIcerik').innerHTML = `
      <div class="detay-cizim">${kesit(u, r, true)}</div>
      <div class="detay-bilgi">
        <p class="muted">${kat}</p>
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
      const kart = $(`.kart[data-id="${b.dataset.u}"]`);
      if (kart) kart.outerHTML = kartCiz(urun(b.dataset.u));
    }
    else if (b.dataset.daz !== undefined) { dAdet = Math.max(1, dAdet - 1); detayCiz(detayDlg.dataset.id); }
    else if (b.dataset.dcok !== undefined) { dAdet += 1; detayCiz(detayDlg.dataset.id); }
    else if (b.dataset.dekle) { ekle(b.dataset.dekle, durum.secim[b.dataset.dekle] || urun(b.dataset.dekle).renk[0], dAdet); detayDlg.close(); }
  });

  $('#yil').textContent = new Date().getFullYear();
  filtreCiz(); katalogCiz(); sepetCiz();
})();
