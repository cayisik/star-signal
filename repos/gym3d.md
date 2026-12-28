# Gym3D — Three.js sahneleri için kodla üretilen 68 spor ekipmanı

**Repo:** https://github.com/devteamdrew/gym3d · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Gym3D her ekipmanı metre cinsinden oluşturup bir THREE.Group nesnesi olarak döndürür. Modelleri kendi sahnenize ekleyebilir veya 155 ekipman yerleştirilmiş örnek salonu gezebilirsiniz.

## Kullanım alanları
- Bir salonun yerleşim seçeneklerini karşılaştırmak.
- Hareketli makineleri tarayıcıda sergilemek.
- Aynı salonun farklı açılardan tanıtım görsellerini almak.

## Avantajlar
- Ölçü birimi ve yukarı ekseni tüm modellerde aynı.
- Renkleri çalışma sırasında değiştirebilirsiniz.
- Oda boyutları ve ekipman konumları tek metin dosyasında tanımlanır.

## Dezavantajlar
- Tam salon kare başına 135 milyon üçgene ulaşabiliyor.
- README’deki dahili GPU örneğinde 720p hız yalnızca 2–4 kare/sn.
- Aynı donanım sınıfında ilk açılış bir iki dakika sürebilir.
- Tur videosu için FFmpeg gerekir ve tam render saatler sürebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **188** · Fork: **26** · Açık issue/PR: **0** · Son commit: [2026-12-24](https://github.com/devteamdrew/gym3d/commit/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e) · Son sürüm: [warehouse-v1](https://github.com/devteamdrew/gym3d/releases/tag/warehouse-v1) (2026-12-24) · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/devteamdrew/gym3d)
- Değerlendirme (2026-12-27): aktif, warehouse-v1 örnek salonu içeriyor.

## Best practices
- **Senaryo:** Ölçek kontrolü → **Nasıl kullanılır:** Sahnenizde bir birimi bir metreye eşitleyin ve Y eksenini yukarı yönlendirin.
- **Senaryo:** Performans → **Nasıl kullanılır:** Tek makineyle başlayıp hedef cihazda kare hızını ölçün.
- **Senaryo:** Çekim planı → **Nasıl kullanılır:** Uzun turdan önce warehouse:stills ile kayıtlı açıları kontrol edin.

## Alternatifler
- **Blender** — Özel ekipmanı elle modellemek için.
- **Sweet Home 3D** — Genel iç mekân planını görsel olarak çizmek için.

## Karar özeti
- ✅ **Kullan:** Three.js ile ölçekli ve hareketli spor salonu sahneleri kuruyorsan.
- ❌ **Kullanma:** Tam salonu düşük güçlü cihazlarda akıcı gezmek zorundaysan.
