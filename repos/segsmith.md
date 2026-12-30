# segsmith — Fotoğraf klasörlerini metinle yerel olarak etiketleyen araç

**Repo:** https://github.com/savefimvasil/segsmith · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
segsmith, fotoğraf klasöründeki nesneleri yazıyla tarif ederek etiketler. "Koltuk, halı, lamba" dersin; SAM 3 bunların sınırını bulur, OneFormer uygun sınıflarda sonucu ikinci kez kontrol eder. PNG, COCO, YOLO ve Label Studio dosyaları üretir.

## Kullanım alanları
- Görüntü modeli için ilk etiketleri hazırlamak.
- Odadaki mobilya ve yüzeyleri ayırmak.
- Label Studio'ya ön etiket göndermek.
- Eski fotoğraf arşivini sınıflandırmak.

## Avantajlar
- **Fotoğraf yerelde kalır:** görüntü ve etiketler buluta gönderilmiyor.
- **Kaldığı yerden sürer:** kesilen işi aynı komutla devam ettirebiliyorsun.
- **Kötü sonuç önce gelir:** `segsmith review` düşük güvenli fotoğrafları başa koyuyor.
- **Belirsiz bölgeyi ayırır:** iki model uyuşmazsa piksel kesin etiket yerine `ignore` oluyor.

## Dezavantajlar
- **Model izni gerekir:** SAM 3 için Meta formu ve Hugging Face girişi şart; onay gecikebilir.
- **MIT modeli kapsamaz:** SAM ağırlıklarının ayrı lisansını okumalısın.
- **İkinci kontrol her sınıfta yok:** OneFormer yalnız ADE20K karşılığı bulunan nesneleri denetliyor.
- **Bellek ister:** M4 ölçümünde oda ön ayarı 9,4 GB'a, `--half` ile 5,9 GB'a çıkmış.
- **İşlemciyle yavaştır:** belgede 1.000 fotoğraf için yaklaşık 10 saat yazıyor; CUDA ölçümü verilmemiş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **134** · Fork: **1** · Açık issue/PR: **1** · Son commit: [2026-12-16](https://github.com/savefimvasil/segsmith/commit/fa482e616f1479f76790be11a86534cb64af97f7) · Son sürüm: [v0.1.0](https://github.com/savefimvasil/segsmith/releases/tag/v0.1.0) (2026-12-15) · Son push: 2026-12-16 · Arşiv: hayır · [GitHub](https://github.com/savefimvasil/segsmith)
- Değerlendirme (2026-12-30): **durgun** — v0.1.0 yayımlanmış, son değişiklik 16 Aralık 2026'da. Açık kayıt yok. Belgeler incelendi, fotoğraf etiketlenmedi.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** On fotoğrafta `sofa|couch, rug, lamp` gibi eş anlamlı İngilizce sınıflar dene.
- **Senaryo:** Büyük klasör → **Nasıl kullanılır:** `--half` ile küçük bir örnekte bellek ölç, sonra bütün klasörü başlat.
- **Senaryo:** Eğitim verisi → **Nasıl kullanılır:** En düşük güvenli sonuçları ve rastgele 50 fotoğrafı elle kontrol et.

## Alternatifler
- **Label Studio** — Birkaç kişi etiketleri baştan veya elle düzeltecekse.
- **CVAT** — Ayrıntılı çokgen ve video etiketleme gerekiyorsa.
- **Autodistill** — Farklı temel modellerle otomatik etiketleme denemek istiyorsan.

## Karar özeti
- ✅ **Kullan:** Fotoğrafları dışarı göndermeden ilk etiketleri çıkarıp sonucu elle denetleyeceksen.
- ❌ **Kullanma:** Model erişimin yoksa veya insan kontrolü olmadan kesin eğitim verisi bekliyorsan.
