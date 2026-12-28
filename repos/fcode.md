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
- **Veri tarihi 2026-12-28:** Yıldız: **359** · Fork: **10** · Açık issue/PR: **20** · Son commit: [2026-12-28](https://github.com/ftooling/fcode/commit/d565229e3662720ef4ff25240115a1204e746d27) · Son sürüm: [v1.0.10](https://github.com/ftooling/fcode/releases/tag/v1.0.10) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/ftooling/fcode)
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
