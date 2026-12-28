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
- **Veri tarihi 2026-12-28:** Yıldız: **1.727** · Fork: **107** · Açık issue/PR: **30** · Son commit: [2026-12-28](https://github.com/Gradiated/grad/commit/d1ed79b7a402d4704c9d58d58848cc02ec8f5260) · Son sürüm: [v0.12.0](https://github.com/Gradiated/grad/releases/tag/v0.12.0) (2026-12-27) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/Gradiated/grad)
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
