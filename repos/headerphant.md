# headerphant — C veri yapılarını hazır arayüzler ve bellek testleriyle öğrenme alıştırmaları

**Repo:** https://github.com/hoff-dot-world/headerphant · **Dil:** C · **Lisans:** MIT

## Ne işe yarar?
Başlık dosyaları işlevlerin nasıl çağrılacağını belirler. Gövdeyi siz yazarsınız ve testler hem sonucu hem bellek kullanımını denetler.

## Kullanım alanları
- Arena tipi bellek ayırıcı yazmak.
- Dairesel kuyruk geliştirmek.
- Dinamik dizi büyütmeyi öğrenmek.
- Yardımcı işlevleri potholez terminal oyununda sınamak.

## Avantajlar
- Zorluk tablosu başlangıç seçimini kolaylaştırıyor.
- Her modül ayrı sınanabiliyor.
- Bellek sızıntıları testi başarısız kılıyor.
- Karşılaştırma için ortak iş yükleri var.

## Dezavantajlar
- İşlev gövdelerini tamamlamak zaman alıyor.
- Testler Make, C derleyicisi ve Valgrind gerektiriyor.
- Dinamik bellek zorunluluğu bazı gömülü sistemlere uymuyor.
- Yeni işlem önceki hata durumunu değiştirebiliyor.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **265** · Fork: **73** · Açık issue/PR: **2** · Son commit: [2026-12-22](https://github.com/hoff-dot-world/headerphant/commit/da15d8b716b7f7da81851699154eceb7301ac58b) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/hoff-dot-world/headerphant)
- Değerlendirme (2026-12-28): aktif, son değişiklik testlerin belirli bir çözüme bağımlılığını azaltıyor.

## Best practices
- **Senaryo:** İlk modül → **Nasıl kullanılır:** arena.h ile başlayıp `./test.sh arena` ile sınayın.
- **Senaryo:** Hata ayıklama → **Nasıl kullanılır:** Her işlemden hemen sonra err alanını okuyun.
- **Senaryo:** Bellek sahipliği → **Nasıl kullanılır:** Çağıranın sağladığı nesnede free_self değerini false tutun.

## Alternatifler
- **Exercism C** — kısa ve bağımsız alıştırmalar için.
- **GLib** — uygulamada hazır koleksiyonlar kullanmak için.

## Karar özeti
- ✅ **Kullan:** C’de bellek sahipliğini kendi veri yapılarını yazarak öğrenmek istiyorsan.
- ❌ **Kullanma:** Doğrudan üretime ekleyebileceğin bir kütüphane gerekiyorsa.
