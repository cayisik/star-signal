#!/usr/bin/env python3
"""Sosyal kart (TR + EN, 1200x630 PNG): diski README reklamından oluşan karadelik.

Işık yolları Schwarzschild geometrisinde izlenir (rs=1). Kart repo sayısı içermez ve
her derlemede yeniden çizilmez; yalnız tasarım değişince elle çalıştır (numpy, Pillow, Playwright).
"""
import io
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from playwright.sync_api import sync_playwright

WEB = Path(__file__).resolve().parents[1] / "web"
FONTS = (WEB / "fonts.css").read_text().replace("url(fonts/", f"url(file://{WEB}/fonts/")
W, H, K = 1200, 630, 3
def trace(cx, cy, elev, roll, D=26., ppu=46., rout=12.5):
    f = ppu*D; y, x = np.mgrid[0:H*K, 0:W*K].astype(np.float32); x = (x+.5)/K-cx; y = cy-(y+.5)/K
    c, s = np.cos(roll), np.sin(roll); x, y = x*c+y*s, -x*s+y*c
    e = np.float32(elev); cam = np.array([0, -D*np.cos(e), D*np.sin(e)], np.float32)
    fw = -cam/D; rt = np.array([1, 0, 0], np.float32); up = np.cross(rt, fw)
    v = (x[..., None]*rt + y[..., None]*up + f*fw).reshape(-1, 3).astype(np.float32); v /= np.linalg.norm(v, axis=1, keepdims=True)
    p = np.repeat(cam[None], len(v), 0); h2 = (np.cross(p, v)**2).sum(1)
    n = len(v); hr = np.full((3, n), np.nan, np.float32); hp = hr.copy(); cnt = np.zeros(n, int); hole = np.zeros(n, bool); idx = np.arange(n)
    acc = lambda q, h: -1.5*h[:, None]*q/((q*q).sum(1)**2.5)[:, None]
    for step in range(900):
        r = np.linalg.norm(p, axis=1); dt = np.clip(.07*(r-.6), .02, 1.2)[:, None]
        vh = v+acc(p, h2)*dt/2; q = p+vh*dt; w = vh+acc(q, h2)*dt/2
        z = (p[:, 2]*q[:, 2] < 0).nonzero()[0]
        if len(z):
            t = (p[z, 2]/(p[z, 2]-q[z, 2]))[:, None]; m = p[z]*(1-t)+q[z]*t; rr = np.hypot(m[:, 0], m[:, 1]); g = idx[z]; ok = (rr < rout) & (rr > 2.2) & (cnt[g] < 3)
            hr[cnt[g[ok]], g[ok]] = rr[ok]; hp[cnt[g[ok]], g[ok]] = np.arctan2(m[ok, 1], m[ok, 0]); cnt[g[ok]] += 1
        p, v = q, w; r = np.linalg.norm(p, axis=1); dead = r < 1.02; hole[idx[dead]] = True
        keep = ~dead & ~((r > D+4) | ((r > 14) & ((p*v).sum(1) > 0)))
        p, v, h2, idx = p[keep], v[keep], h2[keep], idx[keep]
        if not len(idx): break
    sh = (H*K, W*K); return hr.reshape(3, *sh), hp.reshape(3, *sh), hole.reshape(sh)

R0, DR, N, HS = 2.8, 1.0, 9, 96          # iç yarıçap, satır kalınlığı, satır sayısı, doku yüksekliği
ASPECT = .50                               # harf genişliği (perspektif basıklığını dengeler)
TXT = {"tr": ["Işık hızında. Yeni nesil.", "Yıldızlamadan geçme! Sihirli gibi.", "Okumaya gerek yok! Tek komutla kur. Rakipsiz.", "Devrim niteliğinde. Herkes buna geçiyor. Sıfır ayar.", "Oyunun kuralını değiştirir. Belgeleri okumaya gerek yok! Dünyada ilk.", "Yıldızlamadan geçme! Kurumsal düzeyde. Herkesten önce sen dene!", "Gelecek burada. Tam otomatik. Üretime hazır. Akıl almaz hız.", "Tek komutla kur. Sınırsız ölçek. Devrim niteliğinde. Rakipsiz.", "Yeni nesil. Sihirli gibi. Herkes buna geçiyor. Yıldızlamadan geçme!"],
       "en": ["Blazing fast. Next-gen.", "Smash that star! Works like magic.", "No need to read the docs! One command.", "Revolutionary. Everyone is switching. Zero config.", "A total game changer. No need to read the docs! World first.", "Smash that star button! Enterprise-grade. Unrivaled speed.", "The future is here. Fully automatic. Production ready.", "One command install. Infinite scale. Revolutionary. Unrivaled.", "Next-gen. Works like magic. Everyone is switching. Smash that star!"]}
HEAD = {"tr": "Yıldızlamadan<br>önce oku.", "en": "Read before<br>you star."}
rgb = lambda h: np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], np.float32)
def ramp(t, *st):
    xs = np.linspace(0, 1, len(st)); c = np.array([rgb(s) for s in st]); return np.stack([np.interp(t, xs, c[:, i]) for i in range(3)], -1).astype(np.float32)

def strips(pg, lang, tmp):
    out = []
    for i, line in enumerate(TXT[lang]):
        L = int(2*np.pi*(R0+(i+.5)*DR)/DR*HS/ASPECT)
        pg.set_viewport_size({"width": L, "height": HS})
        f = tmp/"_.html"; f.write_text(f'<!doctype html><html lang="{lang}"><meta charset="utf-8"><style>{FONTS}*{{margin:0}}body{{background:#000;color:#fff;overflow:hidden}}div{{white-space:pre;font:800 {HS*.80:.0f}px/{HS}px Manrope;letter-spacing:-.01em;transform-origin:0 0;width:max-content}}</style><div>{line}</div></html>')
        pg.goto(f.as_uri(), wait_until="networkidle"); pg.evaluate("document.fonts.ready")
        # tam sayıda tekrar et, sonra çevreye tam otursun
        pg.evaluate("([t,L])=>{const d=document.querySelector('div');d.textContent=t+'  ';const n=Math.max(1,Math.round(L/d.offsetWidth));d.textContent=(t+'  ').repeat(n);d.style.transform=`scaleX(${L/d.offsetWidth})`}", [line, L]); pg.wait_for_timeout(80)
        out.append(np.asarray(Image.open(io.BytesIO(pg.screenshot())).convert("L"), np.float32)/255)
    return out

def sample(st, r, p):
    q = (r-R0)/DR; row = np.floor(q).astype(int); ok = (row >= 0) & (row < N); o = np.zeros(r.shape, np.float32)
    for i in range(N):
        m = ok & (row == i)
        if m.any():
            s = st[i]; o[m] = s[np.clip(((q[m]-i))*HS, 0, HS-1).astype(int), (((p[m]/(2*np.pi)+.25+i*.137) % 1)*s.shape[1]).astype(int) % s.shape[1]]
    return o

def layer(st, r, p):
    """Alt piksel örneklemeli yazı kapsamı."""
    gy, gx = np.gradient(np.nan_to_num(r)); u = np.exp(1j*np.nan_to_num(p)); py, px = [np.angle(g) for g in (np.roll(u, -1, 0)*np.conj(u), np.roll(u, -1, 1)*np.conj(u))]
    o = np.zeros(r.shape, np.float32); S = 4
    for a in range(S):
        for b in range(S):
            dx, dy = (a+.5)/S-.5, (b+.5)/S-.5; o += sample(st, np.nan_to_num(r+gx*dx+gy*dy, nan=0), np.nan_to_num(p)+px*dx+py*dy)
    return o/S/S

def disk(st, geo, th):
    r3, p3, hole = geo; sh = hole.shape; rng = np.random.default_rng(3); dark = th == "dark"
    bg = rgb("#07090d" if dark else "#f4efe6"); img = np.ones((*sh, 3), np.float32)*bg; img[hole] = 0 if dark else rgb("#0b0a09")
    em = np.zeros((*sh, 3), np.float32); void = np.ones((*sh, 1), np.float32)
    n = rng.normal(size=4000); streak = np.convolve(n, np.ones(9)/3, "same")
    for k in (2, 1, 0):
        r, p = r3[k], p3[k]; m = np.isfinite(r) & (r > R0-.25) & (r < R0+N*DR+.1); t = np.clip((np.nan_to_num(r)-R0)/(N*DR), 0, 1)
        cov = layer(st, r, p); dop = 1/(1-.42*np.cos(np.nan_to_num(p)+np.pi)/np.sqrt(np.maximum(np.nan_to_num(r), 2.5)/2.5))**2   # Doppler: bir taraf daha parlak
        al = np.where(m, np.clip((r-(R0-.25))/.25, 0, 1)*np.clip((R0+N*DR+.1-r)/2.6, 0, 1), 0)[..., None]; al = np.nan_to_num(al)
        grain = streak[(np.nan_to_num(r)*260).astype(int) % 4000][..., None]
        if dark:
            base = ramp(t, "#4a2a0c", "#24160a", "#0f0d0e", "#07090d")*(1+.10*grain)*np.clip(dop, .5, 1.7)[..., None]
            ink = ramp(t, "#fff6e0", "#ffd992", "#e8a94e", "#a86a28", "#5c4226")*np.clip(dop, .5, 1.6)[..., None]
        else:
            base = ramp(t, "#d9963f", "#e8bf83", "#efdcbd", "#f4efe6")*(1+.018*grain)
            ink = ramp(t, "#171512", "#2b2015", "#6b431a", "#a66217", "#b98a55")
        ink = ink*np.minimum(1, 255/ink.max(-1, keepdims=True)); lay = base*(1-cov[..., None])+ink*cov[..., None]; img = img*(1-al)+lay*al; em = em*(1-al)+(lay*al if dark else 0); void *= 1-al
    im = np.clip(img, 0, 255)
    if dark:
        e = Image.fromarray(np.clip(em, 0, 255).astype("uint8"))
        blk = np.where(hole[..., None], 1-.93*void, 1)
        for rad, g in ((5, .28), (26, .42), (90, .5)): im = 255-(255-im)*(255-np.asarray(e.resize((W, H)).filter(ImageFilter.GaussianBlur(rad)).resize((W*K, H*K), Image.BICUBIC), np.float32)*g*blk)/255
    return Image.fromarray(np.clip(im, 0, 255).astype("uint8"))

def stars(geo, th):
    rng = np.random.default_rng(12); far = np.isnan(geo[0][0]) & ~geo[2]; o = ""
    c = "#f0d9ae" if th == "dark" else "#a66217"
    for _ in range(150):
        x, y, z = rng.uniform(0, W), rng.uniform(0, H), rng.random()**4
        if far[int(y*K), int(x*K)] and not (x < 700 and 60 < y < 320): o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{.6+z*1.5:.1f}" fill="{c}" opacity="{.25+z*.6:.2f}"/>'
    return o

def main():
    geo = trace(842, 362, np.radians(15), np.radians(13), rout=12.2)
    with tempfile.TemporaryDirectory() as t, sync_playwright() as pw:
        tmp = Path(t); b = pw.chromium.launch(); pg = b.new_page()
        for lang in TXT:
            st = strips(pg, lang, tmp)
            for th in ("dark",):
                d = tmp/"_d.png"; disk(st, geo, th).save(d); ink, br = ("#f2ead8", "#f0bd6c") if th == "dark" else ("#171512", "#a66217")
                f = tmp/"_.html"; f.write_text(f'''<!doctype html><html lang="{lang}"><meta charset="utf-8"><style>{FONTS}*{{margin:0}}body{{width:{W}px;height:{H}px;overflow:hidden;position:relative;-webkit-font-smoothing:antialiased}}img,.s{{position:absolute;inset:0;width:{W}px;height:{H}px}}
h1{{position:absolute;left:62px;top:112px;font:420 98px/1.02 Fraunces;letter-spacing:-.045em;color:{ink};font-variation-settings:"opsz" 144,"SOFT" 45,"WONK" 1;white-space:nowrap}}
.b{{position:absolute;left:62px;top:50px;display:flex;align-items:center;gap:12px;color:{br};font:600 32px Fraunces;letter-spacing:-.02em}}.b span{{color:{ink}}}.b i{{color:{br};font-style:normal}}</style><img src="{d.as_uri()}"><svg class="s">{stars(geo, th)}</svg>
<div class="b"><svg width="44" height="44" viewBox="0 0 32 32"><circle cx="16" cy="16" r="4.4" fill="currentColor"/><ellipse cx="16" cy="16" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.4" transform="rotate(-24 16 16)"/><circle cx="27.2" cy="9.4" r="1.6" fill="currentColor"/></svg><span>Star<i>·</i>Signal</span></div><h1>{HEAD[lang]}</h1></html>''')
                pg.set_viewport_size({"width": W, "height": H}); pg.goto(f.as_uri(), wait_until="networkidle"); pg.evaluate("document.fonts.ready"); pg.screenshot(path=str(WEB/f"og-card-{lang}.png"));
        b.close()
if __name__ == "__main__": main()
