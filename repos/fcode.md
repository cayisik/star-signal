# fcode — Terminal ve masaüstünde aynı kodlama oturumunu sürdüren Rust aracı

**Repo:** https://github.com/ftooling/fcode · **Dil:** Rust · **Lisans:** AGPL-3.0-or-later

## Ne işe yarar?
fcode, ajanın adımlarını arka planda çalışan bir hizmet üzerinden SQLite günlüğüne kaydeder. Terminalde başlattığınız işi masaüstünde aynı geçmişle açabilirsiniz.

## Kullanım alanları
- Terminalde hata ayıklamak.
- Masaüstünde değişiklikleri incelemek.
- Ollama ile yerel model denemek.
- Bağımsız modülleri farklı ajanlara vermek.

## Avantajlar
- Arayüzler tek geçmişi paylaşır.
- Geliştirme ve kararlı sürüm profilleri verileri ayırır.
- /swarm çalışanları ayrı Git çalışma ağaçları kullanır.
- Gerekli yalıtım aracı eksikse komut engellenir.

## Dezavantajlar
- Ortak oturumlar arka plan hizmetine bağlıdır.
- Komut yalıtımı işletim sistemine göre değişir.
- Çoklu ajanlar model çağrısı maliyetini artırabilir.
- Yerel modeller için ayrıca model sunucusu gerekir.

## Repo sağlığı
- Son commit: [2026-12-26](https://github.com/ftooling/fcode/commit/bd15255e68f1c5839f7309df913b5365a5102840) · Yıldız: **358** · Fork: 10 · Açık issue/PR: 21 · Son sürüm: [v1.0.9](https://github.com/ftooling/fcode/releases/tag/v1.0.9) (2026-12-26)
- Değerlendirme (2026-12-28): Aktif. Sürüm geçişlerinde oturum devamlılığını kontrol edin.

## Best practices
- **Senaryo:** Deneme → **Nasıl kullanılır:** Yeni ayarları dev profilinde sınayın.
- **Senaryo:** Geçiş → **Nasıl kullanılır:** Terminaldeki son adımı masaüstü günlüğüyle karşılaştırın.
- **Senaryo:** Paralel iş → **Nasıl kullanılır:** Testleri ve belgeleri ayrı çalışanlara verip birleşik farkı inceleyin.

## Alternatifler
- **Aider** — Terminalde Git odaklı düzenleme için.
- **Codex** — IDE eklentisiyle çalışmak için.

## Karar özeti
- ✅ **Kullan:** Aynı ajan oturumuna birkaç arayüzden erişmek istiyorsan.
- ❌ **Kullanma:** Arka plan hizmeti çalıştıramıyorsan.
