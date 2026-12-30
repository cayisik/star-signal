# headerphant — C veri yapılarını hazır arayüzler ve bellek testleriyle öğrenme alıştırmaları

**Repo:** https://github.com/hoff-dot-world/headerphant · **Dil:** C · **Lisans:** MIT

## Ne işe yarar?
headerphant, C öğrenirken kendi veri yapılarını yazdıran alıştırma setidir. Hazır başlık dosyaları işlevlerin ne yapacağını söyler; içini sen doldurursun. Dizi, kuyruk, bağlı liste, bellek ayırıcı ve CSV gibi modüller vardır. Testler sonucu ve bellek hatasını kontrol eder. Yeterince ilerlersen parçalarla terminalde çalışan mayın benzeri oyunu derleyebilirsin.

Her alıştırma bir başlık dosyasıyla başlar. İşlevin adı, ne alacağı ve hata olunca ne yapacağı yazılıdır; gövdesi boştur. Yazdıktan sonra `./test.sh arena` gibi bir komutla yalnız o bölümü sınarsın. Test geçse bile Valgrind unutulan belleği bulabilir; bu da "sonuç doğru" ile "program temiz" arasındaki farkı öğretir.

İlk dosya `arena.h`, yaklaşık 80 satırlık örnek çözümle en kolay adım sayılıyor. Son basamaklarda ağ bağlantısı ve metin işleme var. README bu ikisine açıkça "kâbus" diyor; dolayısıyla listeyi sırayla bitirmek zorunda değilsin, önce kendi seviyene uygun parçayı seçmelisin.

## Kullanım alanları
- C'de bellek sahipliğini öğrenmek.
- Dizi, kuyruk ve liste yazarak mülakata çalışmak.
- Valgrind ile bellek sızıntısı bulmak.
- Kendi küçük C yardımcı kitaplığını kurmak.
- Üniversitede veri yapıları dersinin yanında haftalık ödev yapmak.
- Python veya JavaScript'teki listenin altında ne olduğunu anlamak.
- Eski C bilgini küçük ve ölçülebilir parçalarla tazelemek.

## Avantajlar
- **Zorluk tablosu:** kolay `arena.h` dosyasından ileri konulara geçiliyor.
- **Bitmiş iş testle ölçülür:** yalnız derlenmesi yeterli sayılmıyor.
- **Parçalar birbirini besler:** önce yazdığın yapı sonrakinde kullanılabiliyor.
- **Oyun hedefi** ve MIT lisansı var.
- **Satır tahmini yol gösteriyor:** her bölüm için örnek çözümün yaklaşık uzunluğu var. 130 satırlık iş için 900 satır yazdığında yanlış yola girdiğini erken anlıyorsun.
- **Sahiplik kuralı net:** nesneyi sen verdiysen `*_pinit`, kitaplık ayırdıysa `*_init` kullanılıyor. C'de en çok karıştırılan konulardan biri alıştırmanın merkezinde.
- **Boş değer davranışı düşünülmüş:** silme işlevinin `NULL` ve sıfırlanmış nesnede güvenle çalışması isteniyor; yalnız sorunsuz durum öğretilmiyor.
- **Sonunda görünen bir ürün var:** parçalar tamamlanınca `potholez` oyunu derleniyor. Yalnız yeşil test yazısından daha güçlü bir hedef sağlayabilir.

## Dezavantajlar
- **Hazır kütüphane değildir:** boş işlevleri kullanmadan önce sen yazmalısın.
- **Yeni başlayana sert gelebilir:** işaretçi, Make ve Valgrind bilgisi gerekiyor.
- **Mac'te Valgrind kurulumu zor olabilir;** Linux veya kapsayıcı daha rahat.
- **Hata durumu üzerine yazılır:** her işlemden hemen sonra kontrol etmezsen kaybolur.
- **Gömülü sistem dersi değildir:** testler dinamik bellek kullanmanı istiyor; yazdığın ilk kodu üretime koyma.
- **Açıklama kısa kalabilir:** test neyin yanlış olduğunu gösterse de işaretçi mantığını baştan öğretmez. Yanında kitap veya eğitmen gerekebilir.
- **Çözüm bulunmuyor:** takıldığında örnek uygulamanın yalnız satır sayısını görürsün. Kendi başına çalışan kişi günlerce aynı hatada kalabilir.
- **Tek tasarım biçimi öğretiyor:** hata bilgisini nesnenin içinde saklamak her C projesinin kuralı değildir. Başka kitaplıklarda dönüş kodu görmen normaldir.
- **Ağ testi ortamdan etkilenir:** port kullanımı veya güvenlik duvarı, doğru yazılmış `socket.h` bölümünü başarısız gösterebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **278** · Fork: **76** · Açık issue/PR: **2** · Son commit: [2026-12-22](https://github.com/hoff-dot-world/headerphant/commit/da15d8b716b7f7da81851699154eceb7301ac58b) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/hoff-dot-world/headerphant)
- Değerlendirme (2026-12-30): **eğitim projesi** — 15 Aralık 2026'da açıldı, son değişiklik 22 Aralık. İş parçacığı ve Stack önerileri bekliyor. Belgeler incelendi, alıştırmalar çözülmedi.

## Best practices
- **Senaryo:** Başlangıç → **Nasıl kullanılır:** `arena.h` işlevlerini yaz, `./test.sh arena` geçmeden sonraki modüle geçme.
- **Senaryo:** Bellek hatası → **Nasıl kullanılır:** Valgrind'in ilk gerçek hatasını düzelt; ardından gelenler aynı nedenden olabilir.
- **Senaryo:** Sahiplik → **Nasıl kullanılır:** Nesneyi kimin oluşturduğunu yaz, yalnız o durumda `free_self` değerini doğru seç.
- **Senaryo:** Haftalık plan → **Nasıl kullanılır:** İlk hafta arena ve pool, ikinci hafta fifo ve bağlı liste yap. Her gün en fazla bir işlev yazıp testi çalıştır; bütün dosyayı bir gecede doldurma.
- **Senaryo:** Kâğıt üstü → **Nasıl kullanılır:** Yazmadan önce belleği kutularla çiz. Ekleme ve silmeden sonra işaretçinin hangi kutuyu gösterdiğini takip et.
- **Senaryo:** Kendi testin → **Nasıl kullanılır:** Hazır teste ek olarak boş, tek öğeli ve kapasitesi dolmuş durumu dene. Testi geçen kodun hangi sınırda bozulduğunu bul.
- **Senaryo:** Yapay zekâ kullanımı → **Nasıl kullanılır:** Çözümü yazdırma; yalnız Valgrind çıktısını açıklat. Kodun tamamını alırsan alıştırmanın öğretmek istediği kısmı atlamış olursun.
- **Senaryo:** Mac kullanımı → **Nasıl kullanılır:** Linux kapsayıcısında klasörü bağlayıp aynı test betiğini çalıştır. Derleyici uyarılarını açık tut ve AddressSanitizer sonucunu da karşılaştır.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Bitirdiğin modülü bir ay sonra yeniden aç. Adlandırma, taşma ve yarım kalan kurulum hatalarını bu kez sen bulup düzelt.

## Alternatifler
- **Exercism C** — Daha kısa alıştırma ve mentor istiyorsan.
- **GLib** — Öğrenmek değil, hazır veri yapısı kullanmak istiyorsan.
- **CS50** — C'ye ders videolarıyla sıfırdan başlayacaksan.
- **Build Your Own X** — Veritabanı, Git veya kabuk gibi daha büyük şeyleri sıfırdan yazmak istiyorsan.
- **Beej's Guide** — Özellikle C ağ programlamasını anlatımlı öğrenmek istiyorsan.

## Karar özeti
- ✅ **Kullan:** C'nin bellek ve veri yapılarını hata yaparak, testlerle öğrenmek istiyorsan.
- ❌ **Kullanma:** Hemen üretime ekleyeceğin güvenli kütüphane veya çok temel programlama dersi arıyorsan.
