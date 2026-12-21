# Compositor — Apple silicon Mac'ler için Photoshop tarzı katmanlı, açık kaynak görsel düzenleyici

**Repo:** https://github.com/robbietilton/Compositor · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Compositor, Adobe Photoshop'a ücret ödemek istemeyen ama GIMP'in arayüzüne alışamayan macOS kullanıcıları için yazılmış native bir fotoğraf/görsel kompozisyon editörü. Katmanlar, klasörler, katman maskeleri, kırpma maskeleri, Photoshop'un blend mode sırası, ayar katmanları, GPU'da işlenen katman efektleri (stroke, drop shadow, glow), seçim araçları, rötuş fırçaları, Type/Shape araçları ve Camera Raw filtresi gibi Photoshop akışını taklit eden bir set sunuyor. Proje dosyası (`.comp`) aslında bir klasör: PNG katmanları + manifest; bu yüzden MCP destekli AI uygulamaları (ChatGPT, Claude, Claude Code) ayarlardan "Allow MCP control" açıldığında ajan doğrudan projede katman ekleyip boyayabiliyor, dışa aktarabiliyor.

## Kullanım alanları
- Mac'te reklam/UI görseli, ürün fotoğrafı ve sosyal medya grafiği kompozisyonu (RGB, ekran odaklı işler)
- Fotoğraf son işleme: renk düzeltme, spot healing, klon damga, arka plan kaldırma, film/vintage efektleri (Retro Print, halftone, grain)
- Photoshop'tan geçiş yapmak isteyen bireysel tasarımcı: klavye kısayolları Photoshop düzeniyle aynı ve yeniden atanabilir
- AI ajanı ile görsel üretimi: Claude/ChatGPT'nin MCP üzerinden katman ekleyip metin yazması, boyaması, PNG/PDF dışa aktarması
- Kendi iş akışına göre fork'layıp özellik eklemek/çıkarmak isteyen geliştiriciler için açık Xcode projesi
- Oyun dokusu kanal paketleme (Channel Pack ile RGB+A katmanlarını PNG'ye paketleme, RGB Split → Split to Layers)

## Avantajlar
- Ücretsiz ve MIT lisanslı; imzalı, notarize edilmiş indirme, otomatik güncelleme ve Homebrew cask (`brew install --cask robbietilton-compositor`)
- Photoshop alışkanlıklarına yakın: blend mode sırası, `⌘E` merge, `B`/`E` fırça-silgi, sayı etiketini sürükleyerek değiştirme, yeniden atanabilir kısayollar, komut arama (`⌘F`)
- Katman efektleri GPU'da render ediliyor ve canlı düzenlenebilir; ayar/filtre katmanları, maskeler, akıllı olmayan ama yıkıcı olmayan dönüşümler (taşıma/ölçek/döndürme)
- Zengin format girişi: JPEG, PNG, HEIC, TIFF, WebP, SVG, PDF (her sayfa katman), animasyonlu GIF, camera RAW, PSD/PSB (8-bit RGB, sınırlı düzenlenebilirlik raporuyla)
- MCP entegrasyonu kutudan çıkar: ayrı sunucu/port yok, `compositor-mcp` uygulama içinden çalışıyor; ajanlar düzenlemeyi normal geri alma geçmişine yazıyor
- Çok hızlı hareket: 3 ayda 19K+ yıldız, 1.927 fork; Eylül'den Aralık'a v2.0'a ulaşmış, neredeyse günlük sürüm

## Dezavantajlar
- Yalnızca macOS 26.0+ ve Apple silicon; Intel Mac, Windows, Linux yok (topluluk portları resmi değil ve desteklenmiyor)
- Yeni proje (Eylül 2026'da açıldı), tek geliştirici: bakım riski ve dosya formatı/`.comp` şemasının değişme riski yüksek
- CMYK yok, PSD/PSB içe aktarımı 8-bit RGB ile sınırlı; baskı öncesi (prepress) işlerde kullanılamaz; CMYK PSD'ler açılmaz
- PSD gidiş-dönüşü kayıpsız değil: akıllı nesneler, akıllı filtreler, dikey metin ve karmaşık vektörler raster'e dönüşür; büyük PSD'lerde katmanlar tuvale kırpılabilir
- Üretken AI özellikleri (generative fill, upscale, metinden görsel) bilinçli olarak yok; geliştirici AI özelliklerini v2 için askıya almış
- Sadece İngilizce; çeviri PR'ları kabul edilmiyor. Doğrusal geri alma zinciri var, Photoshop'taki History paneli/snapshot yok (topluluk incelemelerinde belirtilen eksik)
- 17 açık issue düşük görünse de erken aşamada bazı temel istekler (perspektif düzeltme, tuvale göre döndürme vb.) hâlâ açık olabiliyor; yıldız artışı hızlı, olgunluk kanıtı değil

## Repo sağlığı
- **Canlı (2026-12-21):** Son commit: 2026-12-19 · Yıldız: **19.338** · Fork: **1.927** · Açık issue: **17** · Son sürüm: **v2.0** (2026-12-19) · Oluşturulma: 2026-09-16
- Değerlendirme: **aktif** — son commit ve son sürüm aynı hafta içinde, sürümler haftada birkaç kez çıkıyor; ancak genç ve tek kişilik proje.
- Not: issue sayısı GitHub'ın `open_issues_count` değeri (PR'ları da içerebilir). Lisans MIT, arşivlenmemiş, varsayılan dal `main`.

## Best practices
- **Pilot dönüşüm (PSD arşivi olan ekip):** Bir temsili PSD'nin kopyasını aç → dönüşüm raporunu oku → maskeleri, efektleri ve metni kontrol et → PNG/JPEG dışa aktarıp orijinalle piksel karşılaştırması yap. Orijinali her zaman sakla; `.comp`'a taşımadan önce doğrula.
- **AI ajanıyla kullanım:** Compositor → Settings → General → "Allow MCP control" aç; Claude Code için "Copy Setup" çıktısını Terminal'e yapıştır. Önce `list_projects`/`get_project` ile aktif projeyi doğrula, işi `preview` + `undo/redo` ile denetle; güvenmediğin AI uygulamasını bağlama (ayar hesabındaki tüm AI uygulamaları için geçerli).
- **Ekran işleri için varsayılan seçim:** sRGB/P3 hedefli sosyal medya, UI, ürün görseli işlerinde doğrudan kullan; baskı işi gelirse CMYK gerektiren dosyaları baştan Photoshop/Affinity'de tut.
- **Homebrew ile kurulum ve güncelleme:** `brew install --cask robbietilton-compositor`; güncellemeleri uygulamanın imzalı otomatik güncelleyicisine bırak, fork'tan kendin derlersen Xcode 26 + Apple Developer ID/notarization bilgileri repoda olmadığından kendi `scripts/release.sh` kimliklerini kurman gerekir.
- **Performans testi:** Yüksek yarıçaplı fırça ve 350 MB üzeri katmanlı PSD'lerde bellek kullanımını kendi Mac'inde ölç (topluluk testi 1500px yumuşak fırçada Metal tamponlarının 45 MB'tan 380 MB'a çıktığını bildirdi); büyük işlerde katmanları gruplara ayırıp dışa aktar.

## Alternatifler
- **GIMP 3.x** — Windows/Linux/Intel Mac dahil her yerde çalışsın, 25+ yıllık olgunluk ve Python eklentileri önemliyse (arayüzü Photoshop'a daha uzak)
- **Krita** — dijital boyama/illüstrasyon ve geniş fırça seti öne çıkıyorsa, çapraz platform
- **Photopea** — kurulum/macOS 26 şartı olmadan tarayıcıdan PSD ağırlıklı düzenleme gerekiyorsa (web, reklamlı, büyük dosyada bellek sınırı)
- **Adobe Photoshop / Affinity Photo** — CMYK prepress, akıllı nesneler, tam PSD gidiş-dönüşü ve profesyonel destek şartsa
- **Pixelmator Pro** — Mac'te garantili bakım ve olgun araç seti isteyen, ücret ödemeye razı kullanıcılar için
- **CompositorWindows / Composa / CompositorLX** — resmi olmayan topluluk portları; Windows/Linux'ta denemek istersen ama desteklenmediklerini bilerek

## Karar özeti
- ✅ **Kullan:** Apple silicon Mac + macOS 26 kullanıyorsan, işin ekran/RGB kompozisyon ve rötuşsa, Photoshop kısayollarına alışkınsan ve ücretsiz/açık kaynak + AI ajan entegrasyonu istiyorsan; PSD arşivini test edip kademeli geçiş yapacaksan.
- ❌ **Kullanma:** CMYK baskı öncesi işler, akıllı nesneli/vektörel PSD'lerin kayıpsız gidiş-dönüşü veya üretken AI özellikleri şartsa; Windows/Linux/Intel Mac ekibiysen; uzun vadeli kurumsal destek ve olgunluk (tek geliştirici, 3 aylık proje) arıyorsan.
