# Cloud Lab — WebGL 2 ile tarayıcıda hacimsel bulut çizimi

**Repo:** https://github.com/lovisdotio/cloud-lab · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Cloud Lab bir başlangıç sayısından üç boyutlu bir bulut üretir. Kamerayı bulutun içine taşıyabilir veya şekli sabit tutup ışığı değiştirebilirsiniz.

## Kullanım alanları
- Bir web sayfasına hareketli gökyüzü eklemek.
- Aynı bulutu yedi ışık düzeninde karşılaştırmak.
- Yoğunluk alanını kesitlerle öğretmek.

## Avantajlar
- Sekiz bulut ailesi ışık ayarından bağımsızdır.
- Derleme adımı veya ek çalışma zamanı paketi gerekmez.
- Zamanı ve kamerayı uygulama kontrol eder.

## Dezavantajlar
- WebGL 2 gerekir. Açık havada bile örnekleme sürer.
- Hareket yaklaşık olarak hesaplanır, akışkan simülasyonu yapılmaz.
- Motor kendi çizim yüzeyini yönetir.
- GLSL dosyaları ve gürültü hacmi modüllerle birlikte sunulmalıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.026** · Fork: **107** · Açık issue/PR: **6** · Son commit: [2026-12-14](https://github.com/lovisdotio/cloud-lab/commit/ca81df11147cdfc32b9a65cac83fc8c7dc6e5ba3) · Son sürüm: yok · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/lovisdotio/cloud-lab)
- Değerlendirme (2026-12-28): aktif. Tekrarlanabilir sonuç için kullanılan commit’i kaydedin.

## Best practices
- **Senaryo:** Işık testi → **Nasıl kullanılır:** Tohumu 18, zamanı ve kamerayı sabit tutup yalnızca ışığı değiştirin.
- **Senaryo:** Kesit → **Nasıl kullanılır:** `pass = 2` ve `slice = 0.45` ile iç yapıyı inceleyin.
- **Senaryo:** Başka motor → **Nasıl kullanılır:** Ayrı bir canvas’ı doku olarak kullanın ve ton eşlemeyi iki kez uygulamayın.

## Alternatifler
- **Blender Cycles** — çevrimdışı hacim render’ı için.
- **Three.js Sky** — yalnızca atmosfer ve güneş gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Tarayıcıda aynı bulutun ışığını ve hareketini ayrı ayrı yönetmek istiyorsan.
- ❌ **Kullanma:** Fiziksel hava tahmini veya WebGL 2 olmadan çalışma gerekiyorsa.
