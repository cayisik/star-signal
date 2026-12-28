# cpp-motion-guide — Yapay zekâyla video üretmeden önce kamera hareketlerini prova eden C++ sahneleri

**Repo:** https://github.com/cth9191/cpp-motion-guide · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
Kamera yolunu ve kesmeleri kodla tanımlayıp sessiz bir 1080p MP4 alırsınız. Bu klip video modeline zamanlamayı, ayrı görseller ise hedef görünümü anlatır.

## Kullanım alanları
- Uçak takibinde dönüş hızını sınamak.
- Üretim kredisi harcamadan iki kurgu ritmini karşılaştırmak.

## Avantajlar
- İki örnek sahne ve WHITEOUT istemleri içerir.
- Mac’te Metal, Windows’ta Direct3D 11 desteği sunar.

## Dezavantajlar
- Özel sahneler C++ düzenlemeyi gerektirir.
- WHITEOUT üretim dosyaları pakete dahil değil. Son video için ayrı araç gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **508** · Fork: **67** · Açık issue/PR: **4** · Son commit: [2026-12-14](https://github.com/cth9191/cpp-motion-guide/commit/59217c675c8528a8ebcd5c2c71b4d9f5f5cad00d) · Son sürüm: [v1.1.0](https://github.com/cth9191/cpp-motion-guide/releases/tag/v1.1.0) (2026-12-14) · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/cth9191/cpp-motion-guide)
- Değerlendirme (2026-12-28): Yakın tarihli sürüm var. Tek plan dışa aktarımlarında zamanlama için açık bir düzeltme önerisi bulunuyor.

## Best practices
- **Senaryo:** İlk prova → **Nasıl kullanılır:** Beş saniyelik alpine örneğini alın ve hangi işlemcinin kullanıldığını kontrol edin.
- **Senaryo:** Kesme → **Nasıl kullanılır:** Tek planı tam filmdeki karşılığıyla kare kare karşılaştırın.

## Alternatifler
- **Blender** — görsel kamera düzenleme.
- **Unreal Sequencer** — gerçek zamanlı sahne kurgusu.

## Karar özeti
- ✅ **Kullan:** Kodla tekrarlanabilir hareket referansları üretmek istiyorsan.
- ❌ **Kullanma:** Sesli nihai filmi tek araçta hazırlamak istiyorsan.
