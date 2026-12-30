// projeler.mjs içindeki kayıtlardan sayfaları üretir: index.html ve her proje için <slug>/index.html.
import fs from 'node:fs';
import path from 'node:path';
import { kisi, gruplar, projeler, digerleri, ilkler } from './projeler.mjs';

const kok = path.resolve(import.meta.dirname, '..');
const adres = 'https://murat6312.github.io/';
const kac = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// İki dil yan yana yazılır, hangisinin görüneceğini <html data-dil> seçer.
const iki = ([tr, en]) => (tr === en ? kac(tr) : `<span lang="tr">${kac(tr)}</span><span lang="en">${kac(en)}</span>`);
const adlar = (ad) => (Array.isArray(ad) ? ad : [ad, ad]);
const varMi = (dosya) => fs.existsSync(path.join(kok, 'medya', dosya));
const boyut = (dosya) => {
  const b = fs.readFileSync(path.join(kok, 'medya', dosya));
  if (dosya.endsWith('.webp')) {
    if (b.toString('latin1', 12, 16) === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    throw new Error('beklenmeyen webp: ' + dosya);
  }
  for (let i = 2; i < b.length; ) {
    const t = b[i + 1];
    if (t >= 0xc0 && t <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error('boyut yok: ' + dosya);
};
const resim = (yol, dosya, alt, ek = '') => {
  const [w, h] = boyut(dosya);
  return `<img src="${yol}medya/${dosya}" width="${w}" height="${h}" alt="${kac(alt)}" ${ek}>`;
};
const film = (yol, p) => {
  const [w, h] = boyut(`${p.slug}-kapak.jpg`);
  return `<video src="${yol}medya/${p.slug}.mp4" poster="${yol}medya/${p.slug}-kapak.jpg" width="${w}" height="${h}" muted loop playsinline preload="none" aria-label="${kac(adlar(p.ad)[0])}"></video>`;
};
const dikMi = (dosya) => { const [w, h] = boyut(dosya); return h > w * 1.2; };
const kapakDosya = (p) => (varMi(`${p.slug}-kapak.webp`) ? `${p.slug}-kapak.webp` : `${p.slug}-${p.kapak ?? 1}.webp`);
// Projenin yüzü: videosu varsa video, yoksa seçilen ekran görüntüsü.
const yuz = (yol, p, kart) => {
  if (kart && varMi(`${p.slug}-kart.webp`)) return `<div class="pencere">${resim(yol, `${p.slug}-kart.webp`, '', 'loading="lazy"')}</div>`;
  if (p.video === 'dik') return `<div class="telefon">${film(yol, p)}</div>`;
  if (p.video === 'yatay') return `<div class="pencere">${film(yol, p)}</div>`;
  const dosya = kapakDosya(p);
  return `<div class="${dikMi(dosya) ? 'telefon' : 'pencere'}">${resim(yol, dosya, '', kart ? 'loading="lazy"' : '')}</div>`;
};

const sayfa = ({ yol, baslik, aciklama, govde, slug = '' }) => `<!doctype html>
<html lang="tr" data-dil="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${kac(baslik[0])}</title>
<meta name="description" content="${kac(aciklama[0])}">
<meta property="og:title" content="${kac(baslik[0])}">
<meta property="og:description" content="${kac(aciklama[0])}">
<meta property="og:type" content="website">
<meta property="og:url" content="${adres}${slug}">
<meta property="og:image" content="${adres}medya/paylas-${slug ? slug.slice(0, -1) : 'ana'}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${yol}medya/simge.svg" type="image/svg+xml">
<link rel="preload" href="${yol}medya/barlow-condensed-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${yol}stil.css">
<script>try{var d=localStorage.dil||((navigator.language||'tr').slice(0,2)==='tr'?'tr':'en');document.documentElement.lang=document.documentElement.dataset.dil=d;var b=${JSON.stringify(baslik)};if(d==='en')document.title=b[1]}catch(e){}</script>
</head>
<body>
<header class="ust">
  <a class="ad" href="${yol || './'}">${kac(kisi.ad)}</a>
  <nav>
    <a href="${kisi.github}">GitHub</a>
    <a href="${kisi.linkedin}">LinkedIn</a>
    <button type="button" id="dil"><span lang="tr">English</span><span lang="en">Türkçe</span></button>
  </nav>
</header>
${govde}
<script src="${yol}betik.js"></script>
</body>
</html>
`;

const etiket = (p) => `<p class="etiket">${iki(p.durum)}${p.kod ? ` <span class="ayrac">·</span> ${iki(['Kodu GitHub’da', 'Code on GitHub'])}` : ''}</p>`;
const kutu = (p) => `<a class="kutu ${p.yazi}" href="${p.slug}/" style="--renk:${p.renk}">
  <div class="sahne">${yuz('', p, true)}</div>
  <h3>${iki(adlar(p.ad))}</h3>
  <p>${iki(p.kisa)}</p>
  ${etiket(p)}
</a>`;

const ana = `<main>
<section class="giris">
  <h1>${iki(['Telefon oyunları, uygulamalar ve iş yazılımları yapıyorum.', 'I make phone games, apps and business software.'])}</h1>
  <p>${iki(['Android geliştiricisiyim. Buradakiler kendi projelerim, bana LinkedIn’den ulaşabilirsin.', 'I’m an Android developer. These are my own projects, and you can reach me on LinkedIn.'])}</p>
</section>
${gruplar.map(([id, ad]) => `<section class="grup ${id}">
<h2>${iki(ad)}</h2>
<div class="kutular">
${projeler.filter((p) => p.grup === id).map(kutu).join('\n')}
</div>
</section>`).join('\n')}
<section class="grup liste">
<h2>${iki(['Diğer işler', 'Other work'])}</h2>
<ul>
${digerleri.map(([ad, ne, bag]) => `<li>${bag ? `<a href="${bag}">${iki(ad)}</a>` : `<b>${iki(ad)}</b>`}<span>${iki(ne)}</span></li>`).join('\n')}
</ul>
<h2>${iki(['İlk projeler, 2020-2024', 'First projects, 2020-2024'])}</h2>
<ul>
${ilkler.map(([ad, ne]) => `<li><a href="${kisi.github}/${ad}">${ad}</a><span>${iki(ne)}</span></li>`).join('\n')}
</ul>
</section>
</main>`;

const ayrinti = (p, i) => {
  const sonraki = projeler[(i + 1) % projeler.length];
  const dugmeler = [
    p.dene && `<a class="dugme" href="${p.dene}">${iki(['Tarayıcıda dene', 'Try it in the browser'])}</a>`,
    p.kod && `<a class="dugme" href="${kisi.github}/${p.kod}">${iki(['Kodu gör', 'See the code'])}</a>`,
  ].filter(Boolean).join('\n');
  return `<main class="ayrinti">
<section class="kahraman ${p.yazi} ${p.video === 'yatay' || (!p.video && !dikMi(kapakDosya(p))) ? 'genis' : ''}" style="--renk:${p.renk}">
  <div class="soz">
    <h1>${iki(adlar(p.ad))}</h1>
    <p class="kisa">${iki(p.kisa)}</p>
    <ul>${p.maddeler.map((m) => `<li>${iki(m)}</li>`).join('')}</ul>
    ${dugmeler ? `<div class="dugmeler">${dugmeler}</div>` : ''}
  </div>
  ${yuz('../', p)}
</section>
<section class="metin">
  <div>
    <h2>${iki(['Ne işe yarıyor?', 'What does it do?'])}</h2>
    <p>${iki(p.ne)}</p>
  </div>
  <div>
    <h2>${iki(['Nasıl yapıldı?', 'How was it made?'])}</h2>
    <p>${iki(p.nasil)}</p>
  </div>
</section>
<section class="ekranlar">
  <h2>${iki(['Ekranlar', 'Screens'])}</h2>
  <div class="serit" tabindex="0" role="group" aria-label="${kac(adlar(p.ad)[0])}">
${p.resimler.map((r, n) => { const f = `${p.slug}-${n + 1}.webp`; return `    <figure class="${dikMi(f) ? 'dik' : 'yatay'}"><a href="../medya/${f}">${resim('../', f, '', 'loading="lazy"')}<span class="alt">${iki(r)}</span></a></figure>`; }).join('\n')}
  </div>
  ${p.not ? `<p class="not">${iki(p.not)}</p>` : ''}
</section>
<dl class="kunye">
  <div><dt>${iki(['Durum', 'Status'])}</dt><dd>${iki(p.durum)}</dd></div>
  <div><dt>${iki(['Nerede çalışır', 'Runs on'])}</dt><dd>${iki(p.platform)}</dd></div>
  <div><dt>${iki(['Teknoloji', 'Built with'])}</dt><dd>${kac(p.teknik)}</dd></div>
</dl>
<nav class="gecis"><a href="../">${iki(['Bütün projeler', 'All projects'])}</a><a href="../${sonraki.slug}/">${iki(['Sıradaki:', 'Next:'])} ${iki(adlar(sonraki.ad))}</a></nav>
<dialog id="buyuk"><img alt=""><p></p></dialog>
</main>`;
};

fs.writeFileSync(path.join(kok, 'index.html'), sayfa({
  yol: '', baslik: [`${kisi.ad} · Projeler`, `${kisi.ad} · Projects`], govde: ana,
  aciklama: ['Telefon oyunları, uygulamalar ve iş yazılımları: her projenin ne işe yaradığı ve nasıl yapıldığı.'],
}));
projeler.forEach((p, i) => {
  fs.mkdirSync(path.join(kok, p.slug), { recursive: true });
  fs.writeFileSync(path.join(kok, p.slug, 'index.html'), sayfa({
    yol: '../', baslik: adlar(p.ad).map((a) => `${a} · ${kisi.ad}`), aciklama: p.kisa, slug: p.slug + '/', govde: ayrinti(p, i),
  }));
});
console.log(`${projeler.length + 1} sayfa yazıldı`);
