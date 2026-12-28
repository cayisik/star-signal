# rattle — Program doğruluğu kanıtlarını makine koduna taşıyan deneysel sistem dili

**Repo:** https://github.com/anthropics/rattle · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Rattle işlevlerin ön ve son koşullarını ara gösterim (MIR) üzerinde kanıt yükümlülüklerine dönüştürür. Örneğin bir diziye erişen çağıran kod, indisin sınırlar içinde kaldığını kanıtlar.

## Kullanım alanları
- İşlev sözleşmelerini incelemek
- Derleyici doğrulamasını öğrenmek
- x86 modelini okumak
- Yorumlayıcıyla derleyici sonuçlarını karşılaştırmak

## Avantajlar
- Rust benzeri sözdizimi
- Açık ortam varsayımları
- Biçimsel MIR tanımı
- Kanıtlı örnek derleyici

## Dezavantajlar
- Kaynak koddan MIR’a çevirinin doğruluğu varsayılır
- Kanıt yazmak uzmanlık ister
- Güvenlik denetimi yapılmamış
- Katkı kabul edilmiyor

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **34.008** · Fork: **2.916** · Açık issue/PR: **742** · Son commit: [2026-12-17](https://github.com/anthropics/rattle/commit/3237c1496bb7566637d2bacf51c67d8c984d4e56) · Son sürüm: yok · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/anthropics/rattle)
- Değerlendirme (2026-12-28): Bakımı durdurulmuş araştırma önizlemesi. Proje güvenilmeyen kod için kullanılmamasını istiyor.

## Best practices
- **Senaryo:** Başlangıç → **Nasıl kullanılır:** Vec örneğinde indis koşulunu izleyin.
- **Senaryo:** Derleyici dersi → **Nasıl kullanılır:** exprc teoremini yorumlayıcıyla karşılaştırın.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Kanıtın dayandığı Linux varsayımlarını listeleyin.

## Alternatifler
- Verus — Rust kodu üzerinde kanıt için
- Lean — genel teorem ispatı için

## Karar özeti
- ✅ **Kullan:** Güvendiğiniz örneklerde derleyici kanıtlarını araştırıyorsanız.
- ❌ **Kullanma:** Üretim desteği veya güvenilmeyen kodun doğrulanması gerekiyorsa.
