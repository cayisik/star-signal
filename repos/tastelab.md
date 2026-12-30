# tastelab — Kodlama ajanıyla arayüz taslaklarını tarayıcıda karşılaştırma

**Repo:** https://github.com/PostHog/tastelab · **Dil:** Rust · **Lisans:** MIT (Cargo.toml)

## Ne işe yarar?
tastelab, kodlama ajanının hazırladığı arayüz taslaklarını kod yazılmadan önce tarayıcıda seçmeni sağlar. İki düzeni yan yana görebilir, metni yerinde değiştirebilir, taslağın üstüne yorum veya çizim bırakabilirsin. "Build this" dediğinde seçimin ajana gider. PostHog tarafından yayımlanan yerel bir MCP sunucusudur; Claude Code, Codex, Cursor, OpenCode ve Pi ile çalışır.

## Kullanım alanları
- Yeni ayar sayfası için iki yerleşimi karşılaştırmak.
- Boş sayfa ve düğme metinlerini yerinde düzeltmek.
- Menü açılış hareketleri arasından seçmek.
- Aklındaki kaba düzeni çizip ajana göstermek.

## Avantajlar
- **Geri dönüşü ucuz:** yanlış yönü uygulama kodu yazılmadan elersin.
- **Net geri bildirim:** seçim, yorum ve metin farkı aynı oturumda ajana ulaşır.
- **Yerel çalışır:** sunucu varsayılan olarak yalnız kendi bilgisayarına açılır.
- **Kurulum doğrulanır:** indirilen dosyanın SHA-256 değeri kontrol ediliyor.

## Dezavantajlar
- **Gerçek uygulama değildir:** taslak, projenin yazı tipi, verisi ve bileşenlerinden farklı görünebilir.
- **Sürekli insan ister:** sen seçmeden ajan sonraki adıma geçemez.
- **Metin düzenleme işaret ister:** ajan alanları doğru etiketlemezse yerinde değiştirme çalışmaz.
- **Ayrı lisans dosyası yok:** MIT bilgisi Cargo.toml içinde; kurumsal kullanımda netleştir.
- **Günlük sürüm denetimi yapar;** istemezsen `TASTELAB_NO_UPDATE_CHECK=1` kullan.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **834** · Fork: **23** · Açık issue/PR: **3** · Son commit: [2026-12-22](https://github.com/PostHog/tastelab/commit/5a83a91710c380f80beda410a48583f079bc51c1) · Son sürüm: [v0.2.1](https://github.com/PostHog/tastelab/releases/tag/v0.2.1) (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/PostHog/tastelab)
- Değerlendirme (2026-12-30): **aktif, erken sürüm** — 9 Aralık 2026'da açıldı, 0.2.1'de; son değişiklik 22 Aralık. Belgeler incelendi, oturum açılmadı.

## Best practices
- **Senaryo:** Yeni ekran → **Nasıl kullanılır:** Ajana kod yazmadan önce iki kısa soru sormasını ve yalnız yerleşimi farklı iki taslak vermesini söyle.
- **Senaryo:** Türkçe metin → **Nasıl kullanılır:** En uzun düğme yazısını dar ekranda dene, sonra taslağı onayla.
- **Senaryo:** Teslim → **Nasıl kullanılır:** Seçilen taslağı gerçek sayfayla aynı genişlikte karşılaştır, klavye ve hata durumlarını ayrıca iste.

## Alternatifler
- **html-canvas** — HTML taslaklarını daha serbest biçimde işaretlemek istiyorsan.
- **Figma** — Ekipçe ayrıntılı tasarım ve ortak dosya gerekiyorsa.
- **Storybook** — Gerçek bileşenlerin bütün durumlarını inceleyeceksen.

## Karar özeti
- ✅ **Kullan:** Ajanın kodlamadan önce sana somut arayüz seçenekleri göstermesini istiyorsan.
- ❌ **Kullanma:** Bitmiş tasarımın varsa, otomatik görsel test arıyorsan veya onay veremeyeceğin gözetimsiz bir iş yürütüyorsan.
