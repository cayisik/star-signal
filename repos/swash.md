# swash — WebGPU ile tarayıcıda gerçek zamanlı kıyı simülasyonu

**Repo:** https://github.com/Zicore/swash · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Swash, tarayıcıda içinde yürünebilen canlı bir kumsal benzetimidir. Dalgalar kıyıya vurur, köpük bırakır ve kumu ıslatır. Kumu kazabilir, taş atabilir, kovayla su taşıyabilir veya yükselip kıyıyı yukarıdan izleyebilirsin. Görüntü three.js ve WebGPU ile, dalga sesi de benzetimden canlı üretilir.

## Kullanım alanları
- Etkileşimli su ve kum tekniğini incelemek.
- Tarayıcıda kısa bir sahil deneyimi sunmak.
- Kanal açıp suyun yolunu görmek.
- Ses ile görüntüyü aynı veriden üretmeyi öğrenmek.

## Avantajlar
- **Çok yönlü etkileşim:** kürek, kova, taş, sopa ve top aynı sahnede.
- **Ses ayrı döngü değil:** kıyıdaki harekete göre üretiliyor.
- **Dokunma ve fare desteği** ile fotoğraf kipi var.
- **Kaynak MIT lisanslı;** hazır canlı demo bulunuyor.

## Dezavantajlar
- **Her cihazda çalışmıyor:** bir kullanıcı kumla etkileşim kuramadığını bildirmiş (#2).
- **Bazı ekran kartlarında kum veya su kaybolabiliyor:** 16 doku sınırı için düzeltme PR #1'de bekliyor.
- **WebGPU gerekli;** eski tarayıcı için yedek görüntü yok.
- **Yerel kopya Git LFS ister;** kurmadan klonlanırsa taş ve dokular eksik kalır.
- **Fiziksel kıyı aracı değildir;** gerçek erozyon veya dalga güvenliği hesabında kullanma.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **245** · Fork: **44** · Açık issue/PR: **3** · Son commit: [2026-12-18](https://github.com/Zicore/swash/commit/339d120f44c268ef43c3d9b30b94b7cc63fcadc8) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/Zicore/swash)
- Değerlendirme (2026-12-30): **durgun demo** — 18 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler ve kayıtlar incelendi, canlı sayfanın hızı ölçülmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Kürekle su hattına dik kanal aç; hareketsiz kalırsa cihazın WebGPU desteğini kontrol et.
- **Senaryo:** Geliştirme → **Nasıl kullanılır:** Klonlamadan önce `git lfs install`, sonra dokuların gerçek dosya olduğunu doğrula.
- **Senaryo:** Kendi projen → **Nasıl kullanılır:** Eski cihazda video veya sabit görsel yedeği koy, sesi kullanıcı isteyince başlat.

## Alternatifler
- **Three.js Water** — Yalnız hareketli su yüzeyi gerekiyorsa.
- **watershed** — Etkileşimsiz doğa filmi görmek istiyorsan.
- **Blender Mantaflow** — Çevrimdışı ve daha denetimli sıvı sahnesi hazırlayacaksan.

## Karar özeti
- ✅ **Kullan:** WebGPU destekli cihazda kum, su ve sesi birlikte araştırmak istiyorsan.
- ❌ **Kullanma:** Bütün tarayıcıları desteklemen veya bilimsel kıyı benzetimi yapman gerekiyorsa.
