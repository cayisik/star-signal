# tear — Eşzamanlı işlemleri farklı sıralarda sınayan test araçları

**Repo:** https://github.com/anomalyco/tear · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Tear, arada bir çıkan eşzamanlılık hatalarını bulmak için gerçek uygulamanı binlerce farklı işlem sırasıyla çalıştıran bir test aracıdır. Sen kullanıcının yapabileceği işlemleri ve hiç bozulmaması gereken kuralı yazarsın. Tear hatayı en kısa adımlara indirir ve aynı hatayı her makinede yeniden oynatan bir anahtar verir. TypeScript, Rust, Swift ve Kotlin için kullanılabilir.

## Kullanım alanları
- Aynı koltuğun iki kişiye satılmasını yakalamak.
- Çevrimdışı değişikliklerin eşitlemede kaybolmadığını sınamak.
- İstemci ve sunucuyu aynı denetimli ağda çalıştırmak.
- Bir işlev için rastgele girdilerle kural testi yazmak.
- Ajana olası yarış hatalarını aratmak.

## Avantajlar
- **Gerçek kodu çalıştırır:** ödeme gibi dış hizmetler dışında sahte bileşen istemez.
- **Hata tekrar edilebilir:** anahtarla aynı işlem sırasına dönülür.
- **Anlaşılır sonuç:** `tear view` her adımı ve yanıtı gösterir.
- **Var olan testlere uyum:** özellik testleri Bun, Vitest, Jest, `cargo test` ve XCTest içinde çalışır.
- **Bilerek konmuş hata testi:** `--plant-bug`, aracın gerçekten bulabildiğini görmeni sağlar.

## Dezavantajlar
- **Yalnız yazdığını dener:** modelde olmayan işlem veya kural bulunmaz.
- **Bun gerekir:** `*.tear.ts` model testleri Node projesinde bile Bun ister.
- **Windows'ta eksikler:** derleme ve yol çözümleme sorunları açık ([#508](https://github.com/anomalyco/tear/issues/508)).
- **Ağ hatası gizlenebilir:** bir sunucu bağdaştırıcısının bağlantı hatasında başarılı çıktığı bildirilmiş (#510).
- **Kotlin paketi yayımlanmamış;** kaynak kopyası gerekiyor. Fiziksel iPhone için denenmiş komut yok.
- **Genç sürüm:** 0.4.0; komutlar ve kayıt biçimi değişebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.374** · Fork: **95** · Açık issue/PR: **73** · Son commit: [2026-12-30](https://github.com/anomalyco/tear/commit/c6adad115d15d59397672147dd764c42f59fc415) · Son sürüm: [v0.4.0](https://github.com/anomalyco/tear/releases/tag/v0.4.0) (2026-12-16) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/anomalyco/tear)
- Değerlendirme (2026-12-30): **aktif** — 10 Aralık 2026'da açıldı, düzeltmeler sürüyor. Belgeler ve kayıtlar incelendi, test yazılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** `tear init shop` örneğini `--plant-bug` ile çalıştır, hatayı gör, sonra `--fixed` ile karşılaştır.
- **Senaryo:** Rezervasyon → **Nasıl kullanılır:** Tek kural yaz: satılan bilet kapasiteyi aşmasın. Önce iki kullanıcı ve üç işlemle başla.
- **Senaryo:** Hata düzeltme → **Nasıl kullanılır:** Tekrar anahtarını kayda ekle, düzeltmeden önce ve sonra çalıştır, ardından yeni sıralarda da ara.
- **Senaryo:** CI → **Nasıl kullanılır:** Her PR'da kısa, gece uzun arama yap; sürümü sabitle.

## Alternatifler
- **fast-check** — TypeScript'te yalnız rastgele girdili test yetiyorsa.
- **Loom** — Sadece Rust iş parçacığı sıralarını inceleyeceksen.
- **k6** — Doğruluk değil, yük altında hız ölçeceksen.

## Karar özeti
- ✅ **Kullan:** "Bazen oluyor" denen hataları aynı sırayla yeniden üretip düzeltmek istiyorsan.
- ❌ **Kullanma:** Windows ana ortamınsa, yalnız yük testi gerekiyorsa veya sistemin kurallarını yazacak zamanın yoksa.
