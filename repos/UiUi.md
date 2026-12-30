# UiUi — UIKit’in arayüz modelini dört platforma taşıyan C++20 çatısı

**Repo:** https://github.com/ktiays/UiUi · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
UiUi ile iOS, macOS, Android ve web için ortak bir C++ arayüzü yazabilirsiniz. Görünümleri ve denetleyicileri UIKit’e benzer biçimde düzenlersiniz. IPR katmanları GPU üzerinde çizer.

IPR bağımlılığını getiren betikte tam sürüm kimliğini ayırt eden bir kontrol var. Metin testlerinde stringLayout ve naturalAlignment gibi ayrı örnekler bulunuyor. Düzen sorunu bildirirken bağımlılık sürümünü sabitlemek yazı yerleşimindeki değişikliği daha kolay izole eder. İlgili dosyalar — [script/fetch_ipr.py](https://github.com/ktiays/UiUi/blob/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/script/fetch_ipr.py) ve [Tests/Text/TextTests.cpp](https://github.com/ktiays/UiUi/blob/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/Tests/Text/TextTests.cpp).

**Depo yapısı.** [İncelenen sürümde](https://github.com/ktiays/UiUi/tree/02fb4205e49ebdb05eb595f1b6b293a667ec7e55) GitHub tarafından listelenen 709 dosyanın 6 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `Source/` (360), `include/` (147) ve `KitGallery/` (77). `Source/` altında en sık görülen uzantıların dağılımı 229 `.cpp` ve 131 `.h`. Test adlandırmasına uyan 38 kaynak dosyası arasında [Tests/Text/TextTests.cpp](https://github.com/ktiays/UiUi/blob/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/Tests/Text/TextTests.cpp) ve [script/web/test_build.py](https://github.com/ktiays/UiUi/blob/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/script/web/test_build.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

UiUi, UIKit’in görünüm ve denetleyici ilişkisini C++ tarafına taşıyor. Özellikle iç içe kaydırma alanlarında dokunuşu hangi bileşenin devralacağı önem kazanır. Yatay kart listesini dikey bir sayfaya yerleştirin. Çapraz başlayan bir sürüklemede iki hareketin aynı anda çalışıp çalışmadığını gözleyin. Ardından aynı örneği Web ve Android üzerinde tekrarlayın. İşaretçinin düğme üzerinde bırakılmasıyla kaydırmanın sona ermesi çakıştığında istemeden seçim oluşmamalı.

Yazı alanına dokununca sanal klavye açıldığında görüntünün ne kadarının kaydırıldığını ölçün. Bir denetimin hiyerarşide doğru yerde olması, klavyenin arkasında kalmadığını garanti etmez.

## Kullanım alanları
- Ortak bir ayarlar ekranı geliştirmek.
- Kaydırma ve sürükleme davranışlarını sınamak.
- Bölünmüş görünümlü gezinme tasarlamak.
- Cam efektlerini farklı cihazlarda karşılaştırmak.

## Avantajlar
- KitGallery aynı arayüzü dört hedefte gösterir.
- Hareket tanıyıcıları arasında öncelik tanımlanabilir.
- Yay animasyonları ve esnek kaydırma hazır gelir.
- Dynamic Type ile yazı boyutu değişiklikleri işlenebilir.

## Dezavantajlar
- C++20 araç zinciri gerekir.
- İlk yapılandırma varsayılan olarak IPR’ı indirir.
- Her platformun derleme ortamı ayrıca kurulmalıdır.
- GitHub’da paketlenmiş sürüm yok.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **528** · Fork: **30** · Açık issue/PR: **1** · Son commit: [2026-12-23](https://github.com/ktiays/UiUi/commit/02fb4205e49ebdb05eb595f1b6b293a667ec7e55) · Son sürüm: yok · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/ktiays/UiUi)
- Değerlendirme (2026-12-27): aktif. Sürüm seçerken KitGallery üzerinde doğruladığınız commit’i sabitleyin.

**Geliştirme geçmişi.** [Ana dalda incelenen 5 kayıt](https://github.com/ktiays/UiUi/commits/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/) 2026-12-22 ile 2026-12-23 arasındaki 2 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-23 · 02fb420](https://github.com/ktiays/UiUi/commit/02fb4205e49ebdb05eb595f1b6b293a667ec7e55) — 3 dosyada 33 satır eklenmiş, 12 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `Source/Application/Internal/GlobalState.cpp` ve `Source/Application/Internal/GlobalState.h`.

- [2026-12-23 · 9775b37](https://github.com/ktiays/UiUi/commit/9775b37fefff0d103768cfb9b181ce1c17464622) — 66 dosyada 1423 satır eklenmiş, 2241 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `Tests/Animation/SpringReference.h` ve `Tests/Animation/SpringTests.cpp`.

- [2026-12-23 · 0d6e17d](https://github.com/ktiays/UiUi/commit/0d6e17d21353b301bd9fb8d13cea90792be851e0) — 22 dosyada 1306 satır eklenmiş, 84 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `Tests/Glass/GlassTintAmountTests.cpp` ve `Source/Views/VisualEffectView/VisualEffectView.cpp`.

## Best practices

**Arayüzü farklı koşullarda sınama**

UiUi galerisinde aynı bileşeni dokunmatik bir ana sistemle masaüstü tarayıcısında yan yana açın. Önce sistemin varsayılan yazı ve ekran ölçeğiyle küçük bir örnek kaydedin. Ardından yalnızca bir ayarı değiştirin. Yakınlaştırma, pencere genişliği ve giriş yöntemi aynı anda değişirse hatanın hangi koşulda ortaya çıktığını anlamak güçleşir. Bir ikinci ekrana geçerken işletim sisteminin kendiliğinden değiştirdiği ölçek değerlerini de not alın. Ekran görüntüsünü paylaşırken fiziksel piksel sayısıyla uygulamanın kullandığı mantıksal genişliği ayırın.

Bir liste satırını seçtiğinizde ayrıntı denetleyicisi açılıyorsa geri döndüğünüzde listenin kaydırma konumunu, seçimi ve klavye odağını kontrol edin. Aynı görünümün yeniden kullanılmasıyla baştan kurulması kullanıcı açısından farklı hissedilir. Özellikle web geçmişinden geri dönüşle telefonun geri hareketinin aynı sonucu üretip üretmediğine bakın. Bir platformun yerleşik gezinme davranışını diğerine zorla taşımak yerine kullanıcı için korunması gereken bilgileri listeleyin.

- **Senaryo:** İlk ekran → **Nasıl kullanılır:** KitGallery içindeki bir anahtarı iki hedefte çalıştırın.
- **Senaryo:** Dokunma → **Nasıl kullanılır:** Kaydırılabilir liste içindeki sürükleme hareketinin önceliğini sınayın.
- **Senaryo:** Web → **Nasıl kullanılır:** Aynı bulanıklık efektini WebGPU ve WebGL 2 ile ölçün.

**Uygulama örneği.** İki satıra taşan Türkçe bir düğme metnini dar bir görünümde deneyin. Aynı bileşende yazıyı büyütün, pencereyi yeniden boyutlandırın ve tıklanabilir alanı sınayın. İlk karede benzer görünmek ortak davranış için yeterli kanıt sağlamaz. Metin ölçüsü, olay teslimi ve yeniden çizim ayrı ayrı sınanmalıdır. Bir platformda kesilen son harf için önce fontu ve satır yüksekliğini karşılaştırın.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/ktiays/UiUi/blob/02fb4205e49ebdb05eb595f1b6b293a667ec7e55/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Mevcut ekip QML bileşenleri kullanıyorsa geçiş hesabına bu bileşenleri yeniden yazmayı da katın. Yalnız Apple hedefinde SwiftUI ile hazır platform davranışlarını kullanabilirsiniz. C++ kod tabanında aynı görünüm mantığını farklı ana sistemlere bağlamaya çalışıyorsanız UiUi örnek galerisi daha anlamlı bir karşılaştırma zemini sunar.

- **Qt Quick** — QML ile masaüstü arayüzleri geliştirmek için.
- **SwiftUI** — yalnızca Apple platformlarında Swift kullanmak için.

## Karar özeti
- ✅ **Kullan:** C++ ekibin UIKit tarzı etkileşimleri Android ve web ile paylaşmak istiyorsa.
- ❌ **Kullanma:** Sürümlenmiş bir SDK veya hazır Windows hedefi gerekiyorsa.
