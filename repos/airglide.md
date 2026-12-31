# airglide — Sesle veya yazıyla masaüstü uygulamalarını yöneten asistan

**Repo:** https://github.com/castor639/airglide · **Dil:** C# · **Lisans:** MIT

## Ne işe yarar?
airglide, sesle veya yazıyla uygulama açan, sekme değiştiren, sayfa kaydıran ve ekranda yer gösteren bir masaüstü asistanıdır. Mac ve Windows sürümleri var. Hesaplama, grafik, saat ve basit kısayollar model olmadan çalışır. Daha karmaşık isteklerde bulut modeli, yerel model veya kendi sunucunu seçersin.

Kısa ve bilinen komutlar uygulamanın içinde doğrudan çalışır. "Yeni sekme", "aşağı kaydır", hesap makinesini açma ve basit grafik için modele soru göndermek gerekmez. Sabit cümleye uymayan veya ekranı anlaması gereken işte seçtiğin modele geçer. Bu ayrım hız kazandırır, ama yalnız düğme metnini okuyan yol, görseli olmayan özel düğmeyi bulamayabilir.

Mac'te arayüz izinleri erişilebilirlikten gelir. Windows'ta benzer pencere bilgisi kullanılır. Yapılacak yere önce işaret göstermesini isteyip doğru uygulamada olduğunu görmek, doğrudan tıklattırmaktan daha temkinlidir.

## Kullanım alanları
- Tarayıcıda sesle sekme açmak ve kaydırmak.
- Bir ayarın yerini ekranda göstermek.
- Basit hesap ve grafik hazırlamak.
- Yerel modelle masaüstü komutu denemek.
- Açık sayfadaki belirli düğmenin yerini yazıyla sormak.
- Sesle hızlı bölme ve küçük veri grafiği yapmak.
- Bilgisayar destek ekibine uygulama ayarını adım adım tarif ettirmek.

## Avantajlar
- **Temel komut ücretsiz:** birçok günlük iş model çağırmıyor.
- **Metin modeliyle de çalışabilir:** uygulamanın bildirdiği düğme adlarını kullanıyor.
- **Kurulum denetimi:** Mac'te "check my setup" eksik izni bulmaya yardım eder.
- **Kendi modelini seçersin;** lisans MIT.
- **Yanlış tıklama örneği açık:** karşılaştırma sayfası yalnız kazanan sonucu değil, rakip deneyinin iki tartışmalı çağrısını da açıklıyor.
- **Komutlar yazılabilir:** mikrofona izin vermeden aynı komutu metinle denemek, ses algılama hatasını uygulama kontrolünden ayırıyor.
- **Eksik izin listeleniyor:** "check my setup" ile başarısızlığın model değil, işletim sistemi izni olduğunu daha erken görebilirsin.
- **Arayüz sade:** uygulama Mac menü çubuğunda, Windows'ta sistem tepsisinde kalıyor; işin tamamı için ayrı büyük pencere açmıyor.
- **Bilinen işlemlerin süresi açıklanmış:** M4 Mac testinde modelsiz on istek 1 ile 1,9 saniye arasında sonuçlanmış; karşılaştırma koşullarıyla birlikte veriliyor.

## Dezavantajlar
- **Paketler tam imzalı değil:** Mac ve Windows ilk açılışta güvenlik uyarısı verir.
- **Yalnız Apple silicon Mac ve x64 Windows için hazır paket var;** Linux PR aşamasında.
- **Etiketsiz düğmeyi bulamayabilir:** metin yolu uygulamanın erişilebilirlik bilgisine bağlı.
- **Bulut modeli ekran görüntüsü alabilir;** hassas belgede ekran bağlamını kapat.
- **10/10 karşılaştırması sınırlı:** testi geliştirici seçmiş; rakip farklı modelle ve yalnız bir kez denenmiş.
- **Aynı düğme başka uygulamada farklı olabilir:** başlık İngilizce yerine Türkçe veya simgeyse, metne dayalı yol yanlış yer seçebilir.
- **Test küçük:** on seçilmiş komutta tam başarı, uzun dosya düzenleme veya çok ekranlı iş için kanıt sayılmaz.
- **Geri alma uygulamaya bağlıdır:** airglide'ı durdurmak, gönderilmiş mesajı veya silinmiş dosyayı geri getirmez.
- **İmzasız ilk açılış ekipte zor olabilir:** şirket bilgisayarı güvenlik ayarını değiştirmeye izin vermiyorsa iyi komutlar tek başına yeterli değildir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **350** · Fork: **34** · Açık issue/PR: **2** · Son commit: [2026-12-21](https://github.com/castor639/airglide/commit/bcf369ae420cce96260c71ec3f9ee6dd64bc7592) · Son sürüm: [v0.2.3](https://github.com/castor639/airglide/releases/tag/v0.2.3) (2026-12-17) · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/castor639/airglide)
- Değerlendirme (2026-12-30): **aktif değil, kullanılabilir** — 15 Aralık 2026'da açıldı, 0.2.3 yayımlandı, son değişiklik 21 Aralık. Belgeler incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk kullanım → **Nasıl kullanılır:** Modeli bağlamadan "new tab" ve "scroll down" komutlarını zararsız sayfada dene.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Ekran bağlamını kapat, Ollama kullan ve hangi pencerenin açık olduğunu kontrol et.
- **Senaryo:** Çok adım → **Nasıl kullanılır:** "Aç, yaz, kaydet" işini parçalara böl; göndermeden önce sonucu gözle doğrula.
- **Senaryo:** Modelsiz temel → **Nasıl kullanılır:** Boş tarayıcıda "yeni sekme", "aşağı kaydır" ve hesap makinesini beşer kez dene. Bir sefer doğru oldu diye önemli uygulamaya geçme.
- **Senaryo:** Gösterme kipi → **Nasıl kullanılır:** Her zaman önce düğmenin yerini göstermesini iste. Doğru pencere, sekme ve dil görünüyorsa tıklama komutunu ver.
- **Senaryo:** Ekran gizliliği → **Nasıl kullanılır:** Buluttan yanıt isteyen işte açık e-posta ve kişisel notları kapat. "Yerel model" seçmenin yalnız modeli yerelde tuttuğunu, pencerenin yine okunduğunu unutma.
- **Senaryo:** Windows sınavı → **Nasıl kullanılır:** Aynı komutu 100, 125 ve 150 yüzde ekran ölçeğinde yap. Yalnız geliştiricinin çözünürlüğünde doğru düğme bulmak yeterli olmayabilir.
- **Senaryo:** Zincir komut → **Nasıl kullanılır:** "Aç, seç ve gönder" yerine sırayla aç, seç, ardından ekranda onayla. Göndermeyi elle yapınca geç gelen yanlış komutun etkisi sınırlanır.
- **Senaryo:** Kendi listen → **Nasıl kullanılır:** Haftada sık yaptığın on komutu yaz. İkisi bile model gerektiriyorsa süre ve ücretini hesapla, kalanları klavye kısayoluyla karşılaştır.

## Alternatifler

- **[benson](https://star-signal.winternai.workers.dev/repos/benson/)** — Sesli komutla ekrandaki uygulamaları yöneten masaüstü asistanı.
- **[hover](https://star-signal.winternai.workers.dev/repos/hover/)** — Sesli veya yazılı komutlarla masaüstünü yöneten kayan kontrol çubuğu.
- **[opensky](https://star-signal.winternai.workers.dev/repos/opensky/)** — Sesle veya yazıyla masaüstü uygulamalarını kontrol eden asistan.
- **[opendive](https://star-signal.winternai.workers.dev/repos/opendive/)** — Ses veya metinle uygulamalar arasında çalışan masaüstü ajanı.
- **[freefall](https://star-signal.winternai.workers.dev/repos/freefall/)** — Sesli komutlarla masaüstünde işlem yapan ekran ajanı.

## Karar özeti
- ✅ **Kullan:** Basit masaüstü komutlarını model kotası harcamadan sesle yapmak istiyorsan.
- ❌ **Kullanma:** Linux, Intel Mac, imzalı kurumsal kurulum veya her zaman aynı çalışan otomasyon gerekiyorsa.
