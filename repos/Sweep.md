# Sweep — Mac’te disk kullanımını izleme ve dosyaları gözden geçirerek temizleme

**Repo:** https://github.com/Lunarion31/Sweep · **Dil:** Swift · **Lisans:** GPL-3.0

## Ne işe yarar?
Sweep, diskte yer kaplayan dosyaları bulup güvenli biçimde temizlemeye yardım eden ücretsiz bir uygulamadır. Önbellek, eski derleme klasörü, büyük veya kopya dosya ve oyun kurulumlarını tanır. Seçilenleri doğrudan silmez, Çöp Sepeti'ne taşır. İlk olarak Mac için hazırlanmış; ayrı Windows ve Linux sürümleri de var.

## Kullanım alanları
- Eski projelerde kalan `node_modules` ve derleme klasörlerini bulmak.
- Büyük veya kopya dosyaları incelemek.
- Oyunu kendi başlatıcısından kaldırmak.
- Boş disk alanını menü çubuğundan izlemek.

## Avantajlar
- **Geri dönüş yolu:** Recently Removed üzerinden çöpteki dosyayı geri alabilirsin.
- **Ölçülü seçim:** yalnız güvenli sayılanlar baştan işaretlenir; yedek ve yerel model gibi dosyalar sana bırakılır.
- **Koruma listesi:** önemli klasörleri taramadan ayırabilirsin.
- **Üç sistem:** Mac, Windows ve Linux paketleri bulunuyor; kod GPL-3.0.

## Dezavantajlar
- **Apple onayı yok:** Mac ilk açılışta uyarı verir. Windows sürümü de imzasız.
- **Çöp dolana kadar yer açılmaz;** çöp boşaltılınca kolay geri dönüş biter.
- **Gösterilen kazanç kesin değil:** APFS kopyaları ve anlık görüntüler gerçek boş alanı azaltabilir.
- **Tam Disk Erişimi olmadan bazı alanlar görünmez;** iznin geniş olduğunu unutma.
- **Yapay zekâya sorma özelliği dış sağlayıcı kullanabilir;** dosya adlarını göndermeden önce içeriği gözden geçir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **432** · Fork: **22** · Açık issue/PR: **6** · Son commit: [2026-12-25](https://github.com/Lunarion31/Sweep/commit/2298ad8aee76357edbcac40b00403c2e7f249962) · Son sürüm: [v1.3.2](https://github.com/Lunarion31/Sweep/releases/tag/v1.3.2) (2026-12-25) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/Lunarion31/Sweep)
- Değerlendirme (2026-12-30): **aktif** — 13 Aralık 2026'da açıldı, 1.3.2 yayımlandı. Son ana dal değişikliği 25 Aralık. Belgeler incelendi, disk taranmadı.

## Best practices
- **Senaryo:** İlk temizlik → **Nasıl kullanılır:** Yalnız "Safe" önbellekleri seç, bir gün normal çalış ve sonra çöpü boşalt.
- **Senaryo:** Proje klasörü → **Nasıl kullanılır:** Silmeden önce Git'te kaydedilmemiş iş olmadığını ve kurulum komutunun çalıştığını kontrol et.
- **Senaryo:** Oyun → **Nasıl kullanılır:** Klasörü silme; önce kayıtları yedekle, sonra oyunun başlatıcısından kaldır.

## Alternatifler
- **DaisyDisk** — Alanın dağılımını görsel ve olgun bir Mac uygulamasında görmek istiyorsan.
- **DiskShelf** — Mac'te diski sade biçimde incelemek yetiyorsa.
- **macOS Saklama Alanı** — Ek uygulama kurmadan temel temizlik yapacaksan.

## Karar özeti
- ✅ **Kullan:** Geliştirme ve oyun dosyalarını tek tek görüp çöpten geri alınabilir biçimde temizlemek istiyorsan.
- ❌ **Kullanma:** İmzalı kurumsal araç, bütün kullanıcıların tek seferde temizlenmesi veya sormadan silme gerekiyorsa.
