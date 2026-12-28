# a0lite — Python standart kütüphanesiyle çalışan terminal ajanı

**Repo:** https://github.com/agent0ai/a0lite · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Agent Zero Lite görevleri tek bir araçla, terminal üzerinden yürütür. Eklentiler çekirdek işlevleri sarabilir veya değiştirebilir.

## Kullanım alanları
- Test çıktılarını özetlemek.
- Küçük bir web sitesi taslağı hazırlamak.
- Projeye özgü komutları eklentiye taşımak.

## Avantajlar
- Çekirdek ek Python paketi gerektirmez.
- Klasör ve sohbet ayarları genel tercihleri geçersiz kılabilir.
- Proje telemetri toplamadığını belirtiyor.

## Dezavantajlar
- Pip kurulumu Python 3.12 veya üstünü ister.
- Windows için belgelenen yol WSL kullanır.
- Terminal komutları kullanıcının dosyalarını değiştirebilir.
- Harici modele gönderilen içerik sağlayıcının veri koşullarına tabidir.

## Repo sağlığı
- Son commit: [2026-12-23](https://github.com/agent0ai/a0lite/commit/8ec153abdc157ff547f1b678dfd2dea87114e339) · Yıldız: **382** · Fork: 33 · Açık issue/PR: 0 · Son sürüm: [v0.20.1](https://github.com/agent0ai/a0lite/releases/tag/v0.20.1) (2026-12-23)
- Değerlendirme (2026-12-28): Aktif. Bellek ölçümleri seçilen görev ve modele bağlı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Geçici bir kopyada test raporu isteyin ve dosya farklarını inceleyin.
- **Senaryo:** Ayar çakışması → **Nasıl kullanılır:** Önce sohbeti, ardından klasör ayarlarını kontrol edin.
- **Senaryo:** Eklenti testi → **Nasıl kullanılır:** Aynı görevi eklenti açıkken ve kapalıyken karşılaştırın.

## Alternatifler
- **Aider** — Git odaklı kod düzenleme için.
- **Agent Zero** — web arayüzü isteyenler için.

## Karar özeti
- ✅ **Kullan:** Terminal işlerini az bağımlılıkla özelleştirmek istiyorsan.
- ❌ **Kullanma:** Yerel Windows desteği veya zorunlu komut yalıtımı gerekiyorsa.
