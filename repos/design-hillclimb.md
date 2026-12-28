# design-hillclimb — Arayüz değişikliklerini bağımsız model puanlarıyla sınayan ajan becerisi

**Repo:** https://github.com/amElnagdy/design-hillclimb · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Kodlama ajanı tek bir ekranı görüntüler. Farklı sağlayıcıların modelleri tasarım hedefini ve görüntüleri değerlendirir. Ajan geri bildirime göre düzenleme yapar ve puan kaybeden değişikliği geri alır.

## Kullanım alanları
- Fiyat tablosundaki görsel hiyerarşiyi incelemek.
- Ayarlar ekranında iki yerleşimi karşılaştırmak.

## Avantajlar
- Hakemler birbirinin puanlarını görmez.
- Council review dosyalara dokunmadan bulgu sunar.

## Dezavantajlar
- Üç hakemle başlangıç ölçümü ve dört tur toplam 30 çağrı tutar. Ek kontroller bu sayıyı artırır.
- Görüntüler klavye kullanımını ölçemez ve dış modellere hassas veri taşıyabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **263** · Fork: **22** · Açık issue/PR: **1** · Son commit: [2026-12-12](https://github.com/amElnagdy/design-hillclimb/commit/b339976333ea47fb85fc8483bb823443a765912c) · Son sürüm: yok · Son push: 2026-12-12 · Arşiv: hayır · [GitHub](https://github.com/amElnagdy/design-hillclimb)
- Değerlendirme (2026-12-28): Yakın tarihli commit var. Ekrandaki metinlerin hakemleri yönlendirme riski açık kayıtlarda ele alınıyor.

## Best practices
- **Senaryo:** Karşılaştırma → **Nasıl kullanılır:** Her turda aynı sahte veriyi ve pencere boyutunu kullanın.
- **Senaryo:** Son kontrol → **Nasıl kullanılır:** Kazanan formu yalnızca klavyeyle doldurun ve hata mesajlarını sınayın.

## Alternatifler
- **Chromatic** — görsel farkları inceleme.
- **axe-core** — otomatik erişilebilirlik kontrolleri.

## Karar özeti
- ✅ **Kullan:** Tek ekranı birden çok modelin geri bildirimiyle iyileştirmek istiyorsan.
- ❌ **Kullanma:** Ekran görüntüleri dışarı çıkamıyorsa veya gerçek kullanıcı ölçümleri gerekiyorsa.
