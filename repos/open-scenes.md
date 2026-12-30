# open-scenes — tek görselden etkileşimli WebGPU sahneleri

**Repo:** https://github.com/egeozin/open-scenes · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Open Scenes, tek görselden tarayıcıda hareket eden ve etkileşim kuran sahne hazırlayan bir projedir. Fotoğrafın değişmeyen bölümlerini korur; tahmini derinlikle bitki, yağmur, ışık, araç ve yürüyen kişi ekler. Üç hazır sahneyi doğrudan açabilirsin. Kendi görselini dönüştürmek ise model, Blender ve elle ayar isteyen daha uzun bir hazırlık sürecidir.

## Kullanım alanları
- Etkileşimli sergi veya portfolyo sahnesi yapmak.
- Fotoğraftaki lamba ve hava durumunu değiştirmek.
- WebGPU ışık ve bitki hareketini öğrenmek.
- Tek görsel üzerine drone veya araç eklemek.

## Avantajlar
- **Hazır demo çok katmanlı:** ışık, yağmur, ses ve araçlar birlikte çalışıyor.
- **Asıl fotoğraf korunuyor;** sahnenin tamamı yeniden uydurulmuyor.
- **Telefon desteği:** WebGL 2 yedeği ve dokunarak kaydırma var.
- **Hazır sahneler anahtarsız düzenlenebilir;** lisans MIT.

## Dezavantajlar
- **Tek tuş dönüştürücü değildir:** derinlik, maske, malzeme ve Blender geometrisi hazırlamak gerekir.
- **Yeni içerik dış hizmet isteyebilir:** Gemini görüntü onarımı ve fal ses üretimi kullanılıyor.
- **Gerçek 3B gezinme sınırlı:** fotoğrafta görünmeyen yüzeyler tahmindir.
- **Üç özel sahne genelleme kanıtı değildir;** karmaşık fotoğraf uzun elle düzeltme ister.
- **Bakım durmuş:** 9 Aralık'tan beri değişiklik ve sürüm yok.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **301** · Fork: **38** · Açık issue/PR: **1** · Son commit: [2026-12-09](https://github.com/egeozin/open-scenes/commit/d02d4e110444ad64c0930fad98c2be6a3312b549) · Son sürüm: yok · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/egeozin/open-scenes)
- Değerlendirme (2026-12-30): **durgun, güçlü demo** — 7 Aralık 2026'da açıldı. Belgeler incelendi, kendi görselimiz dönüştürülmedi.

## Best practices
- **Senaryo:** İlk bakış → **Nasıl kullanılır:** Highland ve Laundry sahnelerini masaüstü ile telefonda karşılaştır.
- **Senaryo:** Kendi projen → **Nasıl kullanılır:** Basit cephe veya oda seç; önce derinlik ve kamera hizasını düzelt, hareketi sonra ekle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** WebGL 2 yedeğini, dosya boyutunu ve azaltılmış hareket seçeneğini gerçek telefonda sına.

## Alternatifler
- **playbanana3** — Hazır derinlikle daha basit bir fotoğraf sahnesi yetiyorsa.
- **Three.js** — Sahneyi baştan ve kendi mimarinle kuracaksan.
- **Kısa video** — Kullanıcı etkileşimi gerekmeden aynı görünüm yeterliyse.

## Karar özeti
- ✅ **Kullan:** WebGPU ve Blender ile özenli, tek görsel tabanlı bir demo hazırlayacak zamanın varsa.
- ❌ **Kullanma:** Fotoğrafı yükleyip hemen gezilebilir gerçek 3B mekân almak istiyorsan.
