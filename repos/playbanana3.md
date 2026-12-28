# playbanana3 — fotoğraf ve derinlik haritasından tarayıcıda 3B sahne

**Repo:** https://github.com/xikhar/playbanana3 · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Bir fotoğrafı aynı açıdan alınmış derinlik haritasıyla eşleştirip yüzey oluşturur. Tarayıcıda kamerayı hareket ettirebilir ve ışığı değiştirebilirsin.

## Kullanım alanları
- İç mekân ışığını dene.
- Blender için GLB çıkar.

## Avantajlar
- Görüntüleme sırasında model çağrısı gerekmez.
- Nokta bulutu ve yüzey görünümleri var.

## Dezavantajlar
- Derinlik haritasını önceden hazırlamak gerekir.
- Tek karede gizli yüzeyler yandan bakınca eksik kalabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **476** · Fork: **49** · Açık issue/PR: **0** · Son commit: [2026-12-09](https://github.com/xikhar/playbanana3/commit/1a67d7073330ab672b8b3acebbeb9b16fbbd3458) · Son sürüm: yok · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/xikhar/playbanana3)
- Değerlendirme (2026-12-28): GitHub sürümü yok. Tekrarlanabilir denemeler için commit kaydet.

## Best practices
- **Senaryo:** Hizalama → **Nasıl kullanılır:** Nesne kenarlarını iki haritada karşılaştır.
- **Senaryo:** Dışa aktarma → **Nasıl kullanılır:** GLB dosyasını Blender’da açıp köşeleri incele.

## Alternatifler
- **Blender** — elle modelleme.
- **Meshroom** — çok açılı fotogrametri.

## Karar özeti
- ✅ **Kullan:** Tek fotoğrafta küçük kamera hareketlerini deneyeceksen.
- ❌ **Kullanma:** Ölçüleri doğrulanmış tam bir model gerekiyorsa.
