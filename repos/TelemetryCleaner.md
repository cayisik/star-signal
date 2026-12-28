# TelemetryCleaner — Shizuku, Dhizuku veya Root ile Çin pazarı Android telefonlardaki operatör telemetri/izleme bileşenlerini kaldıran araç

**Repo:** https://github.com/Eynnzerr/TelemetryCleaner · **Dil:** Kotlin · **Lisans:** MIT

## Ne işe yarar?
Çin pazarına (国行) satılan OPPO/OnePlus/realme, Xiaomi/Redmi, Huawei/Honor, vivo/iQOO, Samsung, Meizu ve Motorola telefonlarda operatörlerin/üreticilerin önceden yüklediği `SystemHelper`, `RegService`, `AutoRegistration`, `OTA` gibi veri toplama bileşenlerini tespit eder; her kullanıcı alanındaki (ana alan, XSpace, iş profili vb.) kurulum durumunu ve izinlerini gösterir, ayrıca bu bileşenleri kaldırır ve gerekirse geri yükler. Root gerekmez: cihazda Shizuku (ADB veya kablosuz hata ayıklama ile başlatılan kabuk köprüsü), isteğe bağlı olarak Dhizuku (Device Owner) güçlendirmesi ya da doğrudan Root kullanır. Android 9 ve üzeri cihazları destekler; APK GitHub Releases üzerinden indirilir.

## Kullanım alanları
- Çin pazarı telefonlarda arka planda sessizce veri toplayan operatör/üretici bileşenlerini bulup kaldırmak
- Cihazı Root'lamadan Shizuku ile seçili kullanıcı alanında kurulum durumunu görmek ve bileşeni devre dışı bırakmak/kaldırmak
- Kaldırılan bileşeni sistemin sakladığı APK'dan geri yükleyerek riskli durumdan dönmek
- ColorOS'ta ROM korumalı `com.oplus.olc`, vivo'da `com.vivo.devicereg` gibi paketleri Dhizuku güçlendirmesiyle kaldırmayı denemek
- İsteğe bağlı otomatik temizlik: belirlenen aralıkla seçili alanları tarayıp daha önce kaldırılanları tekrar temizlemek
- Hangi modelde hangi paketin güvenle kaldırıldığını topluluk kayıtlarından (`docs/user-feedback.md`) doğrulamak

## Avantajlar
- Root gerektirmez; Shizuku ve Dhizuku ile çalışır, Root'lu cihazlarda Root seçeneği de var
- Yerleşik paket listesi (Huawei/Honor, Xiaomi, OPPO/OnePlus/realme, vivo, Samsung, Meizu, Motorola) ve `pm` komut satırı engelini aşan doğrudan Binder/`app_process` yedeği
- Kaldırılan bileşenleri geri yükleme ve otomatik temizliği açıp kapatma desteği
- Lisans MIT; kaynak kodu (Kotlin) ve paket bazlı analiz raporları repoda açık
- Hızlı ve yoğun geliştirme: 2026-11-11'de açılan repo 5 haftada 10.921 yıldıza ulaştı, son sürüm v1.7

## Dezavantajlar
- Risk kullanıcıda: bazı bileşenler VoLTE/APN veya SIM kaydıyla ilişkili olabilir; `docs/user-feedback.md` içinde realme'de mobil bileşen kaldırınca yeniden başlatma sonrası veri akışının yavaşladığı 1 vaka ve Hunan Telecom'da `CTAutoRegist` kaldırıldıktan 3 gün sonra SIM'in tanınmadığı 1 vaka kayıtlı
- Tüm cihazlarda çalışmıyor: açık issue'ların çoğu vivo/iQOO ve ColorOS'ta `com.vivo.devicereg`, `com.oplus.olc` gibi korumalı bileşenlerin kaldırılamamasına ilişkin; Dhizuku'yu etkinleştirmek için hesap çıkışı, klon uygulama/özel alan kapatma gibi ön koşullar istenebiliyor
- Doğrulama kapsamı sınırlı: yazar yalnızca `SystemHelper` ve OPPO bileşenlerini kendi cihazında doğrulamış, diğerleri topluluk testimine dayanıyor; listede "未验证" (doğrulanmadı) paketler var
- ROM güncellemeleri veya uygulama mağazası güncellemeleri kaldırılan bileşenleri geri getirebiliyor (Xiaomi `com.miui.analytics` için bildirilmiş)
- Genç ve hızlı hareket eden proje: kırılgan arayüz/cihaz uyumluluğu, 5 haftada 10.9K yıldız büyük ölçüde haberlere/viral paylaşıma bağlı, olgunluk göstergesi değil

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **11.019** · Fork: **658** · Açık issue/PR: **12** · Son commit: **2026-12-16** · Son sürüm: **v1.7** (2026-12-16) · Son push: 2026-12-16 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son sürüm v1.7 2026-12-16 aynı gün çıkmış; 2026-11-11'deki açılışından 6 haftada 11.019 yıldız ve 658 fork toplamış.

## Best practices
- **Senaryo:** Çin pazarı telefon, Root'suz temizlik → **Nasıl kullanılır:** Önce Shizuku'yu (v11+ kablosuz hata ayıklama ya da ADB) etkinleştirin, uygulamayı kurup tüm listeyi tarayın; önce yalnızca doğrulanmış paketleri (ör. `SystemHelper`) kaldırın, yeniden başlatıp arama/veri/VoLTE'yi kontrol edin.
- **Senaryo:** Korunan paket kaldırılamıyor → **Nasıl kullanılır:** Dhizuku'yu Device Owner olarak etkinleştirin, Ayarlar → izin kaynağından "Dhizuku增强" (Dhizuku güçlendirme) seçeneğini açın; yalnızca ana kullanıcı (kullanıcı 0) için geçerli olduğunu unutmayın.
- **Senaryo:** Geri dönüş planı → **Nasıl kullanılır:** Kaldırmadan önce sistemin kestiği bileşenlerin çalışma durumunu not edin; beklenmeyen SIM/veri sorununda uygulamanın geri yükleme (恢复) işlevini kullanın ve cihazı yeniden başlatın.
- **Senaryo:** Zararlı olsun istemiyorum → **Nasıl kullanılır:** Otomatik temizliği varsayılan kapalı bırakın; açacaksanız yalnızca cihazınız için doğrulanmış paketleri otomatik listeye alın.
- **Senaryo:** Cihazına uygun mu → **Nasıl kullanılır:** Kaldırmadan önce `docs/user-feedback.md` içindeki model/ROM satırını ve açık issue'ları okuyun; listelenmemiş bir paket için cihaz modeli, ROM sürümü ve hata metnini issue'ya ekleyin.

## Alternatifler
- **Canta (samolego)** — Shizuku tabanlı, çok sayıda ön yükleme paketini "bloat" önerisiyle kaldırma odaklıysa; ancak o da kritik paketleri kaldırınca bootloop/fabrika ayarı riski konusunda uyarır, bu proje gibi operatör telemetrisine özel değildir
- **ADB (`pm uninstall --user 0`)** — tek seferlik, komut satırından manuel işlem yeterliyse ve bilgisayar bağlantısı sorun değilse
- **Cihaz üreticisinin ADB/Shizuku erişimine izin verdiği ölçüde `pm disable-user` / dondurma araçları** — yalnızca devre dışı bırakma isteniyorsa, ancak bazı ROM'lar sistem paketlerini devre dışı bırakmayı reddeder
- **Root tabanlı debloat araçları (ör. Magisk modülleri)** — zaten Root'lu cihazda daha geniş kontrol istiyorsanız; bu projenin Root modu da benzer işi yapar

## Karar özeti
- ✅ **Kullan:** Çin pazarı bir Android telefon kullanıyorsanız ve operatör/üretici telemetri bileşenlerini Root'suz, geri alınabilir biçimde tespit edip kaldırmak istiyorsanız; Shizuku'yu kurabiliyorsanız ve cihaz modelinizin topluluk test kayıtlarında doğrulanmış olduğunu gördüyseniz.
- ❌ **Kullanma:** Kritik sistem bileşenlerini kaldırmanın sonuçlarına toleransınız yoksa (SIM/VoLTE/veri kesintisi veya bootloop riski); ROM'unuz korumalı paketler için Dhizuku kurulumunu engelliyorsa; Root'suz, cihaza özel doğrulanmış bir garanti arıyorsanız.
