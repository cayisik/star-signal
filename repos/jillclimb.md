# jillclimb — Rust uygulamalarına gömülebilen deneysel JavaScript ve WebAssembly yorumlayıcıları

**Repo:** https://github.com/openai/jillclimb · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
jillclimb, JavaScript kodunu uygulamanın kendi sürecinde çalıştırır. WebAssembly için willclimb yorumlayıcısını ayrı kullanabilir veya JavaScript içinden çağırabilirsiniz. Kaynak sınırlarını ana uygulama belirler.

## Kullanım alanları
- Kullanıcı tanımlı dönüşümleri denemek.
- Bir Wasm eklentisini Rust’tan çağırmak.
- Betiklerin bellek tüketimini karşılaştırmak.
- Girdi bekleyen bir hesabı duraklatmak.

## Avantajlar
- İşlem bütçesi ve canlı bellek ayrı sınırlanır.
- Saat ve rastgelelik kaynaklarını uygulama sağlar.
- Duraklatılan görev tamamlanmış çağrıları yinelemeden sürer.
- Yorumlayıcılar Rust standart kitaplığına ihtiyaç duymaz.

## Dezavantajlar
- Proje deneysel ve kararlı sürümü yok.
- Girdi ve çıktı bağlantılarını uygulama geliştiricisi kurar.
- Bazı ISO dışı tarihlerde Date.parse uyumsuzluğu bildirilmiş.
- Büyük dizilerde tekrarlı shift() çağrıları için performans sorunu bildirilmiş.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **936** · Fork: **70** · Açık issue/PR: **21** · Son commit: [2026-12-22](https://github.com/openai/jillclimb/commit/e5474ac9121e949be6c1de8c71cf2e58aa5415dc) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/openai/jillclimb)
- Değerlendirme (2026-12-27): aktif, erken aşamada. Kendi betiklerinizle uyumluluğu ölçün.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** tests/suites/host/example.rs örneğini küçük bir dönüşüme uyarlayın.
- **Senaryo:** Bütçe → **Nasıl kullanılır:** Aynı girdide işlem ve bellek sınırlarını ayrı ayrı düşürerek duraklama davranışını kaydedin.
- **Senaryo:** Tarih testi → **Nasıl kullanılır:** ISO biçimli örneklerle beklenen zaman damgalarını karşılaştırın.

## Alternatifler
- **Wasmtime** — yalnızca Wasm çalıştırmak için.
- **QuickJS** — küçük bir C tabanlı JavaScript motoru için.

## Karar özeti
- ✅ **Kullan:** Rust içinde kaynak sınırları olan betik yürütmeyi prototiplemek istiyorsan.
- ❌ **Kullanma:** Üretimde doğrulanmış bir süreç yalıtımı garantisi gerekiyorsa.
