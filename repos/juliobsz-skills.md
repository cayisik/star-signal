# skills (/awwwards) — Tek satırlık brief'ten ödül seviyesinde web sitesi üreten bir agent skill'i

**Repo:** https://github.com/juliobsz/skills · **Dil:** TypeScript (ağırlıklı olarak markdown talimat + Node script) · **Lisans:** MIT

## Ne işe yarar?

`/awwwards` adında bir "agent skill" — yani Claude Code, Codex, Cursor, OpenCode gibi ajanlara yüklenen bir talimat paketi. Ajana "portfolyo sitesi yap, adım Julio" gibi tek satırlık bir brief veriyorsunuz; ajan kreatif direktör + tasarımcı + frontend geliştirici rolünü üstlenip konsept belirliyor, tasarım sistemi kuruyor, Next.js/Astro ile siteyi inşa ediyor ve gerçek tarayıcıda test edip 8/10 puan alana kadar düzeltiyor. Repo adı "skills" olsa da içinde tek bir skill var: `awwwards/`.

## Kullanım alanları

- Kişisel portfolyo siteleri (kendi adınız, işiniz ve gerçek projelerinizden konsept üretir)
- Ürün lansman sayfaları ("launch page for X, it should feel insane" gibi brief'lerle)
- Tasarım stüdyosu / ajans vitrin siteleri
- Mevcut landinge sayfasını yeniden tasarlama ("site of the day kazanacak hale getir" hedefi)
- Bağımsız script'lerle herhangi bir sitenin kalite denetimi (`audit.mjs`, `shoot.mjs`)
- Freelance/ajans işlerinde hızlı ama kaliteli ilk versiyon üretimi

## Avantajlar

- **Çoklu ajan desteği:** `npx skills add juliobsz/skills -g` ile Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Copilot'a kuruluyor
- **Doğrulanmış çıktı:** Üretim build'i + Playwright ekran görüntüleri + axe-core erişilebilirlik + LCP/CLS ölçümü + rubrik puanlama döngüsü ("varsayılan değil, kanıtlanmış")
- **Anti-jenerik ilkeler:** Mor gradient, glassmorphism, sahte ödül/metrik ve "elevate your brand" kalıpları açıkça yasak
- **Bağımsız script'ler:** `audit.mjs`, `shoot.mjs` vb. skill'den bağımsız, herhangi bir sitede tek başına çalışıyor
- **Ücretsiz ve açık:** MIT lisansı; GSAP artık tüm plugin'leriyle ücretsiz, yığın tamamen açık kaynak (GSAP + Lenis + OGL)
- **Şeffaf limitler:** README kendi zayıflıklarını (süre, token maliyeti, model bağımlılığı) dürüstçe yazıyor

## Dezavantajlar

- **Çok yeni:** Repo 12 Ekim 2026'da açıldı — 3 günlük. Uzun vadeli bakım geçmişi yok, henüz hiç release yok, topluluk geri bildirimi neredeyse sıfır
- **Yavaş ve pahalı:** Tam bir çalıştırma konsept + tasarım sistemi + build + birkaç tur ekran görüntüsü düzeltmesi demek; uzun oturum ve yüksek token tüketimi
- **Model bağımlı:** Görseli okuyabilen güçlü bir model şart; zayıf modellerde konsept ve görsel QA kalitesi düşer
- **Bağımlılıklar:** Node 22.20+, Playwright + axe-core (skill bunları kendisi kuruyor ama ek yük)
- **İçerik sizin:** Gerçek fotoğraf/proje/metin vermezseniz site "placeholder"larla teslim edilir
- **Makinede kod çalıştırıyor:** Skill build ve script çalıştırdığı için kurmadan önce `awwwards/SKILL.md` okumanız öneriliyor (README bunu kendisi söylüyor)

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **1.706** · Fork: **83** · Açık issue/PR: **0** · Son push: 2026-11-30 · Son sürüm: yok

- Son commit: 13 Eki 2026 (3 gün önce) · Yıldız: 351 · Fork: 10 · Açık issue: 0 · Son sürüm: yok
- 3 günde 20 commit ve 351 yıldız = viral bir başlangıç. Tek geliştiricili (juliobsz) bir proje.
- **Değerlendirme:** Çok aktif ama çok genç — "bakımda" demek için henüz erken; şu an "hızlı gelişen yeni proje" statüsünde

## Best practices

- **Kişisel portfolyo:** `npx skills add juliobsz/skills -g` → yeni oturumda `/awwwards` → brief'e gerçek adınızı, işinizi, şehrinizi ve 2-3 gerçek projenizi yazın. Konsept placeholder'dan değil sizin hikayenizden çıkar
- **Ürün lansmanı:** Tek cümlelik duygu hedefi verin ("his should feel insane") ve bırakın ajan üç aday konseptten seçsin; sürece müdahale ettikçe jenerikleşir
- **Mevcut projede redesign:** Skill'i mevcut proje kökünde çalıştırın — ajan sizin yığınınızı kullanır, yeni framework dayatmaz
- **Skill'siz QA:** İstediğiniz siteye `node ~/.claude/skills/awwwards/scripts/audit.mjs https://siteniz.com/` çalıştırıp SEO/a11y/ağırlık raporu alın; `/anatomy` skill'iyle birlikte kurunca "nasıl çalışır" bölümü izometrik figürle gelir
- **Deploy kontrolü:** Skill hiçbir şeyi onayınız olmadan deploy etmez; Vercel/Netlify/Cloudflare hesabı sadece isterseniz gerekir

## Alternatifler

- **frontend-design skill'i (Anthropic/community)** — hafif tasarım yönlendirmesi yeterliyse, QA döngüsü ve script yükü istemiyorsanız
- **v0.dev / Lovable / Bolt** — tarayıcıda anında sonuç isteyenler için; ama platforma bağımlısınız ve çıktı daha şablon kokar
- **ui-ux-pro-max / julianromli/ai-skills** — tek skill yerine geniş "tasarım + frontend" koleksiyonu isteyenler için
- **Skill'siz ham prompt** — tam kontrol ve sıfır kurulum; ama yapılandırılmış konsept/QA süreci olmadan jenerik sonuç riski yüksek

## Karar özeti

- ✅ **Kullan:** Portfolyo, lansman veya showcase sitesini "ödül kalitesinde" çıkarmak istiyorsanız; Claude Code/Codex gibi güçlü bir ajan + görsel okuyan model kullanıyorsanız; uzun ve token-yoğun oturumu göze alıyorsanız; ekran görüntülü + erişilebilirlik denetimli otomatik QA istiyorsanız
- ❌ **Kullanma:** Hızlı bir snippet/değişiklik istiyorsanız; zayıf ya da multimodal olmayan bir modelle çalışıyorsanız; yıllara dayanan bakım geçmişi olan köklü bir araç arıyorsanız; sitenin içeriğini (fotoğraf, metin) tamamlayacak vaktiniz yoksa
