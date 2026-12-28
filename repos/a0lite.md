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
- **Veri tarihi 2026-12-28:** Yıldız: **384** · Fork: **34** · Açık issue/PR: **0** · Son commit: [2026-12-27](https://github.com/agent0ai/a0lite/commit/a11e6748473fe5c632ff91260f06840f459c379a) · Son sürüm: [v0.21.0](https://github.com/agent0ai/a0lite/releases/tag/v0.21.0) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/agent0ai/a0lite)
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
