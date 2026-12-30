# fibmalloc — İş parçacığı başına bellek bütçesi sunan C++23 ayırıcısı

**Repo:** https://github.com/rfgplk/fibmalloc · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
fibmalloc, C ve C++ programlarının bellek isteme ve geri verme işini üstlenen bir bellek ayırıcıdır. Normalde sistemin `malloc` işlevi bunu yapar. fibmalloc onun yerine geçerek çok iş parçacıklı programlarda beklemeyi azaltmayı amaçlar. C++23 ile yazılmıştır ve yalnız başlık dosyalarından oluşur.

Küçük istekler, aynı boydaki kutulardan oluşan sıralara yerleştirilir. Boş kutular bir harita üzerinde işaretlenir, son kullanılan boy için kısa bir yol vardır. Sayfa büyüklüğündeki istekler ise Fibonacci sayılarına göre bölünen bir ağaçtan verilir; adı da buradan gelir. Çok büyük bloklar ayrı alınır ve yeniden kullanılmak üzere saklanabilir.

Her iş parçacığının kendi alanı ve bütçesi vardır. Bir parçacığın aldığı belleği başkası geri verirse, önce küçük bir gelen kutusuna konur. Yoğun trafikte bu kutunun dolması, açık kayıttaki yavaşlığın kaynağıdır. Bu yüzden ortalama hıza değil, senin iş parçacığı düzenine bakmak gerekir.

## Kullanım alanları
- Sunucu programında bellek ayırma süresini ölçmek.
- Oyun veya simülasyonda farklı ayırıcıları kıyaslamak.
- C++23 projesine başlık dosyası olarak katmak.
- Bellek ayırıcı tasarımını kaynak üzerinden öğrenmek.
- Oyun motorunda kare süresindeki ani sıçramanın bellek kaynaklı olup olmadığını aramak.
- Bellek hatası arayan "Doctor" kipini bozuk bir programda denemek.
- Farklı boydaki isteklerde ortanca ile en yavaş süreyi ayrı görmek.

## Avantajlar
- **Kolay ekleme:** yalnız başlık dosyalarıyla projeye girebiliyor.
- **Üç sistem hedefi:** Linux, FreeBSD ve NetBSD destekleniyor.
- **Açık lisans:** MIT ile ticari projede de kullanılabilir.
- **Ayrıntılı geri bildirim var:** dışarıdan yapılan testler sorunun hangi satırdan geldiğini gösteriyor.
- **Yavaş uç da ölçülmüş:** yalnız ortanca değil, binde birlik en yavaş dilim de veriliyor. Oyun ve sunucuda hissedilen takılma çoğu zaman bu uçta gizlidir.
- **Hata bulma araçları içeride:** sızıntı raporu, geçersiz geri verme uyarısı, koruma sayfası ve kenar işareti seçenekleri var.
- **Güvenlik ayarları isteğe bağlı:** geri verilen belleği temizleme veya bozma gibi önlemleri açabiliyorsun; hız ile koruma arasında karar sana kalıyor.
- **Eski arayüz korunuyor:** aynı geliştiricinin abcmalloc kitaplığını kullanan kod, işlev adlarını baştan yazmadan geçiş deneyebiliyor.

## Dezavantajlar
- **Windows desteği yok;** kullanmadan önce hedef sistemi kontrol et.
- **İş parçacıkları arasında yavaşlayabilir:** başka iş parçacığından gelen çok sayıda geri verme, sahibinin kilidinde bekliyor ([#11](https://github.com/rfgplk/fibmalloc/issues/11)).
- **ARM sunucuda ek maliyet:** varsayılan bellek tutma ayarı AArch64 üzerinde pahalı bulunmuş (#12).
- **Büyük bloklarda tekrar eden sistem çağrıları** açık kayıt (#7); hizalı isteklerde dolgu sorunu da bildirilmiş (#8).
- **Hız tablosu eski işlemciye ait:** ölçümler i7-5960X üzerinde yapılmış, senin makinende sonuç değişebilir.
- **Belge çok uzun:** 79 bin karakterlik README'de ayar, ölçüm ve iç yapı birlikte duruyor. Başlangıçta hangi üç seçeneğin gerektiğini ayıklamak zaman alır.
- **Bütçe yanlış seçilebilir:** iş parçacığı başına alan ayırmak öngörülebilirlik sağlar, ama az kullanılan parçacıklarda belleği boşuna tutabilir.
- **Tek geliştirici ve özel çekirdek:** kod, geliştiricinin micron kitaplığı üzerine kurulu. Sorun çıktığında bakacak kişi sayısı sınırlıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **207** · Fork: **4** · Açık issue/PR: **4** · Son commit: [2026-12-27](https://github.com/rfgplk/fibmalloc/commit/81c68b09d8cf5b0ef3140cc74fd08b2eb0a80aa1) · Son sürüm: [v1.1.1](https://github.com/rfgplk/fibmalloc/releases/tag/v1.1.1) (2026-12-26) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/rfgplk/fibmalloc)
- Değerlendirme (2026-12-30): **etkin** — 15 Aralık 2026'da açıldı, son değişiklik 27 Aralık'ta. Belgeler ve kayıtlar incelendi, derleme veya hız testi yapılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Aynı programı sistem ayırıcısı ve fibmalloc ile beşer kez çalıştırıp ortanca süreyi kıyasla.
- **Senaryo:** Çok iş parçacığı → **Nasıl kullanılır:** Belleği bir iş parçacığında ayırıp diğerinde bırakan ayrı bir test yaz.
- **Senaryo:** Canlı sistem → **Nasıl kullanılır:** Hızın yanında en yüksek bellek kullanımını ve uzun süreli çalışmayı da ölç.
- **Senaryo:** Profil → **Nasıl kullanılır:** Önce `perf` ile programın zamanının ne kadarını bellek ayırmada geçirdiğini bul. Yüzde ikiyse ayırıcı değiştirmek kullanıcının fark edeceği sonucu vermez.
- **Senaryo:** Ayar düzeni → **Nasıl kullanılır:** İlk ölçümde varsayılanları koru. Sonra yalnız iş parçacığı bütçesini değiştirip bellek ile en yavaş süreyi birlikte yaz.
- **Senaryo:** Hata avı → **Nasıl kullanılır:** Doctor kipini yalnız geliştirme derlemesinde aç. Kaydettiği olayların hız sonucunu değiştireceğini unutma.
- **Senaryo:** ARM → **Nasıl kullanılır:** #12'deki tutma ayarını kendi makinende iki değerle sına. x86 bilgisayardaki en iyi sayıyı sunucuya aynen taşıma.
- **Senaryo:** Geri dönüş → **Nasıl kullanılır:** Ayırıcıyı derleme seçeneğine bağla. Canlıda bellek artarsa kod değiştirmeden eskisine dönen ikinci dosyayı hazır tut.

## Alternatifler
- **mimalloc** — Windows dahil daha geniş sistem desteği ve olgun kullanım arıyorsan.
- **jemalloc** — Uzun çalışan sunucularda ayrıntılı bellek profili gerekiyorsa.
- **Sistem malloc'u** — Bellek ayırma ölçümde darboğaz çıkmadıysa.
- **snmalloc** — Belleğin bir iş parçacığında alınıp başkasında bırakıldığı düzen ağırlıktaysa.
- **tcmalloc** — Büyük sunucu uygulamalarında ayrıntılı profil ve yaygın kullanım arıyorsan.

## Karar özeti
- ✅ **Kullan:** Linux veya BSD üzerinde C++23 kullanıyor ve kendi iş yükünle karşılaştırma yapabiliyorsan.
- ❌ **Kullanma:** Windows gerekiyorsa veya olgunlaşmamış bir ayırıcıyı ölçmeden canlı sisteme koyacaksan.
