# NoModem — ESP32-S3 üzerinde deneysel 4G ve 5G araştırması

**Repo:** https://github.com/jonathanmuller/NoModem · **Dil:** C · **Lisans:** AGPL-3.0

## Ne işe yarar?

Proje, ayrı modem yongası olmadan hücresel sinyalleri işlemeyi araştırıyor. Alıcı örneği baz istasyonlarının herkese duyurduğu bilgileri gösteriyor. Bağlantı sonuçları kontrollü laboratuvar deneylerine dayanıyor.

## Kullanım alanları

- Hücresel yayınları sınıfta tanıtma
- Düşük veri hızlarını değerlendirme
- Gömülü sinyal işlemeyi inceleme
- 4G ve 5G deneylerinin olgunluğunu karşılaştırma

## Avantajlar

- Alıcı örneği SIM gerektirmez.
- İletim varsayılan olarak kapalıdır.
- Sıradan bir S3 geliştirme kartı yeterlidir.
- İlerleme tablosu kısmi sonuçları ayırır.

## Dezavantajlar

- Radyo sertifikası yoktur.
- Diğer ESP32 modelleri desteklenmez.
- Hız saniyede birkaç kilobayt düzeyindedir.
- Frekans kapsamı yaklaşık 1840–2780 MHz ile sınırlıdır.

## Repo sağlığı

- **Veri tarihi 2026-12-28:** Yıldız: **12.171** · Fork: **1.664** · Açık issue/PR: **6** · Son commit: [2026-12-28](https://github.com/jonathanmuller/NoModem/commit/a140ce155fbf24f758f333d22f143d9d42302f5e) · Son sürüm: yok · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/jonathanmuller/NoModem)
- Değerlendirme (2026-12-28): aktif.

## Best practices

- **Senaryo:** Eğitim → **Nasıl kullanılır:** Yalnızca pasif alıcı örneğini kullanın.
- **Senaryo:** Sensör planı → **Nasıl kullanılır:** Günlük veri hacmini bildirilen hızla karşılaştırın.
- **Senaryo:** Sonuç incelemesi → **Nasıl kullanılır:** 12 dakikalık 5G deneyini uzun süreli kararlılık ölçümünden ayrı tutun.

## Alternatifler

- **TinyGSM** — Desteklenen harici modemle sensör verisi göndermek için.
- **ESP-IDF Wi-Fi** — Yerel ağa bağlı sensörler için.

## Karar özeti

- ✅ **Kullan:** ESP32-S3 üzerinde pasif hücresel alımı öğreniyorsanız.
- ❌ **Kullanma:** Sertifikalı bir ürün veya yüksek hızlı bağlantı gerekiyorsa.
