# Hypermouse — Fare düğmelerine etkin uygulamaya göre görev atayan masaüstü aracı

**Repo:** https://github.com/Dazfasta/hypermouse · **Dil:** C# · **Lisans:** GPL-3.0

## Ne işe yarar?
Hypermouse odaktaki pencereye göre fare profilini değiştirir. Aynı yan düğme tarayıcıda önceki sayfaya dönebilir, çizim uygulamasında son işlemi geri alabilir.

## Kullanım alanları
- Her oyun için ayrı tuş düzeni oluşturmak.
- Sık kullanılan editör kısayollarını fareye taşımak.
- Az düğmeli bir fareye ikinci bir komut katmanı eklemek.

## Avantajlar
- Düğmeye bastığınızda ilgili satır görünür.
- Kısa ve uzun basışa farklı görevler atanabilir.
- Makro zamanlamasını ayarlayabilir ve profilleri yedekleyebilirsiniz.

## Dezavantajlar
- DPI ve RGB denetimleri Linux’a özgüdür.
- Donanım ayarları fare modeline bağlıdır.
- Mac’te Erişilebilirlik izni gerekir.
- Pencere değiştiğinde aynı düğme beklenmedik bir komut verebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **201** · Fork: **5** · Açık issue/PR: **0** · Son commit: [2026-12-26](https://github.com/Dazfasta/hypermouse/commit/2cf6fabe96caf973a07f68eddb6762582d4dd6c6) · Son sürüm: [v1.2.9](https://github.com/Dazfasta/hypermouse/releases/tag/v1.2.9) (2026-12-26) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/Dazfasta/hypermouse)
- Değerlendirme (2026-12-27): aktif. Son sürüm tek başına değiştirici tuş atamalarını ele alıyor.

## Best practices
- **Senaryo:** Çizim → **Nasıl kullanılır:** Pick window ile çizim uygulamasını seçip geri al komutunu boş tuvalde sınayın.
- **Senaryo:** Ortak profil → **Nasıl kullanılır:** Genel profile geri ve ileri atayın, yalnızca gerekli uygulamalarda değiştirin.
- **Senaryo:** Tekrarlı işlem → **Nasıl kullanılır:** Turbo özelliğini açmadan önce acil durdurmayı deneyin.

## Alternatifler
- **Karabiner-Elements** — Mac’te klavye kurallarını da özelleştirmek için.
- **Piper** — Linux’ta desteklenen farelerin donanım ayarlarına odaklanıyorsanız.

## Karar özeti
- ✅ **Kullan:** Fare düğmelerinin işlevi uygulamayla birlikte değişsin istiyorsan.
- ❌ **Kullanma:** Windows veya macOS üzerinde DPI ve RGB denetimi arıyorsan.
