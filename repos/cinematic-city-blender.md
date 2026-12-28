# cinematic-city-blender — Blender ve Python ile on saniyelik Manhattan çekiminin yapımı

**Repo:** https://github.com/Prithvi-Web/cinematic-city-blender · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Proje, havadan görülen bir mahalleyi Python ile kuruyor. Bitmiş Blender sahnesi ve 15 bölümlük rehber, kamera hareketinden son karedeki sise kadar üretimi adım adım gösteriyor.

## Kullanım alanları
- Referans videodan kamera yolu çıkarmak.
- Gölgelerden güneş yönünü bulmak.
- Yaya hareketini incelemek.
- 8K karelerde malzeme hatalarını bulmak.

## Avantajlar
- Sahneyi yeniden üretmeden açabilirsiniz.
- Adım uzunluğu yürüyüş hızına bağlı.
- Küçük renk farkları cephe tekrarını azaltıyor.
- Sis ayrı işlendiği için sonradan ayarlanabiliyor.

## Dezavantajlar
- Üretim komutları yalnızca Mac’te denenmiş.
- Blender 5.3 ve üzeri gerekiyor.
- Ekip 8K işleminde 17 GB tepe bellek kullanımı bildirmiş.
- Yayaların yüzü yok ve trafik ışıkları değişmiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **632** · Fork: **66** · Açık issue/PR: **1** · Son commit: [2026-12-16](https://github.com/Prithvi-Web/cinematic-city-blender/commit/e507bb439a4e7f8b549265dad5738ed6b8b5b3d0) · Son sürüm: [v1.0](https://github.com/Prithvi-Web/cinematic-city-blender/releases/tag/v1.0) (2026-12-16) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/Prithvi-Web/cinematic-city-blender)
- Değerlendirme (2026-12-28): aktif, v1.0 sonrasında katkı belgeleri eklenmiş.

## Best practices
- **Senaryo:** Kadraj → **Nasıl kullanılır:** Binaları kutu olarak tutup önce kamerayı eşleştirin.
- **Senaryo:** Dosya taşıma → **Nasıl kullanılır:** Dokuları doğrulamak için ilk kareyi tam boy açın.
- **Senaryo:** Gece renderı → **Nasıl kullanılır:** Önce tek karenin süresini ve bellek tüketimini ölçün.

## Alternatifler
- **BlenderGIS** — coğrafi veriyle çalışmak için.
- **Houdini** — parametrik şehir ağları kurmak için.

## Karar özeti
- ✅ **Kullan:** Bir şehir çekimini kaynak koduyla birlikte incelemek istiyorsan.
- ❌ **Kullanma:** Sokak seviyesinde yakın plan karakterler gerekiyorsa.
