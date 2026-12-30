# nightglass-afterstrike — Three.js için zamanlanmış 11 saldırı efekti

**Repo:** https://github.com/kevintngo/nightglass-afterstrike · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Nightglass Afterstrike, Three.js ile hazırlanmış 11 oyun saldırı efektini kaynak koduyla sunar. Kılıç izi, patlama ve kamera hareketi gibi parçalar zaman çizgisinde çalışır. Hazır oyun değildir; efektleri inceleyip kendi sahnene uyarlayabileceğin bir örnek paketidir.

## Kullanım alanları
- Tarayıcı oyununa saldırı efekti uyarlamak.
- Vuruş zamanlamasını öğrenmek.
- Kısa aksiyon sahnesi denemek.
- Three.js ışık ve parçacık kodunu incelemek.

## Avantajlar
- **On bir örnek:** hafif ve ağır saldırılar yan yana karşılaştırılabiliyor.
- **Vuruş anları yazılı:** 90 işaret, hasar ve ses eklemeyi kolaylaştırıyor.
- **Çevrimdışı görüntüleyici:** efektler internetsiz izlenebiliyor.
- **MIT lisansı:** kendi oyununda değiştirip kullanabilirsin.

## Dezavantajlar
- **Parlak ışık içerir:** hızlı yanıp sönme ve kamera hareketi bazı kişilere zarar verebilir.
- **Koordinatlar ortak değil:** II ve III numaralı saldırılar farklı düzen kullanıyor; doğrudan değiştirmek kaydırabilir.
- **Ses gelmiyor:** vuruş seslerini ayrıca bulup eşlemen gerekiyor.
- **Sürüm hassas:** örnekler three 0.187.0 ve Node 22.12+ hedefliyor.
- **Bakım belirsiz:** bütün geçmiş tek güne ait.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **180** · Fork: **29** · Açık issue/PR: **0** · Son commit: [2026-12-17](https://github.com/kevintngo/nightglass-afterstrike/commit/f79f9874764a84ff2ccf8a0191d762327a26aa7e) · Son sürüm: yok · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/kevintngo/nightglass-afterstrike)
- Değerlendirme (2026-12-30): **durgun** — 17 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler incelendi, efektler çalıştırılmadı.

## Best practices
- **Senaryo:** İlk uyarlama → **Nasıl kullanılır:** Tek saldırıyı boş sahneye al, konum ve ölçek düzgünse karakterine bağla.
- **Senaryo:** Hasar zamanı → **Nasıl kullanılır:** Hasarı animasyon süresine değil, dosyadaki vuruş işaretine bağla.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Parlamayı ve ekran sarsıntısını kapatan ayar ekle.

## Alternatifler
- **three.quarks** — Three.js içinde genel parçacık sistemi istiyorsan.
- **Unity VFX Graph** — Unity'de görsel düzenleyiciyle çalışıyorsan.
- **Effekseer** — Farklı oyun motorlarına efekt taşıyacaksan.

## Karar özeti
- ✅ **Kullan:** Three.js biliyor ve saldırı zamanlamasını gerçek kod üzerinden uyarlamak istiyorsan.
- ❌ **Kullanma:** Hazır ses, karakter ve uzun süreli bakım içeren oyun paketi arıyorsan.
