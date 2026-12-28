# open-scenes — tek görselden etkileşimli WebGPU sahneleri

**Repo:** https://github.com/egeozin/open-scenes · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Open Scenes bir fotoğrafa hareketli bitkiler, araçlar ve ses ekleyerek tarayıcıda gezilebilen bir sahne oluşturur. Highland örneğinde küçük bir arazi aracı ve drone bulunur.

## Kullanım alanları
- Etkileşimli manzara sergilemek.
- Mobil dokunma hareketlerini denemek.

## Avantajlar
- Hazır sahneleri yerelde anahtarsız düzenleyebilirsiniz.
- WebGPU kullanılamadığında WebGL2 desteği vardır.

## Dezavantajlar
- Görüntü onarımı Gemini, ses üretimi fal erişimi ister.
- Tek karede gizli kalan yüzeylerin doğruluğu garanti edilemez.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **293** · Fork: **39** · Açık issue/PR: **1** · Son commit: [2026-12-09](https://github.com/egeozin/open-scenes/commit/d02d4e110444ad64c0930fad98c2be6a3312b549) · Son sürüm: yok · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/egeozin/open-scenes)
- Değerlendirme (2026-12-28): Yakın tarihli örnekler var, etiketli sürüm yok. Performansı hedef telefonda ölçün.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Highland sahnesinde bitkilerin kenarlarını kaydırırken izleyin.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Aynı kamera hareketini WebGPU ve WebGL2 ile karşılaştırın.

## Alternatifler
- **Three.js** — özel bir görüntüleyici için.
- **Godot** — oyun mantığı ağırlıklı sahneler için.

## Karar özeti
- ✅ **Kullan:** Bir manzara görselini tarayıcıda hareketlendirmek istiyorsan.
- ❌ **Kullanma:** Her açıdan ölçülebilir bir mekân modeli gerekiyorsa.
