# tear — Eşzamanlı işlemleri farklı sıralarda sınayan test araçları

**Repo:** https://github.com/anomalyco/tear · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Tear, tanımladığınız eylemleri gerçek uygulamada farklı sıralarla yürütür. Her adımda korunması gereken kuralları denetler ve hata veren akışı yeniden oynatabilir.

## Kullanım alanları
- Aynı koltuğa iki rezervasyon isteği göndermek.
- Çevrimdışı değişikliklerin eşitleme sonrası korunduğunu sınamak.
- Rust işlevleri için girdi üretmek.

## Avantajlar
- Saat ve ağ davranışını denetleyebilir.
- `tear view` eylemleri ve yanıtları adım adım gösterir.
- TypeScript, Rust ve Swift için özellik tabanlı testler sunar.

## Dezavantajlar
- Modelin atladığı işlemler denenmez.
- Harici servislerin davranışını temsil etmek ek çalışma ister.
- Çok sayıda başarılı koşu tüm sıralamaları kapsamayabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **2.337** · Fork: **86** · Açık issue/PR: **68** · Son commit: [2026-12-28](https://github.com/anomalyco/tear/commit/356a2d15675277662a43f7f0fe88b717de2064f8) · Son sürüm: [v0.4.0](https://github.com/anomalyco/tear/releases/tag/v0.4.0) (2026-12-16) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/anomalyco/tear)
- Değerlendirme (2026-12-28): Aktif geliştirme sürüyor. Tekrar kayıtlarıyla birlikte test sürümünü saklayın.

## Best practices
- **Senaryo:** Rezervasyon → **Nasıl kullanılır:** Her adımdan sonra onaylı bilet sayısını kapasiteyle karşılaştırın.
- **Senaryo:** Hata düzeltme → **Nasıl kullanılır:** Aynı tekrar anahtarını düzeltmeden önce ve sonra çalıştırın.

## Alternatifler
- **fast-check** — TypeScript için girdi üretimi.
- **Loom** — Rust eşzamanlılık testleri.

## Karar özeti
- ✅ **Kullan:** Aralıklı hataları aynı işlem sırasıyla yeniden üretmek istiyorsan.
- ❌ **Kullanma:** Yalnızca yük altında gecikme ölçmek istiyorsan.
