# Rustyard — Kullandığınız yazılımlara Rust ile yazılmış alternatifler bulan uygulama mağazası

**Repo:** https://github.com/rustyardorg/rustyard · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
grep araması ripgrep gibi seçenekleri ve geçişte kaybedebileceğiniz özellikleri gösterir. Mağaza ayrıca uygulamaları kurar ve günceller.

## Kullanım alanları
- Editör karşılaştırma
- Komut satırı aracı keşfi
- Kullanıcı hesabına kurulum
- MCP ile katalog sorgulama

## Avantajlar
- Mevcut araç adıyla arama yapılabilir.
- İndirilen dosyanın sağlama toplamını kontrol eder.
- Windows, macOS ve Linux desteği sunar.
- REST API ile envanterlere bağlanabilir.

## Dezavantajlar
- Katalog Rust uygulamalarıyla sınırlı.
- Her uygulama her platformda bulunmayabilir.
- Sağlama toplamı kod kalitesini göstermez.
- Benzer araçların bayrakları farklı olabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.891** · Fork: **180** · Açık issue/PR: **52** · Son commit: [2026-12-28](https://github.com/rustyardorg/rustyard/commit/ec4561f0c1c10d22baaecbd4c3e85935fadb3403) · Son sürüm: [v0.55.0](https://github.com/rustyardorg/rustyard/releases/tag/v0.55.0) (2026-12-27) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/rustyardorg/rustyard)
- Değerlendirme (2026-12-28): Aktif, sürümler hızla değişiyor.

## Best practices
- **Senaryo:** Arama → **Nasıl kullanılır:** grep ve ripgrep sonuçlarını gizli dosyalar içeren bir dizinde karşılaştırın.
- **Senaryo:** Editör → **Nasıl kullanılır:** Zed'e geçmeden önce gerekli eklentileri listeleyin.
- **Senaryo:** Dağıtım → **Nasıl kullanılır:** Güncellemeyi önce tek kullanıcı hesabında sınayın.

## Alternatifler
- **Homebrew** — farklı dillerde yazılmış paketler için.
- **Cargo** — Rust araçlarını kaynaktan derlemek için.

## Karar özeti
- ✅ **Kullan:** Bildik araçların Rust karşılıklarını deneyerek seçmek istiyorsanız.
- ❌ **Kullanma:** Tüm sistem paketlerini tek yerden yönetmeniz gerekiyorsa.
