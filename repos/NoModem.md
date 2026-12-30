# NoModem — ESP32-S3 üzerinde deneysel 4G ve 5G araştırması

**Repo:** https://github.com/jonathanmuller/NoModem · **Dil:** C · **Lisans:** AGPL-3.0

## Ne işe yarar?
NoModem, yaklaşık 5 dolarlık ESP32-S3 yongasının Wi-Fi radyosunu yazılım tanımlı radyoya çevirip 3G, 4G ve 5G sinyallerini ayrı modem yongası olmadan işler. Yonga hem ağa bağlanan telefon hem de telefonların bağlandığı küçük bir baz istasyonu gibi davranabilir. SIM bilgisi fiziksel kart yerine dosya olarak verilir (SoftSIM). En kolay kullanılan parçası, çevredeki 4G ve 5G hücrelerini listeleyen tarayıcıdır: yalnız dinler, SIM istemez. İletim yapan bölümler ise yalnız yalıtılmış laboratuvarda, kabloyla kullanılmak üzere hazırlanmış.

Kütüphane olarak kullanımı üç çağrıya indirilmiş: ağ arayüzünü oluştur, SIM profilini yükle, bağlantıyı başlat. Ondan sonra soketler Wi-Fi'daki gibi çalışır. Alttaki iş ise ağırdır: yonganın iki 240 MHz çekirdeği sinyal işleme, protokol ve şifrelemenin tamamını yazılımla yapar. Proje ilerlemeyi altı sütunda izliyor: 3G, 4G ve 5G'nin her biri için telefon ve baz istasyonu tarafı. En ileride olan 4G telefon tarafı %85, en geride olan 3G telefon tarafı %0.

## Kullanım alanları
- Çevredeki 4G ve 5G hücrelerini, frekanslarını ve sinyal gücünü öğrenmek.
- Hücresel ağların nasıl çalıştığını derste ucuz bir kartla göstermek.
- Gömülü sinyal işlemeyi gerçek bir örnek üzerinden incelemek.
- İzinli laboratuvarda test SIM'i ve test telefonuyla protokol denemek.
- Düşük veri hızlı sensör bağlantısının ileride mümkün olup olmadığını araştırmak.
- Laboratuvarda düşen bağlantının kendiliğinden geri gelmesini sınamak.
- Kısa mesajın küçük bir test hücresinde iki yönde nasıl gittiğini izlemek.

## Avantajlar
- **Ek donanım istemez:** tarayıcı için sıradan bir ESP32-S3 kartı ve USB kablosu yeter; Chrome veya Edge'den yüklenebiliyor.
- **Güvenli varsayılan:** iletim her derlemede kapalı, tarayıcıda iletim kodu hiç yok.
- **Durumu dürüstçe gösteriyor:** tablo; başka üreticinin donanımıyla doğrulanan, kısmen çalışan ve henüz olmayan özellikleri ayırıyor.
- **4G tarafı şaşırtıcı ölçüde ileride:** laboratuvarda 20 MHz'lik bir baz istasyonunda 10 dakikalık 9 denemenin 9'unda adresini korumuş.
- **Tanıdık arayüz:** bağlantı kurulunca ESP-IDF'te normal bir ağ arayüzü oluşuyor, soketler Wi-Fi'daki gibi kullanılıyor.
- **Ölçümler tek tek yazılmış:** ping, adres alma süresi, aktarım hızı ve kaç denemede başarılı olduğu ayrı veriliyor; "çalışıyor" deyip geçmiyor.
- **Kendi kendine toparlanıyor:** zorla çökertilen 4G bağlantısı 5 saniye içinde adresini geri almış.
- **5G hücre tarafı da ölçülmüş:** modemle 12 dakika süren bağlantıda 726 ping'in tamamı cevap almış; hız saniyede 3-5 kB.

## Dezavantajlar
- **Gerçek şebekede kullanmak yasal değil:** izinsiz iletim neredeyse her yerde suçtur ve gerçek telefonları bozabilir. Proje yalnız yalıtılmış, kablolu laboratuvarı destekliyor.
- **Ürün için hazır değil:** radyo sertifikası yok; README satılacak üründe sertifikalı modem kullanılmasını söylüyor.
- **Çok yavaş:** 4G hücresinde ölçülen hız inişte yaklaşık 6 kB/s, çıkışta 4 kB/s. Sensör ve mesaj için uygun, video için değil.
- **Telefon görüşmesi yok:** 4G ve 5G'de hiç çalışmıyor; yalnız kendi 3G hücresinde, bilgisayardaki bir programla kısmen deneniyor. Acil arama yapılamaz.
- **5G telefon tarafı erken:** 14 özellikten 2'si doğrulanmış; laboratuvar ağı iki denemede kartı reddetmiş.
- **Kapsam dar:** yalnız ESP32-S3 ve yaklaşık 1840–2780 MHz. Bu aralığın altındaki bantlar görünmez.
- **AGPL-3.0:** üzerine kurduğun ürün ağdan kullanılsa bile kaynağını paylaşman gerekir.
- **Açıklanamayan çökme var:** geliştirici yaklaşık 12 saatte iki nadir çökme gördüğünü ve nedenini bulamadığını yazıyor.
- **Kart ısınabilir:** 3G hücre denemesinde bir kart 80 saniyede 95 °C'ye çıkmış ve çalışma durmuş; gözetimsiz bırakma.
- **Doğrulamalar dar:** birçok sonuç tek telefon, tek gece veya kendi kartları arasındaki kabloya dayanıyor.
- **SIM reddedilebilir:** 5G telefon denemesinde laboratuvar ağı, kart kontrolüne geçmeden bağlantıyı iki kez geri çevirmiş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **12.391** · Fork: **1.691** · Açık issue/PR: **11** · Son commit: [2026-12-30](https://github.com/jonathanmuller/NoModem/commit/3e602a32e8dd66a1a2e1490d56e4fc08376ab8ea) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/jonathanmuller/NoModem)
- Değerlendirme (2026-12-30): **aktif ve deneysel** — 17 Aralık 2026'da açıldı, her gün değişiyor, sürüm yayımlanmıyor. Geliştirici laboratuvara yalnız ara sıra erişebildiğini yazıyor. İnceleme belgelerden yapıldı, donanımda denenmedi.

## Best practices
- **Senaryo:** Derste gösterim → **Nasıl kullanılır:** Yalnız hücre tarayıcısını yükle, `scan 1`, `scan 3` ve `scan 7` sonuçlarını karşılaştır. Bir şey görünmezse pencere kenarında dene ve `selftest` çalıştır.
- **Senaryo:** Sonuç paylaşmak → **Nasıl kullanılır:** Tarama çıktısındaki hücre kimliğini ve alan kodunu gizle; bunlar bulunduğun yeri ele verir.
- **Senaryo:** Laboratuvar denemesi → **Nasıl kullanılır:** Yalıtılmış ortam, kablo, izinli frekans ve test SIM'i olmadan iletimi açma. SoftSIM dosyasını parola gibi koru, `private/` klasörünü yayımlama.
- **Senaryo:** Sensör projesi planlamak → **Nasıl kullanılır:** Günlük veri miktarını saniyede birkaç kilobaytla karşılaştır; sahaya bugün sertifikalı modemle çık.
- **Senaryo:** Tekrar üretilebilirlik → **Nasıl kullanılır:** Sürüm olmadığı için kullandığın commit'i not et; ölçümler derlemeden derlemeye değişebilir.
- **Senaryo:** Kart seçimi → **Nasıl kullanılır:** Önce sıradan bir geliştirme kartı al; projenin kendi kartındaki ek parçalar yalnız hata ayıklamayı kolaylaştırmış.
- **Senaryo:** Isı takibi → **Nasıl kullanılır:** Uzun denemede kart sıcaklığını kaydet, 80 °C'yi geçerse durdur ve soğutucu ekle.
- **Senaryo:** Kaynağı okumak → **Nasıl kullanılır:** Önce ilerleme tablosundaki yeşil bir özelliği seç, sonra kodda yalnız onun yolunu izle; bütün modem katmanını birden okumaya çalışma.

## Alternatifler
- **TinyGSM** — Harici ve sertifikalı modemle bugün çalışan bir sensör bağlantısı istiyorsan.
- **ESP-IDF Wi-Fi** — Cihazların kapsama alanında yerel ağ varsa.
- **srsRAN** — Bilgisayar ve gerçek yazılım tanımlı radyo donanımıyla tam 4G/5G laboratuvarı kuracaksan.
- **OpenAirInterface** — 5G çekirdeği ve baz istasyonunu üniversite ölçeğinde araştıracaksan.

## Karar özeti
- ✅ **Kullan:** Hücresel ağları öğrenmek, çevredeki hücreleri pasif olarak taramak veya izinli bir laboratuvarda araştırma yapmak istiyorsan.
- ❌ **Kullanma:** Sahada çalışacak bir ürün, ucuz internet, telefon görüşmesi veya hızlı bağlantı arıyorsan.
