# RustyRAR — Windows ve Linux için önizlemeli arşiv yöneticisi

**Repo:** https://github.com/Sujalx77/Rustyrar · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
RustyRAR sıkıştırılmış dosyaların içeriğini açmadan incelemenizi sağlar. Masaüstü uygulaması ve komut satırı aracı aynı Rust motorunu kullanır.

## Kullanım alanları
- RAR paketinden tek dosya çıkarmak.
- Proje klasörünü ZIP olarak paylaşmak.
- Yedeklerin bütünlüğünü sınamak.
- Betikle arşiv içeriğini listelemek.

## Avantajlar
- Metin, görsel ve onaltılık veri önizlemeleri sunar.
- Uzun işlemleri duraklatıp sürdürebilirsiniz.
- ZIP ve 7z oluştururken AES-256 destekler.
- Windows Gezgini'nden küçük bir işlem penceresi açılır.

## Dezavantajlar
- RAR okuyabilir ama oluşturamaz.
- Linux kurulum rehberi kaynak koddan derleme gerektirir.
- Dahili tarayıcı arşiv dışındaki dosyaları gizler.
- Başlangıçta güncelleme için GitHub'a bağlanır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.132** · Fork: **86** · Açık issue/PR: **2** · Son commit: [2026-12-28](https://github.com/Sujalx77/Rustyrar/commit/c8a17870a63920d289c6c95149c6dcae29efd5fb) · Son sürüm: [v0.3.16](https://github.com/Sujalx77/Rustyrar/releases/tag/v0.3.16) (2026-12-27) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/Sujalx77/Rustyrar)
- Değerlendirme (2026-12-27): aktif. Aynı gün yeni sürüm ve kod değişikliği var.

## Best practices
- **Senaryo:** Paket kontrolü → **Nasıl kullanılır:** Çıkarmadan önce `rustyrar.exe list bundle.zip` çalıştırın.
- **Senaryo:** Büyük arşiv → **Nasıl kullanılır:** Önizlemeyle doğru dosyayı bulup Gezgin'e sürükleyin.
- **Senaryo:** Yedek → **Nasıl kullanılır:** Aslını silmeden önce bütünlük testi yapıp örnek bir dosyayı geri yükleyin.

## Alternatifler
- **WinRAR** — RAR üretmeniz gerekiyorsa.
- **7-Zip** — yerleşik bir Windows arşiv aracı arıyorsanız.

## Karar özeti
- ✅ **Kullan:** Arşivleri hem görsel olarak incelemek hem betiklerle işlemek istiyorsan.
- ❌ **Kullanma:** RAR oluşturman veya Linux'ta hazır kurulum paketi kullanman gerekiyorsa.
