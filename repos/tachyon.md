# tachyon — Photon API uyumlu Rust adres arama motoru

**Repo:** https://github.com/marselnenaj/tachyon · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Tachyon yazarken adres önerir ve koordinattan adres bulur. Seçilen ülkelerin dizinlerini tek bir Rust programıyla sunar.

## Kullanım alanları
- Teslimat formunu otomatik tamamla.
- Harita işaretçisinin adresini göster.

## Avantajlar
- Ayrı veritabanı veya JVM gerekmez.
- Eksik aksanları ve yazım hatalarını tolere eder.

## Dezavantajlar
- Haftalık veri paketlerinde yeni sokaklar gecikebilir.
- Ülkeye göre resmî adres verisi kapsamı değişir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **469** · Fork: **46** · Açık issue/PR: **1** · Son commit: [2026-12-28](https://github.com/marselnenaj/tachyon/commit/8c748cbcd9f5f9f60941b860e60aa7f66d775d61) · Son sürüm: [v0.2.20](https://github.com/marselnenaj/tachyon/releases/tag/v0.2.20) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/marselnenaj/tachyon)
- Değerlendirme (2026-12-28): 0.2 serisi güncel. Yayımlanan hız ölçümlerini kendi sorgularınla tekrarla.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Tek ülke indirip apartman numaralarını kontrol et.
- **Senaryo:** Geçiş → **Nasıl kullanılır:** Photon ve Tachyon için ilk üç sonucu karşılaştır.

## Alternatifler
- **Photon** — OpenSearch tabanlı arama.
- **Nominatim** — OpenStreetMap adres sorguları.

## Karar özeti
- ✅ **Kullan:** Adres aramayı kendi sunucunda çalıştıracaksan.
- ❌ **Kullanma:** Hazır paketlerle anlık adres güncellemesi bekliyorsan.
