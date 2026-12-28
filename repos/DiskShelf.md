# DiskShelf — Windows’ta disk kullanımını karşılaştıran ve dosya düzenlemeyi kolaylaştıran araç

**Repo:** https://github.com/shark2385/DiskShelf · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
DiskShelf klasörleri kapladıkları alana göre bir ağaç haritasında gösterir. İki taramayı karşılaştırarak hangi klasörün büyüdüğünü bulabilir, ardından büyük dosyaları ve doğrulanmış kopyaları inceleyebilirsiniz.

## Kullanım alanları
- Haftalık disk artışının kaynağını bulmak.
- İndirilen dosyaları kurallarla klasörlere ayırmak.

## Avantajlar
- Toplu taşıma ve yeniden adlandırma önizlenebilir.
- Verified Copy hedefteki kopyayı doğrularken kaynağı korur.

## Dezavantajlar
- Windows x64 yükleyicisi imzasız. MSI için WebView2 önceden kurulu olmalı.
- Zamanlanmış taramalar uygulama açıkken çalışır. Karantinadaki her öğe geri yüklenemeyebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **110** · Fork: **8** · Açık issue/PR: **5** · Son commit: [2026-12-19](https://github.com/shark2385/DiskShelf/commit/97748ca82b7b22dbfa6dc4868ef3eba5a2121d38) · Son sürüm: yok · Son push: 2026-12-19 · Arşiv: hayır · [GitHub](https://github.com/shark2385/DiskShelf)
- Değerlendirme (2026-12-28): v1.0.3 paketi mevcut. Önemli dosyalar için ayrı yedek tutun.

## Best practices
- **Senaryo:** İlk tarama → **Nasıl kullanılır:** Ctrl+O ile İndirilenler klasörünü seçin.
- **Senaryo:** Çakışma → **Nasıl kullanılır:** Önizlemede aynı adlı dosyaları atlayın veya numaralandırın.
- **Senaryo:** Kaldırma → **Nasıl kullanılır:** Uygulamayı kaldırmadan önce karantinadan gereken dosyaları geri alın.

## Alternatifler
- **WinDirStat** — disk kullanımını görselleştirmek için.
- **dupeGuru** — yinelenen dosyaları araştırmak için.

## Karar özeti
- ✅ **Kullan:** Windows’ta alan tüketimini izleyip dosya taşıma kararlarını tek tek gözden geçirmek istiyorsan.
- ❌ **Kullanma:** İmzalı kurulum paketi veya uygulama kapalıyken tarama gerekiyorsa.
