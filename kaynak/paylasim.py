# Bağlantı LinkedIn'de ya da mesajda paylaşılınca görünen 1200x630 resimleri üretir: medya/paylas-<slug>.jpg
# Kullanım: python kaynak/paylasim.py <Barlow Condensed SemiBold .ttf> <Barlow Regular .ttf>
import json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__))).replace('\\', '/')
M = KOK + '/medya/'
kalin = lambda n: ImageFont.truetype(sys.argv[1], n)
ince = lambda n: ImageFont.truetype(sys.argv[2], n)
veri = json.loads(subprocess.run(['node', '--input-type=module', '-e',
    f"import('file:///{KOK}/kaynak/projeler.mjs').then(m => console.log(JSON.stringify(m.projeler)))"],
    capture_output=True, encoding='utf8', check=True).stdout)

def sar(d, yazi, font, en):
    satirlar, s = [], ''
    for k in yazi.split():
        if s and d.textlength(s + ' ' + k, font=font) > en: satirlar.append(s); s = k
        else: s = (s + ' ' + k).strip()
    return satirlar + [s]

def cerceve(yol, en, dik):
    """Resmi köşeleri yuvarlak, dikse telefon çerçeveli olarak hazırlar."""
    m = Image.open(yol).convert('RGB')
    m = m.resize((en, round(m.height * en / m.width)), Image.LANCZOS)
    p, r = (8, 40) if dik else (0, 16)
    W = Image.new('RGBA', (m.width + 2 * p, m.height + 2 * p))
    maske = Image.new('L', W.size, 0)
    ImageDraw.Draw(maske).rounded_rectangle((0, 0, W.width - 1, W.height - 1), r, fill=255)
    ic = Image.new('RGB', W.size, '#0a0c10'); ic.paste(m, (p, p))
    if dik:
        im = Image.new('L', m.size, 0); ImageDraw.Draw(im).rounded_rectangle((0, 0, m.width - 1, m.height - 1), r - p, fill=255)
        ic = Image.new('RGB', W.size, '#0a0c10'); ic.paste(m, (p, p), im)
    W.paste(ic, (0, 0), maske)
    return W

def yuz(p):
    for ad in (f"{p['slug']}-kart.webp", f"{p['slug']}-kapak.jpg", f"{p['slug']}-kapak.webp", f"{p['slug']}-{p.get('kapak', 1)}.webp"):
        if os.path.exists(M + ad): return M + ad

def metin(d, baslik, alt, renk, en):
    b = kalin(92); a = ince(38)
    bs, as_ = sar(d, baslik, b, en), sar(d, alt, a, en)
    y = (630 - len(bs) * 96 - 24 - len(as_) * 50) // 2 - 10
    for s in bs: d.text((64, y), s, font=b, fill=renk); y += 96
    y += 24
    for s in as_: d.text((64, y), s, font=a, fill=renk); y += 50

for p in veri:
    W = Image.new('RGB', (1200, 630), p['renk'])
    with Image.open(yuz(p)) as m: dik = m.height > m.width * 1.2
    c = cerceve(yuz(p), 330 if dik else 560, dik)
    x = 790 if dik else 576
    W.paste(c, (x, 60 if c.height > 520 else (630 - c.height) // 2), c)
    ad = p['ad'] if isinstance(p['ad'], str) else p['ad'][0]
    metin(ImageDraw.Draw(W), ad, p['kisa'][0], '#ffffff' if p['yazi'] == 'ak' else '#11151c', 660 if dik else 470)
    W.save(f"{M}paylas-{p['slug']}.jpg", quality=86)

W = Image.new('RGB', (1200, 630), '#eef1f4')
for i, s in enumerate(('knockwind', 'elastic-connect', 'paket-bende')):
    c = cerceve(f'{M}{s}-kapak.jpg', 184, True)
    W.paste(c, (520 + i * 208, 110 + i * 46), c)
metin(ImageDraw.Draw(W), 'Murat Tekin', 'Telefon oyunları, uygulamalar ve iş yazılımları', '#11151c', 420)
W.save(M + 'paylas-ana.jpg', quality=88)
print(len(veri) + 1, 'paylaşım resmi')
