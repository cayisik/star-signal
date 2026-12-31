# hyperframes — HTML/CSS ile yazılan sayfaları deterministik MP4 videoya çeviren açık kaynak, ajan-öncelikli video render framework'ü

**Repo:** https://github.com/heygen-com/hyperframes · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Bir videoyu HTML dosyası olarak yazarsın; elementlere `data-start`, `data-duration`, `data-track-index` gibi öznitelikler ekleyip animasyonları (GSAP, Lottie, CSS, Three.js, WAAPI…) bağlarsın. HyperFrames bunu headless Chrome'da kare kare render edip FFmpeg ile MP4'e çevirir — aynı girdi her seferinde aynı videoyu üretir. HeyGen tarafından geliştiriliyor ve özellikle AI kodlama ajanlarının video üretmesi için tasarlanmış (21 hazır ajan skill'i ile).

**Kurulum notu.** [package.json](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `bun 1.4.4`. Bağımlılık bildiriminde `yaml` yer alıyor. Paketin tanımladığı betikler arasında `dev`, `build`, `build:core` ve `build:lambda-handler` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/heygen-com/hyperframes/tree/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec) GitHub tarafından listelenen 12337 dosyanın 32 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `packages/` (7734), `registry/` (1695) ve `docs/` (1443). `packages/` altında en sık görülen uzantıların dağılımı 5864 `.ts`, 637 `.tsx` ve 342 `.html`. Test adlandırmasına uyan 3849 kaynak dosyası arasında [scripts/tsc-build.test.mjs](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/scripts/tsc-build.test.mjs) ve [scripts/cli-options.test.ts](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/scripts/cli-options.test.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 33 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/.github/workflows/ci.yml) ve [.github/workflows/docs.yml](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/.github/workflows/docs.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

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
- **Veri tarihi 2026-12-22:** Yıldız: **111.674** · Fork: **10.484** · Açık issue/PR: **303** · Son commit: **2026-12-22** · Son sürüm: **v0.10.60** (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — 2026-12-22 hem yeni commit hem v0.10.60 sürümü çıkmış; günlük geliştirme ve sürüm temposu sürüyor.

## Best practices
- **Claude Code ile video üretimi:** Plugin marketplace üzerinden versiyonlu kur → `/hyperframes:hyperframes` ile başla; diğer ajanlarda (OpenCode dahil) `npx skills add heygen-com/hyperframes` core set'i kur, `npx hyperframes skills update` ile güncel tut
- **İlk proje döngüsü:** `npx hyperframes init my-video` → `preview` (live reload, tarayıcıda) → `lint`/`check` → `render`; iterasyonu hep preview'da yap, pahalı render'ı sona sakla
- **Render öncesi doğrulama:** `lint` + `validate` ile üst üste binen yazılar, prompt metni sızması, eksik asset gibi hataları yakala — boşa render harcamazsın
- **Hazır blok önceliği:** efekt/geçiş için elle kod yazmadan önce `hyperframes add <blok>` / catalog'a bak; ajanın gereksiz Three.js/Lottie over-engineering'ini böyle engellersin
- **Medya kurallarına uy:** video/audio kontrollerini (play/pause/currentTime) script'ten elle yönetme — framework sahiplenir; videoyu animasyon için wrapper div içine al
- **Ölçekli üretim:** hacim için AWS Lambda render (`lambda deploy/render`) veya HeyGen cloud render kullan; CI'da deterministik render ile video regression testi kur

**Uygulama örneği.** İlk karede gereken yazı tipini ve görselleri önceden hazır edin. Aynı sahnenin orta karesini doğrudan o zamana atlayarak ve baştan oynatarak karşılaştırın. İki sonuç farklıysa önce zamanı dışarıdan alan animasyonlarla kendi saatini kullanan işlemleri ayırın.

İlgili kaynak — [DESIGN.md](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/DESIGN.md).

## Alternatifler

- **[bloodshot](https://star-signal.winternai.workers.dev/repos/bloodshot/)** — tıklamak yerine kodla film yazdığınız, Blood dilinde tek ~5 MB'lık yerel ikili dosyaya derlenen kod-öncelikli film stüdyosu.
- **[motionscript](https://star-signal.winternai.workers.dev/repos/motionscript/)** — JavaScript ve TypeScript sahnelerini videoya dönüştüren komut satırı aracı.
- **[motionmaxxing](https://star-signal.winternai.workers.dev/repos/motionmaxxing/)** — Bir kodlama ajanıyla hareketli grafik hazırlarken sahne düzeni ve animasyon zamanlaması konusunda tasarım rehberliği arıyorsanız.
- **[openfilm](https://star-signal.winternai.workers.dev/repos/openfilm/)** — kodlama ajanını video ajanına çeviren, filmi HTML sayfaları ve düzenlenebilir film.html olarak yazan açık kaynak araç.
- **[cinecode](https://star-signal.winternai.workers.dev/repos/cinecode/)** — Bir filmi sahne sahne kodlamak ve her karenin nasıl çizildiğini ajanla birlikte değiştirmek isteyenler için uygun.

## Karar özeti
- ✅ **Kullan:** HTML/CSS bilen ekiplerle; ajanlarla otomatik/ölçekli video üretiminde; CI'da deterministik motion graphics'te; marka videolarını kod olarak versiyonlamak istediğinde
- ❌ **Kullanma:** Kod yazmayan son kullanıcılar için; avatar/dublaj/publishing gereken uçtan uca üretimlerde; React altyapısına yatırım yapmış ve olgun ekosistem isteyenlerde; tek seferlik ağır sinematik 3D işlerinde
