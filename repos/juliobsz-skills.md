# skills (/awwwards) — Tek satırlık brief'ten ödül seviyesinde web sitesi üreten bir agent skill'i

**Repo:** https://github.com/juliobsz/skills · **Dil:** TypeScript (ağırlıklı olarak markdown talimat + Node script) · **Lisans:** MIT

## Ne işe yarar?

`/awwwards` adında bir "agent skill" — yani Claude Code, Codex, Cursor, OpenCode gibi ajanlara yüklenen bir talimat paketi. Ajana "portfolyo sitesi yap, adım Julio" gibi tek satırlık bir brief veriyorsunuz; ajan kreatif direktör + tasarımcı + frontend geliştirici rolünü üstlenip konsept belirliyor, tasarım sistemi kuruyor, Next.js/Astro ile siteyi inşa ediyor ve gerçek tarayıcıda test edip 8/10 puan alana kadar düzeltiyor. Repo adı "skills" olsa da içinde tek bir skill var: `awwwards/`.

**Depo yapısı.** [İncelenen sürümde](https://github.com/juliobsz/skills/tree/f8ffba28b94a5ca20c5c75821af1c5fce5557a27) GitHub tarafından listelenen 119 dosyanın 4 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (79), `awwwards/` (23) ve `jury/` (7). `tests/` altında en sık görülen uzantıların dağılımı 27 `.ts`, 8 `.md` ve 8 `.tsx`. Test adlandırmasına uyan 40 kaynak dosyası arasında [tests/smoke.mjs](https://github.com/juliobsz/skills/blob/f8ffba28b94a5ca20c5c75821af1c5fce5557a27/tests/smoke.mjs) ve [tests/_gen/build.py](https://github.com/juliobsz/skills/blob/f8ffba28b94a5ca20c5c75821af1c5fce5557a27/tests/_gen/build.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/juliobsz/skills/blob/f8ffba28b94a5ca20c5c75821af1c5fce5557a27/.github/workflows/ci.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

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
- **Veri tarihi 2026-12-22:** Yıldız: **2.060** · Fork: **107** · Açık issue/PR: **1** · Son commit: **2026-12-09** · Son sürüm: **yok** · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son push 2026-12-22, son commit 2026-12-09; 2.060 yıldız, 107 fork ve yalnız 1 açık issue ile canlı geliştirme sürüyor.

## Best practices

- **Kişisel portfolyo:** `npx skills add juliobsz/skills -g` → yeni oturumda `/awwwards` → brief'e gerçek adınızı, işinizi, şehrinizi ve 2-3 gerçek projenizi yazın. Konsept placeholder'dan değil sizin hikayenizden çıkar
- **Ürün lansmanı:** Tek cümlelik duygu hedefi verin ("his should feel insane") ve bırakın ajan üç aday konseptten seçsin; sürece müdahale ettikçe jenerikleşir
- **Mevcut projede redesign:** Skill'i mevcut proje kökünde çalıştırın — ajan sizin yığınınızı kullanır, yeni framework dayatmaz
- **Skill'siz QA:** İstediğiniz siteye `node ~/.claude/skills/awwwards/scripts/audit.mjs https://siteniz.com/` çalıştırıp SEO/a11y/ağırlık raporu alın; `/anatomy` skill'iyle birlikte kurunca "nasıl çalışır" bölümü izometrik figürle gelir
- **Deploy kontrolü:** Skill hiçbir şeyi onayınız olmadan deploy etmez; Vercel/Netlify/Cloudflare hesabı sadece isterseniz gerekir

**Uygulama örneği.** Aynı kısa tanımdan çıkan iki tasarımda gerçek ürün adını ve uzun bir fiyat açıklamasını deneyin. Jüri yorumlarının hangilerini klavye kullanımı, okunabilirlik veya görev tamamlama süresi üzerinden doğrulayabildiğinizi yazın. Öznel beğeniyi ayrı değerlendirin.

İlgili kaynak — [jury/SKILL.md](https://github.com/juliobsz/skills/blob/f8ffba28b94a5ca20c5c75821af1c5fce5557a27/jury/SKILL.md).

## Alternatifler

- **[ai-design-skills](https://star-signal.winternai.workers.dev/repos/ai-design-skills/)** — AI kodlama ajanlarına Tailwind tabanlı, tek markalı landing page ve Figma tasarım kuralları öğreten hazır skill koleksiyonu.
- **[scroll-craft](https://star-signal.winternai.workers.dev/repos/scroll-craft/)** — AI ajanlarına özgün, scroll odaklı web sayfaları tasarlatan skill.
- **[scroll-world](https://star-signal.winternai.workers.dev/repos/scroll-world/)** — markayı scroll ile içine dalınan, kesintisiz AI üretimi 3D dünya açılış sayfasına çeviren ajan becerisi.

## Karar özeti

- ✅ **Kullan:** Portfolyo, lansman veya showcase sitesini "ödül kalitesinde" çıkarmak istiyorsanız; Claude Code/Codex gibi güçlü bir ajan + görsel okuyan model kullanıyorsanız; uzun ve token-yoğun oturumu göze alıyorsanız; ekran görüntülü + erişilebilirlik denetimli otomatik QA istiyorsanız
- ❌ **Kullanma:** Hızlı bir snippet/değişiklik istiyorsanız; zayıf ya da multimodal olmayan bir modelle çalışıyorsanız; yıllara dayanan bakım geçmişi olan köklü bir araç arıyorsanız; sitenin içeriğini (fotoğraf, metin) tamamlayacak vaktiniz yoksa
