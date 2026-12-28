# Sweep — Mac’te disk kullanımını izleme ve dosyaları gözden geçirerek temizleme

**Repo:** https://github.com/Lunarion31/Sweep · **Dil:** Swift · **Lisans:** GPL-3.0

## Ne işe yarar?
Sweep ana klasörünüzü tarar, derleme klasörlerini ve oyun kurulumlarını tanır. Seçimi basılı tutarak onayladığınızda dosyaları Çöp Sepeti’ne taşır.

## Kullanım alanları
- Eski projelerin derleme çıktılarını bulmak.
- Menü çubuğundan boş alanı takip etmek.

## Avantajlar
- Never Touch listesiyle klasörleri koruyabilirsiniz.
- Recently Removed üzerinden çöpteki dosyaları geri alabilirsiniz.

## Dezavantajlar
- macOS 14 veya üzeri gerekir. Tam Disk Erişimi olmadan bazı yedekler görünmez.
- APFS klonları ve anlık görüntüler nedeniyle kazanılan alan dosya boyutundan az olabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **430** · Fork: **22** · Açık issue/PR: **6** · Son commit: [2026-12-25](https://github.com/Lunarion31/Sweep/commit/2298ad8aee76357edbcac40b00403c2e7f249962) · Son sürüm: [v1.3.2](https://github.com/Lunarion31/Sweep/releases/tag/v1.3.2) (2026-12-25) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/Lunarion31/Sweep)
- Değerlendirme (2026-12-28): Yakın tarihli sürüm hem Intel hem Apple Silicon Mac’leri destekliyor.

## Best practices
- **Senaryo:** Oyunlar → **Nasıl kullanılır:** Review before Trash ile kayıt dosyalarını kontrol edip Keep ile seçimden çıkarın.
- **Senaryo:** Projeler → **Nasıl kullanılır:** Çöpü boşaltmadan önce projeyi yeniden derleyin.

## Alternatifler
- **DaisyDisk** — alan dağılımını görselleştirmek için.
- **macOS Saklama Alanı** — ek yazılım olmadan genel bakış için.

## Karar özeti
- ✅ **Kullan:** Kendi klasöründeki büyük dosyaları inceleyerek temizlemek istiyorsan.
- ❌ **Kullanma:** Tüm kullanıcı hesaplarını tek taramada temizlemen gerekiyorsa.
