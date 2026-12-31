# Concat — MCP destekli, tamamen yerel çalışan açık kaynak CapCut alternatifi video editörü

**Repo:** https://github.com/jub0t/Concat · **Dil:** Rust · **Lisans:** AGPL-3.0

## Ne işe yarar?
Concat; macOS, Windows, Linux ve Android'de çalışan, filigran/üyelik/abonelik/yükleme gerektirmeyen yerel bir video editörüdür. Otomatik altyazı, ses ayırma, metinden konuşmaya ve ses klonlama, arka plan kaldırma, keyframe'ler, 100'den fazla efekt/geçiş ve 4K'a kadar dışa aktarma sunar; yapay zekâ modelleri ilk indirmeden sonra çevrimdışı çalışır, görüntü diskinizden çıkmaz. Ayrıca gömülü bir MCP sunucusu (`concat --mcp`) ve JSON-RPC API'si sayesinde yapay zekâ ajanları ve betikler de videoları onunla kesebilir. Henüz beta sürümündedir (README: "çalışıyor ama hâlâ keskin kenarları var"). Kaynaktan derlemek için Rust 1.93+, FFmpeg 7+ geliştirme kütüphaneleri, cmake ve C++ derleyicisi gerekir.

**Depo yapısı.** [İncelenen sürümde](https://github.com/jub0t/Concat/tree/09ec953ff2f3f3659065399c3db1dceb04acd150) GitHub tarafından listelenen 2308 dosyanın 16 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (2061), `assets/` (71) ve `android-native/` (64). `src/` altında en sık görülen uzantıların dağılımı 588 `.rs`, 357 `.toml` ve 211 `.h`. Test adlandırmasına uyan 66 kaynak dosyası arasında [src/crates/concat-mcp/tests/e2e.rs](https://github.com/jub0t/Concat/blob/09ec953ff2f3f3659065399c3db1dceb04acd150/src/crates/concat-mcp/tests/e2e.rs) ve [src/crates/concat-doc/tests/file.rs](https://github.com/jub0t/Concat/blob/09ec953ff2f3f3659065399c3db1dceb04acd150/src/crates/concat-doc/tests/file.rs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 10 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/jub0t/Concat/blob/09ec953ff2f3f3659065399c3db1dceb04acd150/.github/workflows/ci.yml) ve [.github/workflows/nix.yml](https://github.com/jub0t/Concat/blob/09ec953ff2f3f3659065399c3db1dceb04acd150/.github/workflows/nix.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- TikTok, Reels ve Shorts için kısa dikey videoları filigran ve hesap derdi olmadan kesmek
- YouTube videoları, eğitim kayıtları ve ekran görüntülerini çok kanallı zaman çizelgesinde düzenlemek
- Konuşma videolarına otomatik altyazı ve ses temizleme (gürültü/müzikten ses ayırma) uygulamak
- Podcast kliplerini kesip metinden konuşma veya ses klonuyla seslendirme eklemek
- Yapay zekâ ajanlarına (Claude vb.) MCP üzerinden programatik video kurgusu yaptırmak
- Gizlilik hassasiyeti olan kayıtları buluta yüklemeden, tamamen yerelde işlemek

## Avantajlar
- Gerçekten yerel ve ücretsiz: filigran yok, hesap yok, abonelik yok, yükleme yok; indirdiğiniz kurulumla bitiyor
- CapCut tarzı yapay zekâ araçları cihaz üstünde: otomatik altyazı, ses izolasyonu, ses klonlama, arka plan kaldırma/chroma key/maskeler — modeller bir kez iner, sonrası çevrimdışı
- Zengin kurgu seti: çok kanallı ve çok zaman çizelgeli düzen, keyframe eğri editörü, hız rampaları, dondurma/geri sarma, 100+ efekt-geçiş, proxy'lerle akıcı 4K önizleme
- Dışa aktarma donanım kodlayıcınızla H.264, HEVC ve AV1; 4K 60 ve 10-bit renge kadar
- MCP + JSON-RPC ile otomasyona açık: ajanlar ve betikler arayüzü açmadan kurgu yapabilir
- 27 dilde arayüz (Türkçe dahil), aynı proje dosyaları tüm platformlarda

## Dezavantajlar
- Beta ve hızlı hareket ediyor: 0.2.x sürümlerinde, açık sorun sayısı yüksek (406); dışa aktarma takılması ve çökme bildirimleri var (eski Intel HD grafiklerde yazılım render cihazı kaybı gibi, bazıları yeni sürümlerde giderildi)
- İmzalı derleme yok: Windows SmartScreen ve macOS karantina uyarılarını aşmanız gerekir (`xattr -dr com.apple.quarantine` gibi); Windows ARM derlemeleri duraklatılmış (#326)
- Olgun referans editörlere kıyasla efekt/şablon kütüphanesi ve kullanıcı topluluğu daha küçük; profesyonel renk/klip iş akışları hâlâ DaVinci Resolve tarafında
- Lisans karmaşası: AGPL-3.0-or-later copyleft; kodun adı/logo hariç kullanımı için ücretsiz lisans yılda 100.000 USD kazanç sınırına bağlı, üstü ücretli ticari lisans istiyor
- Kaynaktan derleme herkes için değil: Rust + FFmpeg 7+ + cmake zinciri gerekir
- Platform notu: resmi destek macOS/Windows/Linux/Android; bazı tanıtımlardaki "iPhone" iddiası README ile uyuşmuyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **29.029** · Fork: **3.536** · Açık issue/PR: **409** · Son commit: **2026-12-18** · Son sürüm: **v0.2.14** (2026-12-09) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-18, son push 2026-12-21, son sürüm v0.2.14 (2026-12-09); 4 ayda 29.029 yıldız.

## Best practices
- **Kısa video üretimi:** Otomatik altyazıyı yerelden indirip bir kez kalibre edin → metinden konuşmayı/klonlamayı ekleyin → H.264 ile 4K dışa aktarın; filigran ve abonelik adımı olmadığı için toplu üretim hattına uygundur.
- **Gizlilik duyarlı işler:** Ağırlıklı olarak çevrimdışı çalışın; modelleri bir kez Settings üzerinden indirip sonra ağ bağlantısını kesin, görüntüleriniz diskinizden çıkmaz.
- **Ajanla kurgu:** `concat --mcp` ile MCP sunucusunu başlatıp ajana zaman çizelgesi işini devredin; JSON-RPC API ile kendi betiklerinize bağlayın.
- **Risk azaltma:** Büyük projelerde önce kısa bir deneme dışa aktarması yapın, proxy'leri açın, güncel sürümde (v0.2.14+) olduğunuzu doğrulayın; takılan dışa aktarmada çıktı dosya adını değiştirmeyi deneyin.

**Uygulama örneği.** Bir videonun başından yarım saniye kesin ve bağlı sesi dalga biçimindeki belirgin bir noktadan izleyin. Aynı işlemi arayüz ve ajan üzerinden ayrı proje kopyalarında yapın. Dışa aktarılan kare sayısı ve ses başlangıcı uyuşmalı.

İlgili kaynak — [LICENSING.md](https://github.com/jub0t/Concat/blob/09ec953ff2f3f3659065399c3db1dceb04acd150/LICENSING.md).

## Alternatifler

- **[editonny](https://star-signal.winternai.workers.dev/repos/editonny/)** — Claude Code ve Codex için yerel, konuşmayla yönetilen video düzenleme skill’i.
- **[scarlet](https://star-signal.winternai.workers.dev/repos/scarlet/)** — sohbetle kurgu yapıp her değişikliği orijinaliyle karşılaştırmanı sağlayan açık kaynak AI video editörü.
- **[toolkit-video-ia](https://star-signal.winternai.workers.dev/repos/toolkit-video-ia/)** — Claude Code'u yerel video editörüne çeviren, 106 hazır tarzı kopyalayıp uygulayan İspanyolca ajan kiti.
- **[ffmpeg-skill](https://star-signal.winternai.workers.dev/repos/ffmpeg-skill/)** — kodlama ajanlarına yerel FFmpeg ile video kurgulama, altyazı ve platform çıktısı veren Agent Skill.

## Karar özeti
- ✅ **Kullan:** Filigran, hesap ve abonelik olmadan, tamamen yerelde çalışan modern (altyazı, ses ayırma, klonlama) bir editöre ihtiyacın varsa; özellikle kısa dikey videolar ve MCP ile ajan destekli otomasyon için.
- ❌ **Kullanma:** Beta riskini kaldıramayacaksan, olgun ve geniş şablon kütüphanesi şartsa, imzalı derleme/Windows ARM zorunluysa ya da profesyonel renk derecelendirme iş akışına geçiyorsan.
