# swash — WebGPU ile tarayıcıda gerçek zamanlı kıyı simülasyonu

**Repo:** https://github.com/Zicore/swash · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Swash, three.js ve WebGPU ile dalgaların kıyıya vurup çekilmesini canlandırır. Su çekilirken kumda ıslak izler kalır. Dalga sesi de simülasyon verilerinden anlık üretilir.

## Kullanım alanları
- Kumda kanal açıp suyun akışını izlemek.
- Etkileşimli bir sahnede ses ve görüntü uyumunu incelemek.

## Avantajlar
- Kum kazma ve taş atma aynı sahnede denenebilir.
- Dokunmatik ekran ve fare kontrolleri belgelenmiş.

## Dezavantajlar
- Tarayıcıda WebGPU desteği gerekir.
- Yerel geliştirme Node.js 22 ve görsel dosyalar için Git LFS gerektirir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **238** · Fork: **43** · Açık issue/PR: **3** · Son commit: [2026-12-18](https://github.com/Zicore/swash/commit/339d120f44c268ef43c3d9b30b94b7cc63fcadc8) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/Zicore/swash)
- Değerlendirme (2026-12-28): GitHub sürümü yok. Donanım uyumunu önce [canlı demoda](https://zicore.github.io/swash/) sınayın.

## Best practices
- **Senaryo:** Gözlem → **Nasıl kullanılır:** F ile uçuşa geçip kıyıya yukarıdan bakın.
- **Senaryo:** Deney → **Nasıl kullanılır:** 2 ile küreği seçip su hattını kesen bir kanal açın.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Klonlamadan önce Git LFS’yi etkinleştirin.

## Alternatifler
- **three.js Water** — basit bir su yüzeyi için.
- **Blender Mantaflow** — çevrimdışı sıvı animasyonu için.

## Karar özeti
- ✅ **Kullan:** Etkileşimli dalga ve kum efektlerinin nasıl birleştiğini inceleyeceksen.
- ❌ **Kullanma:** WebGPU desteği olmayan cihazları hedefliyorsan.
