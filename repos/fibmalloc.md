# fibmalloc — İş parçacığı başına bellek bütçesi sunan C++23 ayırıcısı

**Repo:** https://github.com/rfgplk/fibmalloc · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
Küçük nesneleri boyutlarına göre gruplar ve boş yuvaları yeniden kullanır. Sayfa düzeyindeki isteklerde blokları Fibonacci dizisine göre böler ve boşalan kardeş blokları birleştirir.

## Kullanım alanları
- Oyun döngüsünde geçici nesneler
- Sunucuda istek tamponları
- Hesaplama işçilerine sabit bütçe ayırma
- Üretici ve tüketici arasında bellek devri

## Avantajlar
- Yalnızca başlık dosyalarıyla entegre edilir.
- Bit eşlemleri boş yuvaları gösterir.
- Başka iş parçacıklarından gelen iadeleri kuyruklar.
- İsteğe bağlı sayaçlarla tahsisleri izler.

## Dezavantajlar
- C++23 gerekir.
- Belgelenen hedefler Linux, FreeBSD ve NetBSD ile sınırlı.
- Sayfalara önceden yazmak başlangıç maliyeti yaratır.
- Büyük bir sınıfı kullanmak boş alan bırakabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **205** · Fork: **4** · Açık issue/PR: **4** · Son commit: [2026-12-27](https://github.com/rfgplk/fibmalloc/commit/81c68b09d8cf5b0ef3140cc74fd08b2eb0a80aa1) · Son sürüm: [v1.1.1](https://github.com/rfgplk/fibmalloc/releases/tag/v1.1.1) (2026-12-26) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/rfgplk/fibmalloc)
- Değerlendirme (2026-12-28): Aktif. Gecikme kazancı iş yüküne bağlı.

## Best practices
- **Senaryo:** Oyun → **Nasıl kullanılır:** En yavaş yüzde birlik dilimde kare süresini karşılaştırın.
- **Senaryo:** Kapasite → **Nasıl kullanılır:** Yuvaları gerçek nesne boyutu dağılımına göre ayarlayın.
- **Senaryo:** Sunucu → **Nasıl kullanılır:** Başka iş parçacığında serbest bırakılan tamponlarla yük testi yapın.

## Alternatifler
- **mimalloc** — Windows desteği gerekiyorsa.
- **jemalloc** — ayrıntılı yığın profili için.

## Karar özeti
- ✅ **Kullan:** İşçi başına bellek talebini ölçebiliyorsanız.
- ❌ **Kullanma:** C++23 kullanamıyorsanız veya Windows ana hedefinizse.
