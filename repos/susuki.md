# susuki — Piksel çizimlerini katmanlardan oluşturan Rust oyun motoru

**Repo:** https://github.com/Baylel-Games/susuki · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Susuki, piksel sanatını üst üste katmanlarla yarı 3B gösteren Rust oyun motorudur. Kamera dönünce aynı nesnenin başka yüzlerini görürsün. Masaüstünde ve WebGPU destekli tarayıcıda çalışır. Sahne, oyun ve çizimler metin ya da kod olduğu için ajan oyunu çalıştırıp ekran görüntüsüyle sınayabilir. Proje kendisini ön örnek olarak tanımlıyor.

## Kullanım alanları
- Dönen kameralı piksel oyun hazırlamak.
- Orman, araç veya kasaba sahnesi denemek.
- Ajanla kazanma ve kaybetme ekranlarını test etmek.
- Oyun içi kısa film ve ses hazırlamak.

## Avantajlar
- **Piksel düzeni korunur:** görüntü tam sayı ölçekte büyütülüyor.
- **Otomatik kontrol:** penceresiz ekran görüntüsü, video ve oyun testi var.
- **Hazır parçalar:** hava, ışık, çarpışma, ses ve oyun kumandası destekleniyor.
- **MIT lisanslı** ve dört başlangıç oyunu bulunuyor.

## Dezavantajlar
- **Görsel düzenleyici yok:** sürükle-bırak yerine kod ve JSON kullanacaksın.
- **Tarayıcı demosu her cihazda açılmıyor:** WebGPU bağdaştırıcısı bulunamayan kullanıcı hatası açık ([#6](https://github.com/Baylel-Games/susuki/issues/6)).
- **Az cihazda denenmiş:** tek masaüstü ekran kartı, Windows'ta Chrome ve Edge belirtiliyor.
- **Katmanlı nesne çizmek zaman alır;** dört yönden temiz görünmeli.
- **Arayüz ve biçimler değişebilir:** oturmuş oyun motoru beklememelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **336** · Fork: **30** · Açık issue/PR: **1** · Son commit: [2026-12-29](https://github.com/Baylel-Games/susuki/commit/ef47973df8b06c5e332ddf5a6586df8151fd4334) · Son sürüm: [v0.3.1](https://github.com/Baylel-Games/susuki/releases/tag/v0.3.1) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/Baylel-Games/susuki)
- Değerlendirme (2026-12-30): **aktif ön örnek** — 13 Aralık 2026'da açıldı, 0.3.1 yayımlandı. Belgeler ve açık kayıt incelendi, oyun derlenmedi.

## Best practices
- **Senaryo:** İlk oyun → **Nasıl kullanılır:** Lamplighter örneğinden yalnız süre kuralını değiştir, kazanma ve kaybetmeyi ayrı test et.
- **Senaryo:** Nesne → **Nasıl kullanılır:** Araç veya karakteri dört açıdan ekran görüntüsü alıp siluetini düzelt.
- **Senaryo:** Web → **Nasıl kullanılır:** Asıl hedef telefonda demoyu dene; açılmıyorsa üretime başlamadan başka motor seç.

## Alternatifler
- **Godot** — Görsel düzenleyici ve geniş platform desteği istiyorsan.
- **Bevy** — Rust ile daha genel oyun geliştirme yapacaksan.
- **pixelfx** — Yalnız piksel efekti gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Kodla çalışan ekipte özgün, dönen piksel dünyası ve otomatik oyun testi istiyorsan.
- ❌ **Kullanma:** Mobilde kesin destek, sürükle-bırak düzenleyici veya olgun üretim motoru gerekiyorsa.
