# VoiceStudio — kendi makinenizde çalışan, açık kaynak ElevenLabs alternatifi: klonlama, ses tasarımı, dublaj, dikte ve sesli kitap

**Repo:** https://github.com/debpalash/voicestudio · **Dil:** Python (Electron/TypeScript masaüstü arayüzü) · **Lisans:** AGPL-3.0

## Ne işe yarar?
Sesi buluta göndermeden, kendi bilgisayarında konuşma üreten bir masaüstü uygulaması. Kısa bir kayıttan ses klonluyor ("3 saniye yeter" iddiası), tarifle sıfırdan ses tasarlıyor, videoyu altyazılayıp çevirip aynı zamanlamayla yeniden seslendiriyor (dublaj), dikte ve transkripsiyon yapıyor, uzun metinleri bölümlü sesli kitaba çeviriyor. Motorlar takılıp çıkarılabiliyor: varsayılan k2-fsa/OmniVoice, ayrıca CosyVoice 3, IndexTTS 2.5, GPT-SoVITS, VoxCPM2, MOSS-TTS, KittenTTS gibi 20'den fazla TTS; WhisperX, Faster-Whisper, Parakeet, Moonshine gibi 9+ ASR motoru.

## Kullanım alanları
- Türkçe (ve 646 dil iddiasındaki diğer dillerde) video seslendirme ve dublaj; konuşmacı bazlı zamanlama korunuyor.
- Kendi sesinle ya da izinli bir sesle anlatıcı/sesli kitap üretmek (bölüm bölüm, kuyrukta).
- Gizli veya müşteriye ait ses kayıtlarını buluta çıkarmadan transkripsiyon ve dikte.
- Yazılımcı tarafında: yerel OpenAI uyumlu API, MCP sunucusu, CLI ve izlenen klasörlerle kendi uygulamana/ajana ses katmanı eklemek.
- Prodüksiyon öncesi hızlı prototip: tarifle ses denemek, farklı motorları aynı metinde karşılaştırmak.
- Offline/air-gapped ortamda çalışan ses istasyonu (Docker imajı, tek makinede).

## Avantajlar
- **Gerçekten yerel ve hesapsız:** Klonlama, dublaj ve transkripsiyon makinede çalışıyor; ücretsiz sürüm için hesap veya bulut zorunlu değil. Veri gizliliği önemli işlerde en güçlü tarafı bu.
- **Tek uygulamada bütün ses hattı:** Klonlama + tasarım + dublaj + dikte + transkripsiyon + sesli kitap + ses ayrıştırma/konuşmacı ayrımı aynı arayüzde; ayrı ayrı araç zinciri kurmaya gerek yok.
- **Motor bağımsız:** 20+ TTS ve 9+ ASR motoru arasında geçiş var; bir model kötüyse diğerini kurup aynı akışta deneyebiliyorsun. Yeni modeller (IndexTTS 2.5, MOSS-TTS v1.5, VoxCPM2) hızla ekleniyor.
- **Entegrasyon yüzeyi geniş:** Yerel API, MCP, CLI, Docker, izlenen klasörler ve ajan becerisi (`npx skills add debpalash/VoiceStudio`) var. Kendi hattına gömmek kolay.
- **Olağanüstü hareketli:** 7 ayda 113 bin yıldız, 169 katkıcı, son haftada 100+ commit; hata bildirimleri P0/P2 etiketleriyle sınıflandırılıp günler içinde kapatılıyor. Trendshift'te ayın reposu seçilmiş.
- **Dokümantasyon ciddi:** Kurulum, performans, motor kataloğu, model lisans envanteri, sorun giderme ve "ajanla kur" rehberleri ayrı ayrı yazılmış; Türkçe README de var.

## Dezavantajlar
- **AGPL-3.0, ticari gömme için ciddi kısıt:** Uygulamayı bir web servisi olarak sunarsan (ağ üzerinden kullandırırsan) değişikliklerini AGPL ile açmak zorundasın. Kapalı ürün içine gömmek isteyen için tek yol ücretli Pro/ticari lisans. Model ağırlıklarının lisansı ayrıca model bazında değişiyor (`docs/licensing/model-inventory.md`).
- **Çok genç ve hype ağırlıklı:** Nisan 2026'da açılmış; 113 bin yıldızın ne kadarı gerçek üretim kullanımı, ne kadarı trending etkisi belirsiz. Çekirdek ekip 2 kişi; sürdürülebilirlik riski tek kişiye bağlı.
- **Kurulum/arka uç kırılganlığı henüz kapanmadı:** Açık issue'larda Windows'ta `spawn UNKNOWN` / `NATIVE_ACCESS_VIOLATION` ile backend çökmesi, AMD ROCm'da `HIPBLAS_STATUS_ALLOC_FAILED`, VoxCPM2 kurulum hatası gibi P0/P2 başlıklar var. Windows kurulumu imzasız (SmartScreen uyarısı).
- **Ağır:** Masaüstü kurulumları 230–290 MB, Android APK 137 MB; modeller ayrıca indiriliyor ve çok GB tutuyor. 16 GB RAM'de tarayıcıyla birlikte çalışırken bellek baskısı ve backend ölümü raporlanıyor.
- **Platform asimetrisi:** Intel Mac'te yerel motor yok, uzak backend gerekiyor; Android/iOS "preview"; Windows'ta PyTorch GPU hızlandırma yalnızca NVIDIA/CUDA — AMD/Intel kartlar PyTorch motorlarında CPU'ya düşüyor (GGUF/Vulkan istisnası).
- **Açık çekirdek modeli:** Ücretsiz sürüm AGPL, Pro kapalı kaynak ve ücretli, Cloud "yakında". Bugün ücretsiz olan bazı yeteneklerin yarın ücretli katmana taşınma riski var.
- **Katkı sürtünmesi:** İlk PR'dan önce CLA imzalamak gerekiyor (sabit issue #2586); kurumsal katkı için hukuk onayı ister.
- **"646 dil" motorun iddiası:** Dil sayısı ve kalite motordan motora değişiyor; Türkçe kalitesi seçtiğin motora bağlı, sabit değil.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **121.986** · Fork: **13.638** · Açık issue/PR: **16** · Son push: 2026-12-03 · Son sürüm: **v0.5.8** (2026-11-12)
- Son commit: **18 Kasım 2026** · Yıldız: **113.796** · Açık issue/PR: **49** (gerçek issue'ların çoğu son 4 günün hata bildirimleri) · Son sürüm: **v0.5.8** (12 Kasım 2026; `v0.5.9-beta.6` yolda)
- Kuruluş: 9 Nisan 2026 · 12.660 fork · 169 katkıcı · siteye göre 596 bin indirme, 103 bin Docker çekimi · Trendshift ayın #1 reposu
- Değerlendirme: **aktif** — günlük commit, haftalık beta, hızlı issue triyajı; olgunluk ve uzun vadeli kararlılık henüz kanıtlanmadı

## Best practices
- **Senaryo:** Apple Silicon Mac'te ilk kurulum → **Nasıl kullanılır:** `brew tap debpalash/tap && brew install --cask debpalash/tap/voicestudio`; açtıktan sonra Settings → Performance → Device bölümünde `mps` ve "GPU active" gördüğünü doğrula. İlk açılışta yalnız varsayılan OmniVoice modelini indir, diğer motorları ihtiyaç oldukça ekle.
- **Senaryo:** Türkçe video dublajı → **Nasıl kullanılır:** Dub çalışma alanında videoyu yükle, transkripsiyon + çeviri sonrası her konuşmacının zamanlamasını kontrol et; uzun cümlelerde sesin hızlandığını görürsen metni kısalt veya cümleleri böl. Kaliteyi ikinci üretimden sonra değerlendir (ilk üretim model yüklemesi yüzünden yavaştır).
- **Senaryo:** Sesli kitap/uzun metin → **Nasıl kullanılır:** Stories/kuyruk akışını kullan, metni bölümlere ayır; klon profilinde "Transcript" alanını doldur — boş kalırsa her üretimde Whisper transkripsiyonu tekrar çalışır ve süreç yavaşlar (`docs/performance.md`).
- **Senaryo:** Kendi uygulamana/ajanına ses eklemek → **Nasıl kullanılır:** Yerel OpenAI uyumlu API'yi ya da MCP sunucusunu kullan; Docker'da `OMNIVOICE_API_KEY` üret ve portu `127.0.0.1`'e bağla (README'deki örnek). İnternete açık bırakma; API anahtarı olmadan çalıştırma.
- **Senaryo:** Ticari/müşteri işi → **Nasıl kullanılır:** Önce lisans kararını ver: AGPL ile uyumlu kullanım mı, Pro/ticari lisans mı? Ardından seçtiğin motorun model lisansını `docs/licensing/model-inventory.md`'den doğrula; klonlamada yazılı izin ve AI etiketi kuralını atlama.
- **Senaryo:** Kararsız kurulum/sürüm → **Nasıl kullanılır:** Kararlı sürümde kal (`v0.5.8`), beta'yı ayrı makinede dene; backend çökerse Settings → About → Run self-check (`/system/diagnose`) çıktısını issue'ya ekle — bakım ekibi hata ayıklamayı bu çıktı üzerinden yürütüyor.

## Alternatifler
- **ElevenLabs** — bulut, ticari, en yüksek doğallık ve hazır ses kütüphanesi; veri dışarı çıkar, abonelik ücretli.
- **Coqui XTTS v2** — yerel, çok dilli klonlama, hafif ve olgun; tek başına TTS, dublaj/dikte/sesli kitap hattı yok.
- **F5-TTS / GPT-SoVITS** — açık kaynak, güçlü klonlama ve topluluk; kurulumu elle, birleşik arayüz ve dublaj akışı yok.
- **Kokoro / Piper** — CPU'da çok hızlı ve küçük; gerçek klonlama, dublaj ve ses tasarımı yok.
- **VoxCPM2 Türkçe** ([yerel analiz](voxcpm2-turkce-ses-tasarimi.md)) — 4 GB kartta Türkçe odaklı ses tasarımı; kapsamı tek iş, VoiceStudio'nun çoklu motor/hat esnekliği yok.
- **macOS'ta dikte için betterwispr** ([yerel analiz](betterwispr.md)) — yalnız dikte; VoiceStudio'nun dikte widget'ı yeterliyse ayrı araç gerekmez.

## Karar özeti
- ✅ **Kullan:** Sesin makineden çıkmaması gerekiyorsa, klonlama + dublaj + dikte + sesli kitabı tek arayüzde istiyorsan, elinde Apple Silicon veya NVIDIA'lı bir makine varsa, motorları deneyerek kendi kalite/hız dengesini kurmak istiyorsan.
- ❌ **Kullanma:** Kapalı kaynak bir ürüne gömmeyi veya ağ servisi olarak satmayı planlıyorsan (AGPL); kurumsal SLA ve uzun vadeli bakım garantisi şart mı; Intel Mac veya AMD/Intel GPU'da PyTorch hızlandırma bekliyorsan; üretim hattını henüz 7 aylık, tek ana geliştiriciye bağlı bir projeye emanet etmek istemiyorsan.

> İnceleme temeli: GitHub API (meta, sürüm, commit, issue), repodaki README/dokümanlar ve resmî site. Uygulama kurulup çalıştırılmadı; ses kalitesi ve performans iddiaları doğrulanmadı.
