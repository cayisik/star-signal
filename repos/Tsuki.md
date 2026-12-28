# Tsuki — SmallTide konuşmalarından gece eğitiminde model güncellemeleri üretir

**Repo:** https://github.com/raspy135/Tsuki · **Dil:** Rust · **Lisans:** MIT (README)

## Ne işe yarar?
Rust ve CUDA ile çalışan Tsuki, konuşmaları, araç sonuçlarını ve kullanıcı düzeltmelerini ek ağırlıklara dönüştürür. SmallTide bu ağırlıkları model yüklenirken uygular.

## Kullanım alanları
- Tekrarlanan araç seçimi hatalarını azaltmayı denemek.
- Bir düzeltmenin sonraki oturumlara etkisini ölçmek.

## Avantajlar
- Önceki ağırlıklara dönebilir ve sabah raporunu inceleyebilirsiniz.
- Eğitim için Python veya PyTorch gerekmez.

## Dezavantajlar
- Eğitim modelin ikinci kopyasını yükler. Bellek yetmezse sunucu eğitim boyunca durabilir.
- Konuşma kayıtları hassas veri içerebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **153** · Fork: **18** · Açık issue/PR: **4** · Son commit: [2026-12-18](https://github.com/raspy135/Tsuki/commit/2cfde47857a8f6f6719e96eac6661a226a5e2c13) · Son sürüm: [v0.1.1](https://github.com/raspy135/Tsuki/releases/tag/v0.1.1) (2026-12-18) · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/raspy135/Tsuki)
- Değerlendirme (2026-12-28): Erken sürüm. README MIT diyor ancak GitHub lisans alanı boş.

## Best practices
- **Senaryo:** Veri seçimi → **Nasıl kullanılır:** Yalnızca eğitim izni olan, temizlenmiş kayıtları kullanın.
- **Senaryo:** Kalite kontrolü → **Nasıl kullanılır:** Eğitime katılmayan görevlerde eski ve yeni ağırlıkları karşılaştırın.

## Alternatifler
- **PEFT** — özel adaptör deneyleri için.
- **LlamaFactory** — veri kümesiyle planlı ince ayar için.

## Karar özeti
- ✅ **Kullan:** SmallTide ve CUDA üzerinde sürekli öğrenmeyi sınamak istiyorsanız.
- ❌ **Kullanma:** Tek GPU ile kesintisiz hizmet gerekiyorsa.
