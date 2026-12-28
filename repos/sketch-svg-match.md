# sketch-svg-match — çizimle SVG simgesi arama

**Repo:** https://github.com/made-in-common/sketch-svg-match · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Kaba bir çizimi SVG simgelerinin dış hatlarıyla karşılaştırır. TypeScript ile yazılmış motor şekilleri 32×32 pikselde işler.

## Kullanım alanları
- Adını bilmediğin bir simgeyi çizerek bul.
- Farklı paketlerde benzer simgeleri tara.

## Avantajlar
- Dolgu ve çizgi stillerini ortak hatlara indirger.
- Canvas gerektirmeden Web Worker ve Node.js içinde çalışır.

## Dezavantajlar
- İnce ayrıntılar küçültme sırasında kaybolabilir.
- Benzer şekiller farklı anlamlara gelebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **413** · Fork: **19** · Açık issue/PR: **1** · Son commit: [2026-12-11](https://github.com/made-in-common/sketch-svg-match/commit/3dc66666df8bae9fc1eeaf464520d6b90c31c398) · Son sürüm: [v0.1.1](https://github.com/made-in-common/sketch-svg-match/releases/tag/v0.1.1) (2026-12-11) · Son push: 2026-12-11 · Arşiv: hayır · [GitHub](https://github.com/made-in-common/sketch-svg-match)
- Değerlendirme (2026-12-28): 0.1 serisinde. Güncellemelerde sonuç sırasını kontrol et.

## Best practices
- **Senaryo:** Arama → **Nasıl kullanılır:** Beş çizim için doğru simgenin ilk onda olup olmadığını ölç.
- **Senaryo:** Hız → **Nasıl kullanılır:** Varsayılan hybrid ile dhash sürelerini karşılaştır.

## Alternatifler
- **Fuse.js** — adla arama.
- **Icônes** — hazır simge tarayıcısı.

## Karar özeti
- ✅ **Kullan:** Simge seçicine çizimle arama ekleyeceksen.
- ❌ **Kullanma:** Anlama göre eşleşme gerekiyorsa.
