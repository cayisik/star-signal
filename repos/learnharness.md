# learnharness — Anlamadığın yerden başlayıp kalıcı bilgi grafiğiyle konu öğreten yerel AI öğretmen uygulaması

**Repo:** https://github.com/amosblomqvist/learnharness · **Dil:** TypeScript · **Lisans:** AGPL-3.0

## Ne işe yarar?
LearnHarness (Electron + Next.js) açık kaynak bir masaüstü uygulaması; bir AI ajanını öğretmen olarak kullanır. Önce sorularla anlayışının nerede bittiğini ölçer, hedefe giden bağımlılık haritasını çıkarır, her adımı zaten bildiğin şeyin üstüne kurar; "sesli düşünme" alanlarına yazdığın akıl yürütmeyi ve pratik oturumlarındaki performansı takip eder. Öğrendiklerin önerme ve akıl yürütme zinciri olarak kalıcı bir bilgi grafiğinde birikir, yeni oturumlar sıfırdan başlamaz. Sohbetler, grafik, ayarlar ve API anahtarları cihazında düz dosyalarda durur; model anahtarını sen getirirsin (sağlayıcı API'si, abonelik bağlantısı, kurulu Claude Code CLI veya özel OpenAI uyumlu yerel endpoint).

## Kullanım alanları
- Zor teknik konuları sıfırdan öğrenmek (matematik, fizik, dağıtık sistemler, ML) ve nerede koptuğunu ajanın ölçmesini istemek
- PDF, ders slaytı, fotoğraf ekleyip bunlardan otomatik kırpılmış figürler, görsel anlatımlar ve interaktif demolar üretmek
- Kendi notlarını bilgi grafiğine içe aktarıp fikirler arası bağları ve kaynak oturumları görmek
- Aralıklı, adaptif problem pratiği (ajan soruları ve ipuçlarını senin akıl yürütmene göre değiştirir)
- Kendi plugin'ini yazmak / topluluk plugin kataloğunu kullanmak (MCP SDK ve şablonlar repoda)
- Öğretmen ve öğrenciler için tamamen kendi cihazında çalışan, verisi ve anahtarı yerelde kalan çalışma aracı

## Avantajlar
- Pedagoji odaklı ajan: cevabı basıp geçen değil, boşluğu ölçüp her adımda tahmin → açıklama → kontrol döngüsü kuran; yanlış anlamayı üstüne bir şey eklemeden onarıyor
- Kalıcı bilgi grafiği: oturumlar arası bağlam, fikir bağlantıları ve kaynak oturum bağlantıları; pratik sorularını buradan üretiyor
- Yerel-first ve ücretsiz: abonelik/komisyon yok, veri ve anahtar cihazda; öğrenme kayıtları düz dosya olarak incelenebiliyor
- Model özgürlüğü: sağlayıcı API anahtarları, OpenAI uyumlu lokal sunucular, Claude Code CLI, abonelik bağlantıları; bulut, özel sunucu veya cihaz üstü (Parakeet) dikte
- İncelenebilir: sistem prompt'ları görünür ve düzenlenebilir; açık TypeScript kodu (AGPL-3.0)
- Çok hızlı gelişim: 16 Ekim 2026'da açıldı, iki ayda 18,7 bin yıldız; neredeyse günlük commit, birkaç günde bir sürüm; macOS/Windows/Linux + uygulama içi güncelleme
- Ekosistem: plugin sistemi, `examples/plugins/` şablonları ve üçüncü parti fork'lar (MasteryHarness, twig, Proxmox/iPad fork'u)

## Dezavantajlar
- **AGPL-3.0:** Uygulamayı değiştirip ağ üzerinden servis olarak sunacaksan kaynağı açmak zorundasın; kapalı ticari ürüne gömülemez
- **Çok genç (~2 aylık):** Dosya/grafik formatı, plugin arayüzü ve ayarlar değişebilir; uzun vadeli uyumluluk garantisi yok
- **Yüksek açık iş yükü:** 1.027 açık madde = 443 issue + 584 PR. Bu sayı bir bakım darboğazına işaret ediyor; PR'ların ezici çoğunluğu bekliyor
- **Kaynak derleme riski:** Bağımsız bir ölçüm incelemesi kurulumun başarılı olduğunu ama kaynak derleme ve test komutlarının başarısız olduğunu yazıyor (tek, düşük güvenilirlikli veri noktası; resmi kurulum DMG/installer üzerinden yapılmalı)
- **Platform sürtünmesi:** Windows yükleyicisi imzasız (SmartScreen uyarısı); macOS tarafı yalnızca Apple Silicon imzalı DMG; web arama (Tavily/Brave/Exa/Firecrawl/DeepSeek) ve bulut dikte ayrı anahtar ve ek maliyet
- **"Yerel depolama ≠ çevrimdışı":** Model çağrıları sağlayıcıya gider; canlı maliyet ölçer abonelik/CLI/özel endpoint maliyetini göstermez
- **Grafikte bayat bilgi riski:** Yanlış bir önerme grafiğe girdiyse her oturumda geri gelir; periyodik denetim/manuel silme gerekir

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **18.699** · Fork: **2.173** · Açık issue/PR: **1.027** (443 issue + 584 PR) · Son commit: **20 Aralık 2026** · Son sürüm: **v0.9.3** (21 Aralık 2026) · Oluşturulma: 16 Ekim 2026 · Son push: 20 Aralık 2026 · Arşivlenmedi
- Değerlendirme: **aktif** — 2 ayda 18,7 bin yıldız, 2.173 fork; neredeyse her gün commit, 5 günde bir sürüm; issue/PR kuyruğu hızla büyüyor.

## Best practices
- **Pilot (resmi yükleyici ile):** Kaynak derleme yerine resmi DMG/Windows kurulumunu/Linux AppImage'ı kur → tek model sağlayıcısı seç → küçük bir hedefle ("türev nedir") bir oturumda ölçme → plan → öğretme adımlarını gözle.
- **Maliyet kontrolü:** İlk hafta ucuz bir model + kurulu Claude Code CLI veya yerel OpenAI uyumlu endpoint dene; web arama anahtarını yalnızca gerektiğinde ekle, canlı maliyet ölçerin abonelik/CLI harcamasını saymadığını unutma.
- **Bilgi grafiği hijyeni:** Yeni konuya geçmeden grafikteki yanlış/eksik önermeleri gözden geçir; grafiğe giren her iddianın kaynak oturum bağlantısına bak; kendi not importlarını "önerme" olarak doğrula.
- **PDF/ders notu çalışması:** Notları pencereye sürükle veya ataçla; ajan slayt figürlerini kırpıp ok işaretli görsel anlatım üretebiliyor — kritik iddiaları orijinal PDF'ten karşılaştır.
- **Geliştirme/plugin:** `npm ci && npm run plugins:setup && npm run dev` sonrası sistem prompt'larını düzenleyerek dene; kendi plugin'ini `docs/plugin-authoring.md` ve `examples/plugins/` şablonundan başlat, `npm test` fixture/fake provider'larla gerçek API anahtarı harcamaz.

## Alternatifler
- **Kendi prompt'unuz + ChatGPT/Claude/DeepSeek** — tek seferlik bir konuyu anlamak istiyorsan, grafik/oturum takibi gerekmiyorsa: kurulumsuz ve daha basit
- **Khanmigo / Brilliant / Duolingo** — hazır ve küratörlü içerik/pedagoji istiyorsan; kendi modelini getirme ve yerel veri önemli değilse
- **Anki** — adaptif öğretim yerine yalnızca aralıklı tekrar (spaced repetition) yeterliyse
- **MasteryHarness / twig / lukemxlr/learnharness** — upstream'in bir sürümünü beğenmediysen veya Proxmox sunucu + iPad uyumu gibi kendi dağıtımını istiyorsan (Ayrı fork'lar, aynı AGPL)
- **agentmemory / claude-mem** — aslında farklı iş: kodlama ajanına oturumlar arası hafıza istiyorsan; LearnHarness öğretmeyi hedefler.

## Karar özeti
- ✅ **Kullan:** Zor bir konuyu "anlamadığın yerden" başlayan, oturumlar arası takip edilen, verisi ve anahtarı cihazında kalan bir öğretmen uygulaması istiyorsan; AGPL-3.0 senin için sorun değilse (kişisel/eğitim kullanımı); model seçimini serbest bırakan, hızlı gelişen ve plugin'le genişleyen bir araç arıyorsan.
- ❌ **Kullanma:** Kapalı kaynak ticari ürüne gömeceksin (AGPL); plugin/dosya formatı stabilitesi, düşük issue yükü gibi olgunluk sinyalleri arıyorsan (2 aylık, 1.027 açık madde); Windows'ta imzasız kurulum/SmartScreen uyarısı istemiyorsan; tamamen çevrimdışı çalışma şartsa; ya da tek seferlik bir soruyu sormak için ağır bir dağıtım/agent kütüphanesi kurmak istemiyorsan.
