# grad — Belirli görevler için dil modellerini ince ayardan dağıtıma taşıyan araçlar

**Repo:** https://github.com/Gradiated/grad · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
grad veri kümesini bir eğitim tarifiyle eşleştirir. Örneğin geçmiş destek taleplerinden hangi modelin yanıt vereceğini seçen bir yönlendirici eğitebilirsiniz.

## Kullanım alanları
- Güvenlik sınıflandırıcısı eğitmek.
- Küçük bir modelin yanıt biçimini örneklerle öğretmek.

## Avantajlar
- grad ui ile yerel arayüz açılabilir.
- LoRA ağırlıkları indirilip vLLM ile sunulabilir.

## Dezavantajlar
- Eğitim için hesaplama kaynağı planlamak gerekir.
- Hatalı etiketler yönlendirme kararlarına yansıyabilir.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/Gradiated/grad/commit/f47fb5ee1f9bb54989a881bb4b519762a9dca42f) · Yıldız: **1719** · Fork: 106 · Açık issue/PR: 31 · Son sürüm: [v0.12.0](https://github.com/Gradiated/grad/releases/tag/v0.12.0) (2026-12-27)
- Değerlendirme (2026-12-28): Aktif beta. Komut seçenekleri ve tarifler sürümler arasında değişebilir.

## Best practices
- **Senaryo:** Değerlendirme → **Nasıl kullanılır:** Son haftanın taleplerini eğitimden ayırıp yanlış yönlendirme oranını ölçün.
- **Senaryo:** Tekrarlanabilirlik → **Nasıl kullanılır:** Veri sürümünü, temel modeli ve SFT tarifini aynı deney kaydında saklayın.

## Alternatifler
- **TRL** — eğitim döngüsünü Python ile özelleştirmek için.
- **Axolotl** — yapılandırma dosyalarıyla ince ayar için.

## Karar özeti
- ✅ **Kullan:** Tekrarlanan bir görev için etiketli örneklerin ve başarı ölçütün varsa.
- ❌ **Kullanma:** Yalnızca hazır bir modeli çalıştırmak istiyorsan.
