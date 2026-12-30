# stardive — iPhone uygulamalarını sesle yöneten deneysel ajan

**Repo:** https://github.com/DanielOu1208/stardive · **Dil:** Swift · **Lisans:** Apache-2.0

## Ne işe yarar?
Stardive, iPhone'da sesli komutla uygulama açan, dokunan, yazan ve kaydıran deneysel bir ajandır. Dynamic Island'da duyduğu komutu ve yaptığı işi gösterir. Telefonda iki parça çalışır: ses uygulaması ve ekrana dokunmayı sağlayan yardımcı uygulama. Kararı veren model buluttadır; konuşma dökümünü, ekran görüntüsünü ve ekrandaki metni alır.

Telefonda iki ayrı uygulama birlikte çalışır. Stardive sesini alır ve modele iletir; iCTRL adındaki yardımcı ekrandaki yazıyı okuyup dokunur. Yardımcı durduğunda ses uygulaması doğru cevap üretse bile telefon hareket etmez. Bu yüzden sorun çözerken iki bağlantıyı ayrı kontrol etmek gerekir.

Komut tamamlanmadan güvenli ilk hareket başlayabilir. Uygulamayı açmak gibi bir iş konuşma sürerken yapılır, yazı ve riskli işlem ise bütün cümleyi bekler. Hız hissi artar; fakat komutun ilk iki sözcüğünün yanlış anlaşılabileceğini hesaba katmalısın.

## Kullanım alanları
- Yedek iPhone'da eller serbest gezinmeyi denemek.
- Uygulamalar arasında taslak hazırlatmak.
- Farklı modellerin düğme bulma başarısını karşılaştırmak.
- Mobil ajan araştırması veya demosu hazırlamak.
- Uzun sayfada sesle kaydırmak.
- Ses kesildiğinde hangi işlemin yapıldığını Dynamic Island'da izlemek.
- Düğmeyi eliyle basamayan kullanıcı için araştırma yapmak.
- Yazılmış ama gönderilmemiş taslakları farklı modellerle kıyaslamak.

## Avantajlar
- **Gerçek telefonda çalışır;** Mac yalnız kurulumda gerekiyor.
- **Hızlı başlar:** geliştirici iPhone 15 Pro Max'te ilk eylemi 0,3-0,5 saniyede ölçmüş.
- **Durdurmak kolay:** "stop", ana ekran ve kaydırma komutları model beklemeden çalışır.
- **Riskli işe geri sayım koyar:** gönderme, ödeme veya silme algılanırsa üç saniye tanır.
- **Anahtarlar iPhone Keychain'de** ve kod Apache 2.0 lisanslı.
- **Kısa komutlar yerelde:** "stop", ana ekran ve aşağı kaydırma için büyük modele gitmek gerekmiyor. Bu, ağ yavaşken durdurma yolunun bütünüyle kaybolmamasını sağlıyor.
- **Uygulama sınırı açık:** Android sürümü henüz yok ve Windows/Linux kurulumunun doğrulanmadığı saklanmıyor. Hedef cihazını baştan belirleyebiliyorsun.
- **Eylemleri görmek mümkün:** Dynamic Island, duyulan cümle ile yapılan işi aynı yerde gösteriyor. Yanlış uygulamayı erkenden fark etmek kolaylaşıyor.
- **İki dosyanın özeti yayımlanıyor:** hazır IPA kullanacaksan ses uygulaması ile yardımcıyı doğrulayıp imzalayabiliyorsun.

## Dezavantajlar
- **Ekran sağlayıcıya gider:** özel mesaj, bildirim veya hesap ekranı modele ulaşabilir.
- **Üç saniye tam onay değildir:** araç riski tanımazsa geri sayım çıkmaz.
- **Kurulum zor:** iOS 27, Xcode 27'li Mac, Developer Mode ve Apple hesabıyla imzalama gerekiyor. Windows yolu doğrulanmamış.
- **Yeniden başlatınca yardımcı durur;** bilgisayardan tekrar başlatmak gerekebilir.
- **Yardımcı uygulama açılmayabilir:** iCTRL'nin kapandığı bildirilen kayıt açık ([#8](https://github.com/DanielOu1208/stardive/issues/8)).
- **Beta ve durgun:** son değişiklik 18 Aralık; model ve ses hizmeti ücretli olabilir.
- **Imzalama süresi sınırlı olabilir:** kişisel Apple hesabıyla kurulan uygulama yeniden imza ister. Her gün kullanılan ürün gibi kabul etme.
- **Ses modeli yetenekleri farklıdır:** sağlayıcı değiştirince düğme seçimi, bekleme süresi ve maliyet de değişir. Tek kısa Calculator videosu genel başarıyı kanıtlamaz.
- **Durdurma hatalı işlemi geri almaz:** gönderilen mesaj veya değişen form için ayrıca uygulamanın geri alma özelliğine güvenmen gerekir.
- **Modelin adını bilmek yetmez:** sesi yazıya çeviren servis ile düğmeyi seçen model ayrı olabilir. Gecikme veya yanlış tıklamada ikisini tek hata sanırsan ayarı düzeltmek zorlaşır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **977** · Fork: **157** · Açık issue/PR: **5** · Son commit: [2026-12-18](https://github.com/DanielOu1208/stardive/commit/9b6167355567ea8e61b223c3ab4e98c788dea256) · Son sürüm: [v0.1.0-beta.2](https://github.com/DanielOu1208/stardive/releases/tag/v0.1.0-beta.2) (2026-12-18) · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/DanielOu1208/stardive)
- Değerlendirme (2026-12-30): **durgun beta** — 16 Aralık 2026'da açıldı, iki günde beta 2'ye geldi. Günlük kullanım yerine denemeye uygun. Belgeler incelendi, iPhone'a kurulmadı.

## Best practices
- **Senaryo:** Güvenli deneme → **Nasıl kullanılır:** Ayrı telefon ve boş hesap kullan, bildirim önizlemesini kapat.
- **Senaryo:** İlk komut → **Nasıl kullanılır:** Hesap makinesinde 5 çarpı 5 yaptır, sonra "stop" komutunun çalıştığını gör.
- **Senaryo:** Mesaj → **Nasıl kullanılır:** Yalnız taslak yazdır; gönderme düğmesine kendin dokun.
- **Senaryo:** Sorun ayıklama → **Nasıl kullanılır:** Önce yardımcı uygulamanın açık ve eşleşmiş olduğunu kontrol et; ses modelini sonra değiştir.
- **Senaryo:** Kurulum günü → **Nasıl kullanılır:** Mac'te Xcode ve telefonu aynı kabloyla hazırla, bilinmeyen siteden IPA indirme. İki uygulamanın sürümünü ve imzalama tarihini kaydet.
- **Senaryo:** Bağlantı testi → **Nasıl kullanılır:** Önce `whoami` isteğinin yanıt verdiğini gör, sonra yalnız ana ekrana dönme komutunu dene. Ses modelini yardımcı çalışmıyorken değiştirme.
- **Senaryo:** Güvenli taslak → **Nasıl kullanılır:** Test hesabında tek kişiye mesaj yaz ama gönderme düğmesini uygulamadan kaldıramıyorsan ajanı onay ekranından önce durdur.
- **Senaryo:** Ölçüm → **Nasıl kullanılır:** Beş uygulama, beş kısa iş ve üç tekrar kullan. İlk eylem hızını doğru biten görev sayısından ayrı yaz; hızlı yanlış dokunuş başarı değildir.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Bildirim önizlemesini kapat, ekranda belge bırakma ve OpenRouter ile ses sağlayıcısının saklama koşullarını oku.
- **Senaryo:** Sesli kontrol → **Nasıl kullanılır:** Komutun başında uygulama adını, sonunda duracağı ekranı söyle. "Mesajı hazırla ama gönderme" ifadesini yazılı deneyip ajanın hangi sözcüğe kadar anladığını ayrıca kontrol et.
- **Senaryo:** Sürüm geçişi → **Nasıl kullanılır:** Uygulama ile yardımcıyı birlikte güncelle. Eski çalışan yardımcı yeni ses uygulamasına bağlı görünse bile düzelen yazma sorununu içermeyebilir.

## Alternatifler
- **Apple Sesle Denetim** — Yapay zekâya ekran göndermeden sesli kullanım istiyorsan.
- **Kestirmeler** — Aynı adımları her seferinde güvenilir yapacaksan.
- **droidpod** — Ajanı Android telefonda çalıştırman mümkünse.
- **Appium** — iPhone uygulamasını sesle değil, kuralları belli testle denemek istiyorsan.
- **OpenUltron** — Android telefonda benzer sesli kullanım için iOS imzasıyla uğraşmak istemiyorsan.

## Karar özeti
- ✅ **Kullan:** Xcode biliyor, yedek iPhone'da mobil ajanı gözetim altında denemek istiyorsan.
- ❌ **Kullanma:** Ana telefonunda kullanacaksan, App Store kolaylığı bekliyorsan veya ekran içeriği dışarı çıkamıyorsa.
