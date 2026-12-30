# NoModem — ESP32-S3 üzerinde deneysel 4G ve 5G araştırması

**Repo:** https://github.com/jonathanmuller/NoModem · **Dil:** C · **Lisans:** AGPL-3.0

## Ne işe yarar?
NoModem, yaklaşık 5 dolarlık ESP32-S3 yongasının Wi-Fi radyosunu yazılım tanımlı radyoya çevirip 3G, 4G ve 5G sinyallerini ayrı modem yongası olmadan işler. Yonga hem ağa bağlanan telefon hem de telefonların bağlandığı küçük bir baz istasyonu gibi davranabilir. SIM bilgisi fiziksel kart yerine dosya olarak verilir (SoftSIM). En kolay kullanılan parçası, çevredeki 4G ve 5G hücrelerini listeleyen tarayıcıdır: yalnız dinler, SIM istemez. İletim yapan bölümler ise yalnız yalıtılmış laboratuvarda, kabloyla kullanılmak üzere hazırlanmış.

## Kullanım alanları
- Çevredeki 4G ve 5G hücrelerini, frekanslarını ve sinyal gücünü öğrenmek.
- Hücresel ağların nasıl çalıştığını derste ucuz bir kartla göstermek.
- Gömülü sinyal işlemeyi gerçek bir örnek üzerinden incelemek.
- İzinli laboratuvarda test SIM'i ve test telefonuyla protokol denemek.
- Düşük veri hızlı sensör bağlantısının ileride mümkün olup olmadığını araştırmak.

## Avantajlar
- **Ek donanım istemez:** tarayıcı için sıradan bir ESP32-S3 kartı ve USB kablosu yeter; Chrome veya Edge'den yüklenebiliyor.
- **Güvenli varsayılan:** iletim her derlemede kapalı, tarayıcıda iletim kodu hiç yok.
- **Durumu dürüstçe gösteriyor:** tablo; başka üreticinin donanımıyla doğrulanan, kısmen çalışan ve henüz olmayan özellikleri ayırıyor.
- **4G tarafı şaşırtıcı ölçüde ileride:** laboratuvarda 20 MHz'lik bir baz istasyonunda 10 dakikalık 9 denemenin 9'unda adresini korumuş.
- **Tanıdık arayüz:** bağlantı kurulunca ESP-IDF'te normal bir ağ arayüzü oluşuyor, soketler Wi-Fi'daki gibi kullanılıyor.

## Dezavantajlar
- **Gerçek şebekede kullanmak yasal değil:** izinsiz iletim neredeyse her yerde suçtur ve gerçek telefonları bozabilir. Proje yalnız yalıtılmış, kablolu laboratuvarı destekliyor.
- **Ürün için hazır değil:** radyo sertifikası yok; README satılacak üründe sertifikalı modem kullanılmasını söylüyor.
- **Çok yavaş:** 4G hücresinde ölçülen hız inişte yaklaşık 6 kB/s, çıkışta 4 kB/s. Sensör ve mesaj için uygun, video için değil.
- **Telefon görüşmesi yok:** 4G ve 5G'de hiç çalışmıyor; yalnız kendi 3G hücresinde, bilgisayardaki bir programla kısmen deneniyor. Acil arama yapılamaz.
- **5G telefon tarafı erken:** 14 özellikten 2'si doğrulanmış; laboratuvar ağı iki denemede kartı reddetmiş.
- **Kapsam dar:** yalnız ESP32-S3 ve yaklaşık 1840–2780 MHz. Bu aralığın altındaki bantlar görünmez.
- **AGPL-3.0:** üzerine kurduğun ürün ağdan kullanılsa bile kaynağını paylaşman gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **12.391** · Fork: **1.691** · Açık issue/PR: **11** · Son commit: [2026-12-30](https://github.com/jonathanmuller/NoModem/commit/3e602a32e8dd66a1a2e1490d56e4fc08376ab8ea) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/jonathanmuller/NoModem)
- Değerlendirme (2026-12-30): **aktif ve deneysel** — 17 Aralık 2026'da açıldı, her gün değişiyor, sürüm yayımlanmıyor. Geliştirici laboratuvara yalnız ara sıra erişebildiğini yazıyor. İnceleme belgelerden yapıldı, donanımda denenmedi.

## Best practices
- **Senaryo:** Derste gösterim → **Nasıl kullanılır:** Yalnız hücre tarayıcısını yükle, `scan 1`, `scan 3` ve `scan 7` sonuçlarını karşılaştır. Bir şey görünmezse pencere kenarında dene ve `selftest` çalıştır.
- **Senaryo:** Sonuç paylaşmak → **Nasıl kullanılır:** Tarama çıktısındaki hücre kimliğini ve alan kodunu gizle; bunlar bulunduğun yeri ele verir.
- **Senaryo:** Laboratuvar denemesi → **Nasıl kullanılır:** Yalıtılmış ortam, kablo, izinli frekans ve test SIM'i olmadan iletimi açma. SoftSIM dosyasını parola gibi koru, `private/` klasörünü yayımlama.
- **Senaryo:** Sensör projesi planlamak → **Nasıl kullanılır:** Günlük veri miktarını saniyede birkaç kilobaytla karşılaştır; sahaya bugün sertifikalı modemle çık.
- **Senaryo:** Tekrar üretilebilirlik → **Nasıl kullanılır:** Sürüm olmadığı için kullandığın commit'i not et; ölçümler derlemeden derlemeye değişebilir.

## Alternatifler
- **TinyGSM** — Harici ve sertifikalı modemle bugün çalışan bir sensör bağlantısı istiyorsan.
- **ESP-IDF Wi-Fi** — Cihazların kapsama alanında yerel ağ varsa.
- **srsRAN** — Bilgisayar ve gerçek yazılım tanımlı radyo donanımıyla tam 4G/5G laboratuvarı kuracaksan.

## Karar özeti
- ✅ **Kullan:** Hücresel ağları öğrenmek, çevredeki hücreleri pasif olarak taramak veya izinli bir laboratuvarda araştırma yapmak istiyorsan.
- ❌ **Kullanma:** Sahada çalışacak bir ürün, ucuz internet, telefon görüşmesi veya hızlı bağlantı arıyorsan.
