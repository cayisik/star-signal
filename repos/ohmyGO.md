# ohmyGO — Go projelerinde ajanların yaptığı değişiklikleri denetleyen araçlar

**Repo:** https://github.com/boracomet/ohmyGO · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
ohmyGO, yapay zekâ ajanlarının yazdığı Go kodunda sık çıkan hataları arayan komut satırı aracı ve ajan becerisidir. Yok sayılan hata, durmayan goroutine veya kitaplık içinde `panic` gibi 18 kuralı kontrol eder. `gate` komutu testleri ve diğer denetimleri tek sırada çalıştırır.

## Kullanım alanları
- Ajanın yazdığı Go kodunu denetlemek.
- CI içinde ortak kalite kapısı kurmak.
- Eski uygulamayı parça parça Go'ya taşımak.
- Go önbelleğinin kapladığı yeri ölçmek.

## Avantajlar
- **Kodun yapısını okur:** kurallar düz metin araması yerine Go sözdizimi ağacını kullanıyor.
- **Eksik aracı gizlemez:** kurulu olmayan denetim `pass` değil `degraded` diye görünüyor.
- **Yeni bağımlılığı fark eder:** ajanın eklediği paket önceki `go.mod` ile karşılaştırılıyor.
- **Ajansız da çalışır:** tek Go programı; GitHub Action ve JSON çıktısı var.

## Dezavantajlar
- **Kanca kurulumu çökebilir:** ayar dosyasının içi yalnız `null` ise `hooks.Install` hata veriyor; düzeltme listesi açık ([#3](https://github.com/boracomet/ohmyGO/issues/3)).
- **Windows testinde sorun var:** aynı incelemede `hooks.TestStop` başarısız olmuş.
- **Puan kalite kanıtı değil:** 100 almak iş mantığının doğru olduğunu göstermez.
- **Eski projede çok uyarı çıkarabilir;** hepsini aynı gün düzeltmek riskli olur.
- **Bakım kısa:** 8 Aralık'tan beri ana dal değişmemiş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **146** · Fork: **6** · Açık issue/PR: **1** · Son commit: [2026-12-08](https://github.com/boracomet/ohmyGO/commit/da37be8e19d9a715259c2c26d3ee485f0db5c95f) · Son sürüm: [v0.3.1](https://github.com/boracomet/ohmyGO/releases/tag/v0.3.1) (2026-12-07) · Son push: 2026-12-08 · Arşiv: hayır · [GitHub](https://github.com/boracomet/ohmyGO)
- Değerlendirme (2026-12-30): **durgun** — 5 Aralık 2026'da açıldı, son değişiklik 8 Aralık'ta; v0.3.1 yayımlandı. Belgeler ve kayıt incelendi, denetim çalıştırılmadı.

## Best practices
- **Senaryo:** İlk denetim → **Nasıl kullanılır:** `ohmygo audit --cwd` ile yalnız rapor al, otomatik düzeltmeyi sonraya bırak.
- **Senaryo:** CI → **Nasıl kullanılır:** `gate` çıktısında `degraded` görürsen eksik aracı kur; bunu başarı sayma.
- **Senaryo:** Taşıma → **Nasıl kullanılır:** Eski programın gerçek çıktılarını sakla ve her Go parçasını bunlarla karşılaştır.

## Alternatifler
- **golangci-lint** — Geniş kural seçimi ve olgun Go denetimi istiyorsan.
- **go vet** — Go ile gelen temel kontroller yeterliyse.
- **Staticcheck** — Ajan akışı olmadan güçlü statik inceleme arıyorsan.

## Karar özeti
- ✅ **Kullan:** Go kodunu ajanlarla yazıyor ve aynı denetimleri her değişiklikte çalıştırmak istiyorsan.
- ❌ **Kullanma:** golangci-lint, yarış testi ve güvenlik taraması zaten CI'da düzenli çalışıyorsa.
