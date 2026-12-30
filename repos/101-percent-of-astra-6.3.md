# 101-percent-of-astra-6.3 — Codex için 16 beceri ve ayrı bir Astra profili

**Repo:** https://github.com/51bodila/101-percent-of-astra-6.3 · **Dil:** PowerShell · **Lisans:** MIT

## Ne işe yarar?
Bu paket, Codex'i GPT-6.3 Astra ile daha düzenli çalıştırmak için 16 beceri, 10 kısa AGENTS.md kuralı ve ayrı bir çalışma profili kurar. Görevi netleştirme, büyük işi planlama, sonucu doğrulama, kod inceleme ve arayüz kontrolü gibi adımlar hazır gelir. Modelin kendisini vermez ve değiştirmez; yalnız Codex'e nasıl çalışacağını söyler. Adındaki yüzde 101 bir ölçüm değildir.

## Kullanım alanları
- Belirsiz isteği uygulanabilir görev tarifine çevirmek.
- Büyük işi kodlamadan önce planlamak.
- "Bitti" denen işi test ve kanıtla kontrol ettirmek.
- Şişmiş AGENTS.md dosyasını sadeleştirmek.
- Tek bir başarı ölçüsünü gece boyunca geliştirmek.

## Avantajlar
- **Az müdahaleci:** becerilerin dokuzu yalnız adını yazınca açılıyor.
- **Kaynakları belli:** kurallar `SOURCES.md` içinde bağlantılı, projeye ait yorumlar ayrı işaretli.
- **Ayar dosyanı ezmez:** ana `config.toml` yerine ayrı Astra profili kullanıyor.
- **Kaldırılabilir:** kurulum betiği işaretli blok ekliyor, kaldırıcı da var.
- **Windows ve Ubuntu** her değişiklikte otomatik sınanıyor.

## Dezavantajlar
- **Astra erişimi gerekir:** paket hesap, model veya kota sağlamaz.
- **Daha iyi sonuç kanıtlanmış değil:** isim pazarlama; bağımsız önce/sonra ölçümü sunulmuyor.
- **Kurallar her isteği etkiler:** AGENTS.md'ye eklenen metin bağlam tüketir ve kendi kurallarınla çakışabilir.
- **İki kurulum karıştırılmamalı:** eklenti ile betik birlikte kurulursa beceriler iki kez listelenir.
- **Uzun gece işleri maliyetli olabilir;** bütçe ve durma koşulu senin sorumluluğunda.
- **Bakım kısa sürmüş:** 18 Aralık'tan beri değişiklik yok.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.618** · Fork: **96** · Açık issue/PR: **0** · Son commit: [2026-12-18](https://github.com/51bodila/101-percent-of-astra-6.3/commit/9a169a78d07850f09da5a276dd472f3ea27cb02a) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/51bodila/101-percent-of-astra-6.3)
- Değerlendirme (2026-12-30): **durgun** — 17 Aralık 2026'da açıldı, ertesi gün son kez değişti. Açık kayıt olmaması kusursuz olduğunu göstermez. README incelendi, paket kurulmadı.

## Best practices
- **Senaryo:** Düşük riskli başlangıç → **Nasıl kullanılır:** Yalnız eklenti yolunu seç; önce `$astra-task-brief`, sonra `$astra-verify-done` kullan.
- **Senaryo:** Kural kurulumu → **Nasıl kullanılır:** AGENTS.md'yi yedekle, eklenen on kuralı oku ve kendi kurallarınla çakışanı çıkar.
- **Senaryo:** Etkisini ölçmek → **Nasıl kullanılır:** Aynı üç görevi paketsiz ve paketli çalıştırıp süre, test sonucu ve token'ı karşılaştır.
- **Senaryo:** Gece işi → **Nasıl kullanılır:** Harcama üst sınırı, ölçülecek tek sayı ve kesin durma koşulu yaz.

## Alternatifler
- **superpowers** — Farklı ajanlarda çalışan daha geniş bir çalışma yöntemi istiyorsan.
- **Kendi AGENTS.md dosyan** — Birkaç proje kuralı yetiyorsa.
- **andrej-karpathy-skills** — Daha küçük bir kodlama kuralları paketi arıyorsan.

## Karar özeti
- ✅ **Kullan:** Codex ve Astra'yı kullanıyor, görev tarifi ile sonuç kontrolünü düzenli hâle getirmek istiyorsan.
- ❌ **Kullanma:** Farklı model kullanıyorsan, kanıtlanmış başarım artışı arıyorsan veya kuralların zaten iyi çalışıyorsa.
