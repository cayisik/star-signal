# kimodo-qwen-adapter — Kimodo ile hareket üretirken GPU belleği ihtiyacını azaltan metin kodlayıcı

**Repo:** https://github.com/ubaada/kimodo-qwen-adapter · **Dil:** Python · **Lisans:** Apache-2.0 (README)

## Ne işe yarar?
Adaptör, Qwen3-Embedding-0.6B çıktısını Kimodo’nun beklediği biçime dönüştürür. Böylece hareket modelini yeniden eğitmeden Llama 3 8B kodlayıcısını değiştirebilirsiniz.

## Kullanım alanları
- Metinden yürüme klibi üretme
- Hareketi başka iskelete aktarma
- GLB animasyon arşivi oluşturma
- Kodlayıcıları karşılaştırma

## Avantajlar
- Adaptör 67 MB.
- Qwen ile toplam kodlayıcı indirmesi yaklaşık 1,27 GB.
- Yazarın testinde toplam GPU belleği 17,2 GB’tan 2,43 GB’a düşmüş.
- Yalnız animasyonu kaydedebilir.

## Dezavantajlar
- Kimodo ağırlıkları ayrıca gerekir.
- Bellek ölçümü donanıma göre değişebilir.
- Benzer arama puanları ayak kaymasını ölçmez.
- GitHub lisans algılamıyor, Apache-2.0 beyanı README’de.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **414** · Fork: **43** · Açık issue/PR: **0** · Son commit: [2026-12-18](https://github.com/ubaada/kimodo-qwen-adapter/commit/9d78389a1478e1e622adf80adf9448e449cb5973) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/ubaada/kimodo-qwen-adapter)
- Değerlendirme (2026-12-28): Yakın zamanda güncellenmiş. Sürüm etiketi yerine commit kaydedin.

## Best practices
- **Senaryo:** Bellek → **Nasıl kullanılır:** Aynı süre ve hassasiyetle tepe belleğini ölçün.
- **Senaryo:** İskelet → **Nasıl kullanılır:** Kısa bir dönüşte ayak temasını inceleyin.
- **Senaryo:** Arşiv → **Nasıl kullanılır:** Aynı karakter için ek klipleri --anims-only ile saklayın.

## Alternatifler
- **Kimodo + Llama 3** — özgün kodlayıcıyla karşılaştırma için.
- **Mixamo** — hazır klip seçmek için.

## Karar özeti
- ✅ **Kullan:** Kimodo denemelerinde kodlayıcı belleğe sığmıyorsa.
- ❌ **Kullanma:** Hedef iskelette kontrol gerektirmeyen klipler arıyorsanız.
