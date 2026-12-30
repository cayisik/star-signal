# headerphant — C veri yapılarını hazır arayüzler ve bellek testleriyle öğrenme alıştırmaları

**Repo:** https://github.com/hoff-dot-world/headerphant · **Dil:** C · **Lisans:** MIT

## Ne işe yarar?
headerphant, C öğrenirken kendi veri yapılarını yazdıran alıştırma setidir. Hazır başlık dosyaları işlevlerin ne yapacağını söyler; içini sen doldurursun. Dizi, kuyruk, bağlı liste, bellek ayırıcı ve CSV gibi modüller vardır. Testler sonucu ve bellek hatasını kontrol eder. Yeterince ilerlersen parçalarla terminalde çalışan mayın benzeri oyunu derleyebilirsin.

## Kullanım alanları
- C'de bellek sahipliğini öğrenmek.
- Dizi, kuyruk ve liste yazarak mülakata çalışmak.
- Valgrind ile bellek sızıntısı bulmak.
- Kendi küçük C yardımcı kitaplığını kurmak.

## Avantajlar
- **Zorluk tablosu:** kolay `arena.h` dosyasından ileri konulara geçiliyor.
- **Bitmiş iş testle ölçülür:** yalnız derlenmesi yeterli sayılmıyor.
- **Parçalar birbirini besler:** önce yazdığın yapı sonrakinde kullanılabiliyor.
- **Oyun hedefi** ve MIT lisansı var.

## Dezavantajlar
- **Hazır kütüphane değildir:** boş işlevleri kullanmadan önce sen yazmalısın.
- **Yeni başlayana sert gelebilir:** işaretçi, Make ve Valgrind bilgisi gerekiyor.
- **Mac'te Valgrind kurulumu zor olabilir;** Linux veya kapsayıcı daha rahat.
- **Hata durumu üzerine yazılır:** her işlemden hemen sonra kontrol etmezsen kaybolur.
- **Gömülü sistem dersi değildir:** testler dinamik bellek kullanmanı istiyor; yazdığın ilk kodu üretime koyma.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **278** · Fork: **76** · Açık issue/PR: **2** · Son commit: [2026-12-22](https://github.com/hoff-dot-world/headerphant/commit/da15d8b716b7f7da81851699154eceb7301ac58b) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/hoff-dot-world/headerphant)
- Değerlendirme (2026-12-30): **eğitim projesi** — 15 Aralık 2026'da açıldı, son değişiklik 22 Aralık. İş parçacığı ve Stack önerileri bekliyor. Belgeler incelendi, alıştırmalar çözülmedi.

## Best practices
- **Senaryo:** Başlangıç → **Nasıl kullanılır:** `arena.h` işlevlerini yaz, `./test.sh arena` geçmeden sonraki modüle geçme.
- **Senaryo:** Bellek hatası → **Nasıl kullanılır:** Valgrind'in ilk gerçek hatasını düzelt; ardından gelenler aynı nedenden olabilir.
- **Senaryo:** Sahiplik → **Nasıl kullanılır:** Nesneyi kimin oluşturduğunu yaz, yalnız o durumda `free_self` değerini doğru seç.

## Alternatifler
- **Exercism C** — Daha kısa alıştırma ve mentor istiyorsan.
- **GLib** — Öğrenmek değil, hazır veri yapısı kullanmak istiyorsan.
- **CS50** — C'ye ders videolarıyla sıfırdan başlayacaksan.

## Karar özeti
- ✅ **Kullan:** C'nin bellek ve veri yapılarını hata yaparak, testlerle öğrenmek istiyorsan.
- ❌ **Kullanma:** Hemen üretime ekleyeceğin güvenli kütüphane veya çok temel programlama dersi arıyorsan.
