# hyperframes — HTML/CSS ile yazılan sayfaları deterministik MP4 videoya çeviren açık kaynak, ajan-öncelikli video render framework'ü

**Repo:** https://github.com/heygen-com/hyperframes · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Bir videoyu HTML dosyası olarak yazarsın; elementlere `data-start`, `data-duration`, `data-track-index` gibi öznitelikler ekleyip animasyonları (GSAP, Lottie, CSS, Three.js, WAAPI…) bağlarsın. HyperFrames bunu headless Chrome'da kare kare render edip FFmpeg ile MP4'e çevirir — aynı girdi her seferinde aynı videoyu üretir. HeyGen tarafından geliştiriliyor ve özellikle AI kodlama ajanlarının video üretmesi için tasarlanmış (21 hazır ajan skill'i ile).

## Kullanım alanları
- AI ajanlarıyla (Claude Code, Codex, Cursor, Gemini CLI, OpenCode) prompt'tan video üretimi
- Ürün lansman/tanıtım videoları ve web sitesi turları (sitenin kendi görsellerinden)
- PR-to-video: GitHub pull request'lerini değişiklik anlatımına dönüştürme
- Sosyal medya videoları: kinetic altyazı, overlay, müzikle senkron içerik
- Veri görselleştirme: animasyonlu grafikler, chart race'ler, haritalar
- CI/CD'de otomatik ve deterministik motion graphics üretim pipeline'ları

## Avantajlar
- HTML-native: build adımı yok, `index.html` tarayıcıda anında oynar ve önizlenir; proprietary timeline formatı dayatmaz
- Ajan-öncelikli: 21 skill, MCP desteği, non-interactive CLI — ajanların zaten akıcı olduğu HTML'i girdi kabul eder
- Deterministik render: kare-bazlı capture sayesinde CI, regression testi ve otomatik üretim için güvenilir
- Adapter tabanlı animasyon: GSAP, CSS, Lottie, Three.js, Anime.js, WAAPI veya kendi runtime'ın
- Apache-2.0: render başına ücret yok, ticari kullanım eşiği yok (Remotion'ın özel lisansına karşı net avantaj)
- Zengin amiral gemisi ekosistem: catalog (hazır bloklar), Studio, AWS Lambda dağıtık render, HeyGen cloud render; production'da HeyGen, tldraw, TanStack kullanıyor

## Dezavantajlar
- Genç proje (Mart 2026 kuruldu, hâlâ 0.x sürümde): API'ler değişebilir, ekosistem/şablon/tutorial olarak Remotion'ın çok gerisinde
- Tek makinede render yavaş: bağımsız bir incelemede 30sn'lik 1080p video lokal ~3 dakika sürdü
- Ajan çıktısı tutarsız olabiliyor: topluluk yorumları "token'a aç, yavaş, tasarımda Remotion'dan zayıf"; ajanlar basit hareketleri Three.js/Lottie ile gereksiz karmaşıklaştırabiliyor
- Kod gerektirir: kod yazmayan son kullanıcı ürünü değil; dev ortamı + Node 22+ + FFmpeg şart
- Sadece render katmanı: kopya yazımı, avatar, çoklu platforma yayınlama yok; çıktı tek MP4 (çoklu format fan-out kapsam dışı)
- Çok hızlı geliştirme (günde birden fazla release) = sık breaking change riski; ayrıca Git LFS ile ~240MB test videosu içerdiğinden full klon ağır

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **95.006** · Fork: **8.949** · Açık issue/PR: **318** · Son push: 2026-12-03 · Son sürüm: **v0.10.10** (2026-12-02)
- Son commit: 15 Ekim 2026 (bugün) · Yıldız: ~64.1k · Açık issue: 92 (açık PR: 195) · Son sürüm: v0.8.161 (15 Ekim 2026)
- Değerlendirme: **aktif** — 7 ayda 64k yıldız, 5.590 commit; çok yoğun geliştirme ve hızlı release temposu

## Best practices
- **Claude Code ile video üretimi:** Plugin marketplace üzerinden versiyonlu kur → `/hyperframes:hyperframes` ile başla; diğer ajanlarda (OpenCode dahil) `npx skills add heygen-com/hyperframes` core set'i kur, `npx hyperframes skills update` ile güncel tut
- **İlk proje döngüsü:** `npx hyperframes init my-video` → `preview` (live reload, tarayıcıda) → `lint`/`check` → `render`; iterasyonu hep preview'da yap, pahalı render'ı sona sakla
- **Render öncesi doğrulama:** `lint` + `validate` ile üst üste binen yazılar, prompt metni sızması, eksik asset gibi hataları yakala — boşa render harcamazsın
- **Hazır blok önceliği:** efekt/geçiş için elle kod yazmadan önce `hyperframes add <blok>` / catalog'a bak; ajanın gereksiz Three.js/Lottie over-engineering'ini böyle engellersin
- **Medya kurallarına uy:** video/audio kontrollerini (play/pause/currentTime) script'ten elle yönetme — framework sahiplenir; videoyu animasyon için wrapper div içine al
- **Ölçekli üretim:** hacim için AWS Lambda render (`lambda deploy/render`) veya HeyGen cloud render kullan; CI'da deterministik render ile video regression testi kur

## Alternatifler
- **Remotion** — React ekibiysen, olgun ekosistem (Remotion Lambda, şablonlar, tutorial'lar) ve JSX tabanlı geliştirme istiyorsan HyperFrames yerine onu seç (not: kaynak-erişimli ticari lisans)
- **Revideo / Motion Canvas** — TypeScript kodu ile tamamen ücretsiz, açık kaynak video/motion graphics istiyorsan
- **After Effects (+ Bodymovin/Templater)** — tasarımcı eliyle sinematik kalite ve manuel kontrol gerektiren işlerde
- **FFmpeg / MoviePy script'leri** — basit birleştirme/kırpma pipeline'ları için framework'e hiç gerek yok
- **HeyGen (SaaS)** — avatar, dublaj ve yayınlama gereken pazarlama videolarında; HyperFrames ise render katmanı olarak yanında kullanılabilir

## Karar özeti
- ✅ **Kullan:** HTML/CSS bilen ekiplerle; ajanlarla otomatik/ölçekli video üretiminde; CI'da deterministik motion graphics'te; marka videolarını kod olarak versiyonlamak istediğinde
- ❌ **Kullanma:** Kod yazmayan son kullanıcılar için; avatar/dublaj/publishing gereken uçtan uca üretimlerde; React altyapısına yatırım yapmış ve olgun ekosistem isteyenlerde; tek seferlik ağır sinematik 3D işlerinde
