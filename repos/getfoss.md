# GetFoss — Açık kaynak uygulamaları platforma göre listeleyen katalog

**Repo:** https://github.com/nitheeshdr/getfoss · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
GetFoss, açık kaynak uygulamaları mağaza görünümünde listeleyen bir katalogdur. Android, iOS, Windows, macOS, Linux ve web uygulamalarını arar; ekran görüntüsü, lisans ve sürüm bilgisini GitHub'dan toplar. İndirme düğmesi geliştiricinin kendi dosyasına gider, GetFoss dosya barındırmaz. Kataloğa uygulama önerebilir veya sitenin kodunu kendin çalıştırabilirsin.

Site iki veri yolu kullanır. Günlük GitHub Action uygulama listesini, ikonları ve sürümleri toplayıp `catalog.json` dosyasına yazar. Ziyaretçi sayfaları bu hazır dosyadan açılır; liste dışındaki aramalarda ecosyste.ms devreye girer. Böylece her ziyaretçi GitHub sınırını tüketmez, ama iki kaynağın güncellenme saatleri farklı olabilir.

Otomatik kayıt için uygulamanın lisansı, indirilebilir sürümü ve platform etiketi gerekir. Yeterli yıldızı olmayan proje, başvuruyla incelemeye alınabilir. Bu aşama kod güvenliği denetimi değildir.

Yönetim ekranı yalnız uygulama eklemekten ibaret değil: öne çıkarma, gizleme, başvuru inceleme ve ziyaret bilgisi de var. Kendi kataloğunu kurarsan bu yetkilerin kimde olduğunu ve yanlış bir gizlemenin nasıl geri alınacağını baştan yazmalısın.

## Kullanım alanları
- Bildiğin ücretli uygulamaya açık kaynak alternatif aramak.
- Birden çok işletim sistemindeki uygulamaları tek yerde görmek.
- Kendi projenin daha kolay bulunmasını sağlamak.
- Ekran görüntüsü ve sürüm notuna bakıp ön seçim yapmak.
- Benzer bir katalog sitesi kurmayı incelemek.
- Ücretli mobil programın telefon ve bilgisayar alternatiflerini yan yana bulmak.
- Kendi sürüm dosyalarının anlaşılır adlandırıldığını kontrol etmek.
- Küçük bir topluluk için açık kaynak uygulama kataloğu hazırlamak.

## Avantajlar
- **Hesapsız gezilir;** indirme bağlantısı doğrudan yayıncıya gider.
- **Tek arama:** mobil, masaüstü ve web birlikte listeleniyor.
- **Eksiği gösterir:** lisans veya sürüm yoksa uyarı etiketi çıkıyor.
- **Kurulum komutları:** npm, brew ve winget gibi yollar README'den alınıyor.
- **MIT lisanslı** ve günlük yenileniyor.
- **Her platformun dosyası ayrılıyor:** kullanıcı bütün sürüm listesine düşmeden işletim sistemine uygun indirme bağlantısını görebiliyor.
- **Geliştirici sayfası var:** aynı kişinin başka açık kaynak projelerini görmek, uygulama ailesini keşfetmeyi kolaylaştırıyor.
- **Bilgi eksikliği saklanmıyor:** düşük yıldız, eksik lisans veya sürüm bir engel yerine görünür etikete dönüşebiliyor.
- **Site kaynakları seçilmiş:** açık ve koyu görünüm, arama ve yönetim ekranı büyük bir arayüz kitaplığı zorunlu olmadan çalışıyor.
- **Tek veri dosyası incelemeyi kolaylaştırıyor:** ziyaret edilen sayfalar hazır katalogdan okunduğu için bir uygulamanın yanlış görünmesini canlı aramadan ayırabilir, sorunlu satırı sürüm kaydında bulabilirsin.

## Dezavantajlar
- **Güvenlik onayı değildir:** GetFoss dosyayı imzalamaz; açık kaynak etiketi zararsız olduğunu kanıtlamaz.
- **Platform bazen yanlış:** Alpine Linux dosyasının Android diye sunulduğu bildirilmiş ([#30](https://github.com/nitheeshdr/getfoss/issues/30)).
- **Küçük projeler gizlenebilir:** otomatik katalog yıldız eşiği kullanıyor.
- **Bilgi gecikebilir:** katalog günlük, bazı ek veriler dış ecosyste.ms hizmetinden geliyor.
- **Paket yöneticisi değil:** uygulamayı topluca güncellemez veya kaldırmaz.
- **Kopyalanan kurulum komutu da risklidir;** kaynağını okumadan çalıştırılmamalı.
- **İndirme bağlantısının kaynağı değişebilir:** geliştirici eski sürümü siler veya dosyayı yeniden adlandırırsa GetFoss kısa süre kırık sonuç gösterebilir.
- **Platform tahmini insan kontrolü ister:** dosya adındaki kısa etiket yanlışsa Android ile Linux dosyası karışabilir. Hatalı mimari uygulamanın hiç açılmamasına da yol açar.
- **Yıldızla aramak küçük projeyi geri iter:** aylarca sürdürülen niş araç, yeni ama popüler bir demodan daha düşük görünebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.300** · Fork: **76** · Açık issue/PR: **25** · Son commit: [2026-12-29](https://github.com/nitheeshdr/getfoss/commit/06e9511ae952ac0369a2fa10d96173313364a600) · Son sürüm: [v2.4.9](https://github.com/nitheeshdr/getfoss/releases/tag/v2.4.9) (2026-12-25) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/nitheeshdr/getfoss)
- Değerlendirme (2026-12-30): **aktif** — 7 Aralık 2026'da açıldı, sürümler ve uygulama önerileri geliyor. Kod ve belgeler incelendi, katalogdaki uygulamaların güvenliği değerlendirilmedi.

## Best practices
- **Senaryo:** Uygulama seçmek → **Nasıl kullanılır:** Lisans, son commit, açık güvenlik kayıtları ve yayıncı adını asıl GitHub sayfasında kontrol et.
- **Senaryo:** İndirmek → **Nasıl kullanılır:** İşletim sistemi ve işlemci adını dosyada doğrula, varsa imza ve sağlama toplamına bak.
- **Senaryo:** Projeni listelemek → **Nasıl kullanılır:** Lisans, anlaşılır sürüm dosyası, ikon ve platform etiketi ekle.
- **Senaryo:** Kendi sitende → **Nasıl kullanılır:** Topluluk komutlarını düz metin göster ve platform eşleşmesini test et.
- **Senaryo:** Seçim → **Nasıl kullanılır:** Bir uygulama için lisans, son sürüm, kapanmamış veri kaybı hatası ve geliştirici sayfasını yaz. Yalnız ekran görüntüsünden kurulum kararı verme.
- **Senaryo:** Güncelleme testi → **Nasıl kullanılır:** GetFoss'un gösterdiği sürüm ile GitHub'daki tarihi karşılaştır. Fark varsa önce asıl sayfayı esas al.
- **Senaryo:** Proje gönderme → **Nasıl kullanılır:** Dosya adlarında `windows-x64`, `macos-arm64` gibi açık etiketler kullan. Lisansın gerçek dosya olduğundan ve görselin yüklenebildiğinden emin ol.
- **Senaryo:** Kendi kataloğun → **Nasıl kullanılır:** Yönetici paneline tek hesapla açılma. Başvuru, kaldırma ve yanlış platform bildirimi için ayrı iletişim yolu bırak.
- **Senaryo:** Güvenli başlangıç → **Nasıl kullanılır:** Yeni uygulamayı ayrı kullanıcı hesabında çalıştır. İnternet, kamera ve dosya erişimini neden istediğini not et; aynı anda birkaç yabancı uygulama kurma.

## Alternatifler
- **F-Droid** — Android'de incelenen paket ve güncelleme istiyorsan.
- **Flathub** — Linux'ta tek yerden Flatpak kurup güncelleyeceksen.
- **rustyard** — Özellikle Rust ile yazılmış masaüstü araçları arıyorsan.
- **AlternativeTo** — Yalnız GitHub sürümlerini değil, daha geniş yazılım önerilerini görmek istiyorsan.
- **Homebrew** — Mac ve Linux'ta kurulum ile güncellemeyi katalogdan daha düzenli yöneteceksen.

## Karar özeti
- ✅ **Kullan:** Farklı platformlardaki açık kaynak uygulamaları keşfetmek için tek bir başlangıç noktası istiyorsan.
- ❌ **Kullanma:** Güvenlik denetimi, otomatik güncelleme veya kurumsal onaylı mağaza bekliyorsan.
