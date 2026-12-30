# ZeroKit — macOS ve iOS arayüzlerini doğrudan Metal ile çizen Swift kütüphanesi

**Repo:** https://github.com/OskarGroth/ZeroKit · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
ZeroKit, macOS ve iOS arayüzünü SwiftUI yerine doğrudan ekran kartıyla çizen Swift ve Metal kodudur. Tek pencere görünümünün içinde düğme, liste, cam efekti ve özel tuval oluşturur. Bileşenleri kopyalayıp kendi projene göre değiştirirsin. Yazı girişi, VoiceOver, menü ve dosya seçici gibi sistem özelliklerine de bağlanır.

ZeroKit iki katmandan oluşur. Küçük çekirdek, pencereyi Metal'e bağlar ve ne zaman çizileceğini yönetir. Düğme, cam yüzey, liste ve tam ekran örnekleri ise kopyalayıp sahiplenmen için verilen kaynak koddur. Bu, paketi güncelleyince görünümün habersiz değişmesini önler; aynı zamanda yeni hata düzeltmesini kendin alman gerektiği anlamına gelir.

Bir uygulamanın tamamını buna taşımak zorunda değilsin. Var olan SwiftUI veya AppKit ekranına tek ZeroKit yüzeyi koyabilirsin. Yazı girişi, dosya penceresi ve paylaşma gibi sistem işleri yine macOS veya iOS tarafından yürütülür.

## Kullanım alanları
- Çok hızlı kayan günlük veya veri ekranı yapmak.
- Fotoğraf ve video düzenleyicisine özel tuval çizmek.
- SwiftUI'da zor olan arayüz hareketini denemek.
- Metal ile uygulama arayüzü öğrenmek.
- Yüz binlerce satırlı kaydı kaydırırken takılma nedenini denemek.
- macOS 14'te sistemin sunmadığı bir cam görünümünü kurmak.
- Ajanın düğme tıklama alanlarını ekran görüntüsüne bakmadan sınamasını sağlamak.

## Avantajlar
- **Çizim denetimi sende:** renk, hareket ve yerleşim kapalı bir bileşende kalmıyor.
- **Boşta durabilir:** ekran değişmiyorsa sürekli kare çizmemeyi hedefliyor.
- **Denetim araçları var:** ajan arayüzü ekransız inceleyebilir, erişilebilirlik testi yapılabilir.
- **Bağımlılıksız çekirdek** ve MIT lisansı.
- **Denemek için Xcode gerekmiyor:** Apple onaylı showcase uygulaması indirilebiliyor. Kütüphaneyi projene eklemeden hareket, metin ve erişilebilirliği görebilirsin.
- **Canlı inceleme düşünülmüş:** `⌥⌘I` ile açılan araçlar hangi alanın tıklamayı aldığını ve neyin çizildiğini gösterebiliyor.
- **Görüntü farkı test edilebiliyor:** Retina görüntü karşılaştırması ve erişilebilirlik denetimi, görünmez katmanın düğmeyi engellemesini yakalamaya yardım ediyor.
- **Karışık kullanım mümkün:** ayar formu standart kalırken yalnız zaman çizelgesi veya büyük tuval Metal ile yapılabilir.

## Dezavantajlar
- **Bakım sana geçer:** kopyaladığın düğme ve liste düzeltmelerini kendin birleştirirsin.
- **SwiftUI'dan daha fazla iş:** dil, yazı boyu, klavye ve VoiceOver'ı ayrıca sınamalısın.
- **Metal hatası zordur:** yalnız Swift bilmek özel görünüm sorunlarına yetmeyebilir.
- **macOS 14 / iOS 17 alt sınırı** var; başka platformda çalışmaz.
- **Hız iddiası örneklere ait:** gerçek listenin hızını hedef cihazda ölçmelisin.
- **Ajanın kod yazması bakım maliyetini sıfırlamaz:** proje bu fikri savunuyor, ancak hatalı metin yerleşimini ve ekran okuyucu davranışını yine senin kabul etmen gerekir.
- **Sistem görünümünden uzaklaşabilir:** yeni macOS yazı, düğme veya kontrast kuralı değiştiğinde özel arayüz otomatik uyum sağlamaz.
- **Hata alanı geniştir:** kaydırma, sağdan sola yazı, seçim, kopyalama ve pencere boyutu gibi küçük davranışlar tek tek kontrol ister.
- **Açık sorun görünmemesi yeni projeye özgü olabilir:** 2.0.0 numarası uzun yıllık kullanım anlamına gelmez; repo aralık ortasında açılmış.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **382** · Fork: **11** · Açık issue/PR: **0** · Son commit: [2026-12-30](https://github.com/OskarGroth/ZeroKit/commit/d655663ab513943758fde83080a44662dbd38025) · Son sürüm: [v2.0.0](https://github.com/OskarGroth/ZeroKit/releases/tag/v2.0.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/OskarGroth/ZeroKit)
- Değerlendirme (2026-12-30): **aktif, çok genç** — 18 Aralık 2026'da açıldı ve 2.0.0'a geldi. Belgeler incelendi, örnek uygulama çalıştırılmadı.

## Best practices
- **Senaryo:** Uygunluk → **Nasıl kullanılır:** Önce showcase uygulamasını VoiceOver, büyük yazı ve klavye ile dene.
- **Senaryo:** Kademeli kullanım → **Nasıl kullanılır:** SwiftUI uygulamasında yalnız ağır bir listeyi ZeroKit ile değiştir, bütün ekranı değil.
- **Senaryo:** Pil → **Nasıl kullanılır:** Sabit ekranı beş dakika açık tut ve ekran kartı kullanımının gerçekten düştüğünü ölç.
- **Senaryo:** İhtiyaç kanıtı → **Nasıl kullanılır:** Önce var olan SwiftUI listesini Instruments ile ölç. Darboğaz ağ, resim çözme veya veri sıralamaysa çizim katmanını değiştirmek onu düzeltmez.
- **Senaryo:** Küçük pilot → **Nasıl kullanılır:** Bir ekranda aynı 10 bin satırı iki yöntemle hazırla. Kaydırma, ilk açılış, bellek ve kod büyüklüğünü birlikte yaz.
- **Senaryo:** Yazı girişi → **Nasıl kullanılır:** Türkçe klavye, Japonca giriş yöntemi, emoji, geri alma ve metin seçimini ayrı sına. Yalnız İngilizce harf yazmak düzenleyiciyi doğrulamaz.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** VoiceOver ile bütün işlemi bitir, büyük yazı ve azaltılmış saydamlığı aç. Denetçinin öğeyi bulması kullanıcının anlamlı sırayla gezebildiğini göstermez.
- **Senaryo:** Kopya yönetimi → **Nasıl kullanılır:** Alınan bileşenin commit'ini dosya başına not et. Yerel değişikliği ayrı tut ki sonraki düzeltmeyi karşılaştırabilesin.
- **Senaryo:** Geri dönüş → **Nasıl kullanılır:** Aynı ekranın standart sürümünü bir ay koru. Yeni işletim sistemi güncellemesinde Metal yüzeyi bozulursa kullanıcıyı tamamen bekletme.

## Alternatifler
- **SwiftUI** — Standart form ve ayar ekranı hızlı yapılacaksa.
- **AppKit / UIKit** — Olgun sistem bileşenlerinde ayrıntılı denetim yetiyorsa.
- **MTKView** — Uygulamanın yalnız bir bölümü özel çizim olacaksa.
- **Nuke** — Asıl takılma büyük resim yükleme ve önbelleğe almadan geliyorsa.
- **Texture** — UIKit'te arka planda yerleşim yapan ağır listeler gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Özel ve yoğun bir Apple arayüzü yapıyor, Metal kodunu uzun süre sürdürebilecek durumdaysan.
- ❌ **Kullanma:** Normal ekranları hızlı üretmek, eski sistemleri desteklemek veya erişilebilirliği tamamen sisteme bırakmak istiyorsan.
