# baku — Ajanların Blender sahnelerini arayüz açmadan düzenlemesini sağlayan araç

**Repo:** https://github.com/anomalyco/baku · **Dil:** Rust · **Lisans:** GPL-3.0-or-later

## Ne işe yarar?
Baku, yapay zekâ ajanının Blender sahnesini pencere açmadan düzenlemesini sağlar. Ajan, Python yerine Baku'nun sınırlı betik dili Psychoscript'i kullanır; Blender arka planda açık kaldığı için küçük değişikliklerde yeniden başlamaz. Komut satırı veya MCP ile bağlanır. Sahnenin anlık kopyasına dönebilir, kare ya da kontrol sayfası üretebilir.

## Kullanım alanları
- Ürün sahnesinde farklı kamera açılarını denemek.
- Ajana modeli adım adım düzelttirmek.
- Aynı sahneyi değişik malzeme ve ışıkla karşılaştırmak.
- Kısa animasyonun karelerini arka planda üretmek.
- Birkaç Blender dosyasını ayrı oturumlarda işlemek.

## Avantajlar
- **Hızlı tekrar:** sahne ve ekran kartı işçisi açık kaldığı için her adımda baştan yükleme yapılmaz.
- **Sınırlı yetki:** ajan rastgele Python çalıştırmaz, belirli bir dil kullanır.
- **Geri dönüş var:** hatalı değişiklikten sonra anlık kopyaya dönülebilir.
- **Düzenleme ve görüntü ayrı:** görüntü işçisi çökse bile sahne ve geri alma geçmişi kalır.
- **Linux, Windows x64 ve Apple silicon Mac** destekleniyor.

## Dezavantajlar
- **Python betiklerin doğrudan çalışmaz:** mevcut eklenti ve otomasyonları Psychoscript'e uyarlamak gerekir.
- **Canlı simülasyon sınırlı:** pişirilmemiş kumaş, parçacık ve katı cisimler ayrı ekran kartı sürecinde reddediliyor.
- **GLTF aktarımında açık hatalar:** kemik yönü ve çok hedefli yüz animasyonu bozulabiliyor ([#713](https://github.com/anomalyco/baku/issues/713), #712).
- **Bulut harcama sınırı aşılabilir:** kademeli büyütmede sınırın işçi başına uygulandığı bildirilmiş ([#704](https://github.com/anomalyco/baku/issues/704)).
- **Kaydetmek sana kalıyor:** kısa ömürlü oturum kapanabilir, kaydedilmemiş iş kaybolabilir.
- **GPL lisansı,** değiştirilmiş sürüm dağıtırken kaynak koşulları getirir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.774** · Fork: **98** · Açık issue/PR: **51** · Son commit: [2026-12-30](https://github.com/anomalyco/baku/commit/905ff240b53d1264b9b0f93795aa8b93d795ab20) · Son sürüm: [v0.7.5](https://github.com/anomalyco/baku/releases/tag/v0.7.5) (2026-12-18) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/anomalyco/baku)
- Değerlendirme (2026-12-30): **çok aktif** — 8 Aralık 2026'da açıldı, 0.7.5 yayımlandı ve düzeltmeler hızlı. Belgeler ve kayıtlar incelendi, sahne üretilmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Dosyanın kopyasını adlandırılmış bir oturumda aç, `session.ping` ile kontrol et ve tek nesne değiştir.
- **Senaryo:** Simülasyon → **Nasıl kullanılır:** Desteklenen veriyi önce dosyaya pişir; olmazsa Cycles CPU kullan.
- **Senaryo:** Oyun modeli → **Nasıl kullanılır:** GLB'yi motorda aç, iskelet ve yüz animasyonunu gözle kontrol etmeden teslim etme.
- **Senaryo:** Bulut → **Nasıl kullanılır:** Tek işçiyle başla ve sağlayıcı panelinden de harcama sınırı koy.

## Alternatifler
- **bob** — Blender kurmadan ajanla basit model ve görüntü üretmek istiyorsan.
- **Blender Python API** — Hazır eklentilerini ve tam denetimi koruyacaksan.
- **Blender arayüzü** — Modeli elle şekillendireceksen.

## Karar özeti
- ✅ **Kullan:** Ajanın aynı Blender sahnesinde çok sayıda küçük, geri alınabilir değişiklik yapmasını istiyorsan.
- ❌ **Kullanma:** Python eklentilerine bağlıysan, iskeletli GLTF teslim edeceksen veya sahneyi elle kuracaksan.
