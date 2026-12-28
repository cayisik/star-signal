# code-proof — Lean 4 ile program davranışını inceleyen doğrulama araçları

**Repo:** https://github.com/facebookresearch/code-proof · **Dil:** Lean · **Lisans:** Apache-2.0 (proofcert hariç)

## Ne işe yarar?

Bir fonksiyonun beklenen sonucu verip vermediğini matematiksel bir model üzerinde inceler. Seçilen yönteme göre karşı örneği gerçek kodda tekrarlar veya C kodu için belirli bir özelliği ispatlar.

## Kullanım alanları

- Fonksiyon sözleşmelerini sınama
- Protokol durumlarını modelleme
- C için son koşulları ispatlama
- Kod incelemesinde varsayımları belgeleme

## Avantajlar

- Breeze sadeleştirmeleri kaydeder.
- Karşı örnekler gerçek kodla karşılaştırılabilir.
- Flight ispat bağımlılıklarını görselleştirir.
- Cert, CompCert’in biçimsel C tanımını kullanır.

## Dezavantajlar

- Breeze ispatı modelle sınırlıdır.
- Flight çevirisinin doğruluğu testlere dayanır.
- Cert yalnızca Linux x86_64 üzerinde C destekler.
- Kapsamlı çalışmalar haftalar sürebilir.

## Repo sağlığı

- **Veri tarihi 2026-12-28:** Yıldız: **563** · Fork: **38** · Açık issue/PR: **1** · Son commit: [2026-12-18](https://github.com/facebookresearch/code-proof/commit/a9855841611852b50c570ee90a2f27e60556946c) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/facebookresearch/code-proof)
- Değerlendirme (2026-12-28): aktif.

## Best practices

- **Senaryo:** Küçük işlev → **Nasıl kullanılır:** Breeze ile bir sıralama işlevinin eleman sayısını koruduğunu inceleyin.
- **Senaryo:** Protokol → **Nasıl kullanılır:** Flight öncesinde izin verilen durum geçişlerini yazın.
- **Senaryo:** Rapor → **Nasıl kullanılır:** İspatlanan koşulla birlikte kapsam dışı girdileri de belirtin.

## Alternatifler

- **Hypothesis** — Python’da örnek üreterek özellik sınamak için.
- **Frama-C** — C kaynak kodunda ACSL sözleşmeleri için.

## Karar özeti

- ✅ **Kullan:** Kesin tanımlı bir özelliği ve varsayımlarını incelemek istiyorsanız.
- ❌ **Kullanma:** Tüm uygulama için otomatik doğruluk garantisi bekliyorsanız.
