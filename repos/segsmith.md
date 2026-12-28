# segsmith — Fotoğraf klasörlerini metinle yerel olarak etiketleyen araç

**Repo:** https://github.com/savefimvasil/segsmith · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
SAM 3 yazdığınız nesneleri bulur, OneFormer sonuçları ikinci kez değerlendirir. Her fotoğraf için maske ve görüntü üzerine bindirilmiş önizleme alırsınız.

## Kullanım alanları
- Oda fotoğraflarında mobilyaları ayırmak.
- COCO eğitim verisi hazırlamak.
- Label Studio için ön etiket üretmek.

## Avantajlar
- Fotoğraflar yerelde işlenir.
- Kesilen iş kaldığı yerden sürebilir.
- PNG ve YOLO çıktıları da desteklenir.

## Dezavantajlar
- SAM 3 erişimi onay gerektirir.
- İlk model indirmesi yaklaşık 4 GB tutar.
- İki model de aynı nesneyi kaçırabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **134** · Fork: **1** · Açık issue/PR: **0** · Son commit: [2026-12-16](https://github.com/savefimvasil/segsmith/commit/fa482e616f1479f76790be11a86534cb64af97f7) · Son sürüm: [v0.1.0](https://github.com/savefimvasil/segsmith/releases/tag/v0.1.0) (2026-12-15) · Son push: 2026-12-16 · Arşiv: hayır · [GitHub](https://github.com/savefimvasil/segsmith)
- Değerlendirme (2026-12-28): İlk sürüm yayımlandı. Ana dalda henüz pakete girmeyen değişiklikler var.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** On fotoğrafta sofa ve rug sınıflarını deneyin.
- **Senaryo:** Kontrol → **Nasıl kullanılır:** Örtüşen nesnelerin sınırlarını önizlemede inceleyin.
- **Senaryo:** Aktarım → **Nasıl kullanılır:** COCO dosyasını eğitimden önce yeniden açıp sınıfları sayın.

## Alternatifler
- **CVAT** — elle maske düzeltme.
- **Label Studio** — ekipçe etiket inceleme.

## Karar özeti
- ✅ **Kullan:** Yerel bir ilk etiketleme turu istiyorsan.
- ❌ **Kullanma:** Model erişimi alamıyorsan veya doğrudan doğrulanmış etiket gerekiyorsa.
