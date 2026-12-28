# stickman-video-director — AI ajanına tek mesajla çubuk adam (stickman) anlatım videosu çektiren Agent Skill

**Repo:** https://github.com/doorlessai/stickman-video-director · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Claude Code, Codex gibi dosya okuyup komut çalıştırabilen AI ajanlarına kurulan bir "beceri" (skill) paketi: konu, makale, link veya senaryo verirsin, ajan senaryo + seslendirme + altyazı + ses efektli, 16:9 ya da 9:16 bir çubuk adam videosunu uçtan uca üretir. İki yol var: **A (Model Engine)** video üretim modellerine (Google Flow öneriliyor) sahne sahne prompt/clip üretir; **B (Code Engine)** hiç video modeli kullanmadan karakter/sahne görsellerini üretip animasyonu kod yazdırıp FFmpeg ile yerelde render eder. 20 hazır stil (A1–A10, B1–B10: minimal çizgi, tahta animasyon, piksel, Yunan mitolojisi, retro TV vb.) ve 890+ hazır ses/müzik paketi gelir. Kod tabanı ajanın okuyacağı talimat + Python/Node scriptlerinden oluşur, kendi başına çalışan bir uygulama değildir.

## Kullanım alanları
- Yüz göstermeyen YouTube/Shorts/TikTok kanalları için haftalık çubuk adam anlatım videosu üretmek
- Blog yazısı, haber linki veya kaba bir fikri 60 saniyelik senaryo + sahne planına çevirmek
- Video modeli kredisi harcamadan, mevcut Codex/Claude Code kotasıyla yerelde B stilinde video render etmek
- B9 ile VideoScribe/Doodly benzeri tahta animasyon, B3/B7/B9 gibi sıfır API'li saf kod stilleri denemek
- Biten videoya kapak görseli, başlık, açıklama ve sabit yorum paketi üretmek (Thumbnail & Publishing Kit)

## Avantajlar
- Lisans MIT, ücret/abonelik yok; B yolu video modeli kredisi harcamaz, sadece ajan kotası + isteğe bağlı görsel/ses API'si
- 20 stil, iki mod, 16:9/9:16, seslendirme/altyazı/SFX ve 890+ lisanslı ses kütüphanesi tek pakette
- "20 saniyelik sesli ön izleme onayı" kapısı: tüm videoyu yakmadan önce tarz ve tempoyu görüp düzeltebiliyorsun
- Olgun mühendislik: 646 test, CI, 10 dilde README, Windows/macOS/Linux notları; Argusic bağımsız testinde temiz makinede 96/100 ile "çalışıyor" sonucu
- Aktif bakım: neredeyse her gün commit ve sürüm; hata bildirimlerine hızlı kapanış (ör. B4 bellek sızıntısı #129, Windows yol hatası #189 düzeltildi)
- Yerel çalışır, telemetri yok; API anahtarları yalnızca ortam değişkeninden okunur

## Dezavantajlar
- Ajanın yeteneğine bağımlı: README Codex/Claude Code öneriyor; bir kullanıcı Gemini Pro ile B stillerinde kod üretilemediğini bildirdi (#194). Zayıf modelle çıktı kalitesi düşer
- B modunda "animasyon" ağırlıklı olarak illüstrasyon + mikro hareket: karakter poz atlasından birkaç kareyle oynatılıyor, akıcı aksiyon beklenmemeli (bağımsız inceleme)
- Kurulum yüzeyi geniş: Node 20+, Python (Pillow/numpy/scipy), FFmpeg, `@napi-rs/canvas`, `sharp`; sürüm çakışmaları ve headless sunucuda font farkı test hatası çıkarabiliyor
- Repo ~1 GB (binlerce görsel/ses/demo MP4); klonlama ve disk maliyeti yüksek, skill talimat dosyaları çok uzun (bağlam tüketir)
- A yolu video modeli kredisi yakar; kaliteli sonuç için Google Flow gibi ücretli platform öneriliyor — "tamamen ücretsiz" sadece iskelet için geçerli
- Güvenlik tarayıcıları bu kadar çok script/talimat içeren skill'i şüpheli bulabiliyor (#166: Hermes community scanner 262 bulguyla engelledi, "not planned" kapatıldı); kurumsal ortamda incelemeden kurmayın
- README'de sponsor/ortak bağlantıları ve "yıldız topla, özellik aç" roadmapi var; topluluk algısını ticari pazarlama gölgeleyebilir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **13.076** · Fork: **2.159** · Açık issue/PR: **3** · Son commit: **2026-12-21** · Son sürüm: **v2026.12.21** (2026-12-21) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve sürüm 2026-12-21, yalnız 3 açık issue/PR var; 2026-08-03'teki açılışından beri 4,7 ayda 13.076 yıldıza ulaşmış.

## Best practices
- **İlk deneme (B yolu, kısa video):** Ajanına kurulumu yaptır, `doctor` benzeri ortam kontrolünü çalıştır; 60 saniyelik 9:16 B1 videosu iste ve mutlaka 20 sn ön izlemeyi onayladıktan sonra tam render'ı başlat.
- **Maliyet kontrolü:** Video modeli kredisi harcamak istemiyorsan B3/B7/B9 gibi saf kod stillerini seç; A modunda ilk videoyu düşük çözünürlükte test edip krediyi onay sonrası harca.
- **Uzun filmlerde bellek:** B4 gibi uzun projelerde (10+ dk) render öncesi güncel sürüme geç; eski sürümlerde per-frame canvas sızıntısı 150 GB'a çıkabiliyordu (#129).
- **Windows kullanıcıları:** B8 teslimat testleri backslash yol hatası nedeniyle kırılıyordu (#189); son sürümü kullan, hâlâ hata alırsan raporla.
- **Bağımlılık izolasyonu:** Python 3.11/3.12 venv + Node 20 kur, `B8_PYTHON` gibi env değişkenleriyle doğru yorumlayıcıyı göster; kurumsal makinede scriptleri gözden geçirmeden çalıştırma.
- **İçerik üretimi:** Kendi senaryonu ve sesini ekle; YouTube/TikTok'un yeniden kullanılan içerik politikası ve AI içerik etiketi kuralları için ajanın ürettiği ham çıktıyı olduğu gibi yüklemekten kaçın.

## Alternatifler
- **doorlessai/explainer-video** — 3B Three.js/WebGL sahneler, veri görselleştirme veya repo tanıtım filmi istiyorsan (aynı ekibin kardeş projesi)
- **Remotion / Manim** — Her kareyi elle kodlamayı, tam kontrolü ve tekrarlanabilirliği önemsiyorsan
- **VideoScribe / Doodly** — Sadece tahta animasyonu için GUI'li, kod gerektirmeyen ticari araç istiyorsan
- **InVideo AI / Autoshorts** — Hazır şablonlu, uçtan uca SaaS arayüzü ve abonelik yeterliyse
- **Google Flow / Kling doğrudan** — Sadece A modu videoları üretilecekse, ajan skill'i ara katmanına gerek yoksa

## Karar özeti
- ✅ **Kullan:** Codex/Claude Code gibi güçlü bir kodlama ajanı kullanıyorsan, yüz göstermeyen kanal için düzenli çubuk adam anlatım videosu üretmek istiyorsan, video modeli kredisi ödemeden yerelde B stilinde çıktı almayı ve 20 stil denemeyi istiyorsan.
- ❌ **Kullanma:** Ajan kod yazamıyorsa veya Gemini gibi B kodunda zayıf bir modelle çalışacaksan; akıcı, sinematik karakter animasyonu bekliyorsan (B modu bunu vermez); disk/bağımlılık yükü ağır geliyorsa; kurumsal güvenlik tarayıcısı olan bir ortamda inceleme yapmadan kuracaksan.
