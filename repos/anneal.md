# anneal — Rust kodunun davranışını Lean 4 ile doğrulama

**Repo:** https://github.com/google/anneal · **Dil:** Lean · **Lisans:** Apache-2.0

## Ne işe yarar?
Anneal, Rust kodunu beklenen davranışın tanımı ve sunduğunuz ispatla karşılaştırır. Rapor, kanıtlanan özelliklerle kabul edilen varsayımları ayırır.

## Kullanım alanları
- Unsafe işlevlerin önkoşullarını incelemek.
- Bir bölme işleminin sıfır girdisindeki davranışını tanımlamak.
- Kod değişince ispatı tekrar denetlemek.

## Avantajlar
- Varsayımlar incelemeye açıktır.
- Bellek güvenliği dışında davranış özelliklerini de ifade edebilirsiniz.
- İspat kodla birlikte denetlenir.

## Dezavantajlar
- Alfa aşamasında ve sonuçlar tek başına güvence sağlamaz.
- Lean bilgisi ve elle ispat emeği gerekir.
- Eksik şartname önemli davranışları dışarıda bırakabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **4.899** · Fork: **167** · Açık issue/PR: **563** · Son commit: [2026-12-22](https://github.com/google/anneal/commit/67c96c46aa870c93d8bb0d4df4c82c163db879af) · Son sürüm: [ci-engine-36e62be82a5c](https://github.com/google/anneal/releases/tag/ci-engine-36e62be82a5c) (2026-12-16) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/google/anneal)
- Değerlendirme (2026-12-28): Son yayın CI motoruna ait. Doğrulayıcı için [alfa 19](https://github.com/google/anneal/releases/tag/anneal-v0.2.0-alpha.19) ayrı yayımlanmış.

## Best practices
- **Senaryo:** Pilot çalışma → **Nasıl kullanılır:** Tek bir küçük işlev seçip sınır girdilerini tanımlayın.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Rapordaki her varsayımı çağıran kodun nasıl karşıladığını belgeleyin.

## Alternatifler
- **Kani** — sınırlı model denetimi.
- **Verus** — Rust içinde doğrulama ifadeleri.

## Karar özeti
- ✅ **Kullan:** Lean deneyimin varsa ve kritik bir Rust işlevini inceleyeceksen.
- ❌ **Kullanma:** Otomatik ve kesin bir üretim onayı arıyorsan.
