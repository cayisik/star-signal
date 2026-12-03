# explainroo — yerel araçlarla anlatımlı video ve ürün demosu üreten kodlama ajanı iş akışı

**Repo:** https://github.com/vincentsch/explainroo · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
explainroo, Claude Code, Codex ve diğer kodlama ajanlarına konu anlatımı veya ürün demosu için MP4 üretmeyi sağlayan açık kaynaklı bir iş akışıdır. Ajan `script.md` ile seslendirme metnini, `scenes.js` ile sahneleri tanımlar; Kokoro yerelde ses üretir, Whisper kelime zamanlamasını çıkarır, Chrome kareleri çizer, ffmpeg videoyu birleştirir. Varsayılan akış yereldir; ElevenLabs veya OpenRouter gibi isteğe bağlı hizmetler seçilirse bu entegrasyonlar yerel kalmaz.

## Kullanım alanları
- YouTube, Shorts, TikTok ve Reels için anlatımlı açıklayıcı videolar
- SaaS arayüzlerinin koddan/site üzerinden yeniden çizildiği ürün demoları
- Grafik, matematik formülü ve adım adım kod gösteren öğretici videolar
- Aynı içeriği farklı boyutlarda ve sekiz dilde üretmek
- Altyazı, GIF, şeffaf MOV veya gömülebilir web oynatıcı hazırlamak

## Avantajlar
- Ses, zamanlama ve render varsayılan olarak yerel çalışıyor; API anahtarı zorunlu değil
- Düzenlenebilir sahne kodu ve farklı görsel temalar sunuyor
- Altyazı, kapak, YouTube bölümleri ve çoklu formatlar aynı üretim akışında
- Layout, telaffuz ve render kontrolleriyle çıktıyı gözden geçirmeyi kolaylaştırıyor
- README, Linux/macOS/Windows testlerini ve v0.4.1’de kamera/etiket yerleşimi düzeltmelerini kaydediyor

## Dezavantajlar
- Çok yeni ve tek geliştiricili: repo 25 Eylül 2026’da açılmış; gerçek kullanıcı ve bakım geçmişi sınırlı
- Ajanın oluşturduğu senaryolar/sahneler editoryal kontrol ister; otomatik kontroller tüm hataları yakalamaz
- Node.js 20.11+, ffmpeg ve Chrome/Chromium kurulumu gerekir; ilk kurulum yaklaşık 400 MB model indirir
- Başka diller için ek bağımlılıklar var: espeak-ng; Japonca/Çince için Python ve misaki
- Yerel üretim işlemci ve zaman kullanır; isteğe bağlı ElevenLabs/OpenRouter kullanımı ayrıca ücretli olabilir
- Çizim ve UI demo estetiğine uygundur; fotogerçekçi video veya klasik video düzenleyici değildir

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **1.569** · Fork: **168** · Açık issue/PR: **11** · Son push: 2026-11-30 · Son sürüm: **v0.6.2** (2026-11-21)
- Son commit: **20 Ekim 2026** · Yıldız: **661** · Açık issue: **0** · Son sürüm: **v0.4.1 (20 Ekim 2026)**
- Değerlendirme: **Aktif fakat erken aşama.** Ekim içinde hızlı sürüm çıkarmış; son commit ve sürüm aynı tarihte. GitHub sayfasındaki güncellenme zamanı yeni kod commit’i anlamına gelmiyor.

## Best practices
- **Eğitici video:** Önce kısa senaryo taslağı oluştur; sahne metnini ve telaffuzu yayın öncesi dinleyip düzelt.
- **SaaS demosu:** Ajanın gerçek ekranı doğru yeniden kurduğunu kontrol et; gerçek ürün verisi/kişisel bilgileri demo girdisine koyma.
- **Dikey ve yatay yayın:** Hedef boyutlarda ayrı render et; küçük ekran kontrolüyle metin taşmalarını ve okunurluğu doğrula.
- **Yerel gizlilik:** Üretimin yerel kalması önemliyse ElevenLabs/OpenRouter gibi isteğe bağlı dış servisleri kullanma.
- **Teslim:** MP4’ün yanında altyazı ve kapak görselini incele; otomatik kontrolleri insan incelemesinin yerine koyma.

## Alternatifler
- **Remotion** — React tabanlı programatik video ve otomatik render boru hattı için.
- **Motion Canvas** — animasyonu sahne sahne oluşturup kontrol etmek için.
- **Manim** — matematik ve algoritma odaklı hassas animasyonlar için.
- **OBS veya Screen Studio** — gerçek uygulama ekranını kaydetmek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Kodlama ajanıyla anlatımlı, grafik ağırlıklı video veya ürün demosu üretmek; yerel ve tekrarlanabilir bir akış denemek istiyorsan.
- ❌ **Kullanma:** Olgun, arayüz tabanlı video editörü; fotogerçekçi üretim veya insan denetimi gerektirmeyen kusursuz otomasyon arıyorsan.
