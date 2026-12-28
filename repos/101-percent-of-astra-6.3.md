# 101-percent-of-astra-6.3 — Codex için 16 beceri ve ayrı bir Astra profili

**Repo:** https://github.com/51bodila/101-percent-of-astra-6.3 · **Dil:** PowerShell · **Lisans:** MIT

## Ne işe yarar?
Paket, görev tanımından sonuç kontrolüne kadar tekrarlanan işleri Codex becerilerine ayırıyor. Tam kurulum AGENTS.md kuralları ve orta çaba düzeyinde bir profil de ekliyor.

## Kullanım alanları
- Belirsiz bir hatayı test edilebilir göreve dönüştürmek.
- Eski proje talimatlarını sadeleştirmek.
- Uzun görevlerde bitiş koşullarını belirlemek.
- Tekrarlanan hatalar için değerlendirme örnekleri yazmak.

## Avantajlar
- Beceriler adlarıyla tek tek çağrılabiliyor.
- Eklenti yoluyla yalnızca beceriler kurulabiliyor.
- Profil ana config.toml dosyasını değiştirmiyor.
- Talimat düzenleyici yedek alıp farkları gösteriyor.

## Dezavantajlar
- Astra erişimini kullanıcı sağlamalı.
- Profil için en az Codex 0.134.0 gerekiyor.
- İki kurulum yöntemini birleştirmek becerileri çift listeliyor.
- İsimdeki yüzde ölçülmüş performans artışı ifade etmiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.606** · Fork: **94** · Açık issue/PR: **0** · Son commit: [2026-12-18](https://github.com/51bodila/101-percent-of-astra-6.3/commit/9a169a78d07850f09da5a276dd472f3ea27cb02a) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/51bodila/101-percent-of-astra-6.3)
- Değerlendirme (2026-12-28): Aktif. GitHub sürümü olmadığı için denediğiniz commit’i kaydedin.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Eklentiyle başlayıp tek bir hata raporunda task-brief çıktısını kontrol edin.
- **Senaryo:** Kural temizliği → **Nasıl kullanılır:** Bir kuralı kaldırıp aynı testi yeniden çalıştırın.
- **Senaryo:** Profil seçimi → **Nasıl kullanılır:** Aynı görevi iki temiz kopyada çalıştırıp süre ve geçen testleri karşılaştırın.

## Alternatifler
- **AGENTS.md** — Yalnızca proje kurallarını paylaşmak için.
- **OpenAI Skills** — Tek bir görev için hazır beceri seçmek için.

## Karar özeti
- ✅ **Kullan:** Codex görevlerini ortak bir kontrol listesiyle yürütüyorsan.
- ❌ **Kullanma:** Sadece bir proje kuralına ihtiyacın varsa.
