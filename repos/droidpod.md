# DroidPod — yedek Android telefonu uzaktan erişilebilen bir MCP sunucusuna dönüştüren uygulama

**Repo:** https://github.com/HyunSeob/droidpod · **Dil:** Java · **Lisans:** MIT

## Ne işe yarar?
DroidPod, yedek Android telefonu yapay zekâ ajanının uzaktan kullanabileceği bir cihaza çevirir. Telefonun içinde MCP sunucusu çalışır; ajan uygulama açar, ekranı okur, bildirimlere yanıt verir ve tarayıcı kullanır. Bilgisayarın sürekli açık olması veya root gerekmez. Bağlantı Tailscale üzerinden özel ağda ya da herkese açık adreste kurulabilir.

Ajanla telefon arasındaki bağlantı iki yoldan kurulabilir. Tailnet Only seçeneğinde yalnız özel Tailscale ağındaki cihazlar ulaşır. Public Funnel ise bulut ajanlarının bağlanabilmesi için adresi internete açar. İki durumda da telefon, HTTPS sayfasında altı haneli kodla eşleşir; bu kodu sohbete yazmamak gerekir.

Yerel Android uygulamaları ile yönetilen tarayıcı farklı çalışır. Uygulamada ajan ekranı okur ve dokunur. Tarayıcıda işi ekran kapalıyken sürdürebilir, giriş gerektiğinde ise denetimi sana bırakabilir. Android 9 yeterlidir, ama yönetilen tarayıcının bazı işleri Android 10 ister.

## Kullanım alanları
- Ajanın gerçek telefonda uygulama akışını denemesi.
- Yedek telefondaki bildirimleri özetletmek.
- Mobil sitede oturum gereken adımı insana devretmek.
- Yalnız Android uygulaması olan bir hizmetten bilgi almak.
- Belirli uygulama bildirimini webhook ile sisteme aktarmak.
- Gelen teslimat bildirimindeki düğmeyi ekranı açmadan kullandırmak.
- Aynı kuponun mobil uygulamadaki son fiyatını karşılaştırmak.
- Hangi takvim uygulamalarının kurulu olduğunu uzaktan öğrenmek.

## Avantajlar
- **Telefon kendi başına yeter:** USB hata ayıklama ve sürekli açık PC gerekmiyor.
- **Özel ağ seçeneği:** Tailnet Only adresi internete açmaz.
- **Korunan uygulamalar seçilebilir** ve Pause yeniden başlatmadan sonra da sürer.
- **İnsan devri:** giriş gereken tarayıcı adımında denetimi sen alabilirsin.
- **MIT lisanslı,** kurulum dosyası GitHub'dan geliyor.
- **Bildirimde doğrudan yanıt verebiliyor:** destekleyen uygulamada sohbeti açmadan metin alanını kullanıyor. Bu, küçük ekranda yanlış düğmeye basma adımını azaltabilir.
- **Bağlantı sorunu ayrı incelenebiliyor:** ayarlardaki ağ tanısı, sunucuyu baştan kurmadan kopmanın telefonda mı ağda mı olduğunu bulmaya yardım ediyor.
- **Eski mimariler unutulmamış:** 64 bit ARM yanında 32 bit ARM ve x86_64 paketleri de anlatılmış; eski yedek cihaz yeniden kullanılabiliyor.
- **Webhook seçilebilir:** yalnız belirlediğin uygulamalardan gelen bildirimi kendi adresine aktarabiliyorsun; bütün bildirimleri göndermek zorunda değilsin.

## Dezavantajlar
- **Çok geniş yetki verir:** eşleşen ajan bildirim, uygulama ve açık web oturumlarına erişebilir. Korunan uygulama listesi ilk kurulumda boş.
- **Üretici yazılımı bozabilir:** bazı ColorOS ve OxygenOS cihazları erişilebilirlik iznini kapatıyor ([#102](https://github.com/HyunSeob/droidpod/issues/102)).
- **Uzaktan bağlantı kararsız olabilir:** LTE ve ekran kapalıyken herkese açık bağlantının koptuğu bildirilmiş ([#133](https://github.com/HyunSeob/droidpod/issues/133)).
- **Tarayıcı içi koruma sınırlı:** uygulama engeli tek tek siteleri ayırmıyor.
- **Kurulum uzun:** Tailscale, HTTPS, bildirim ve erişilebilirlik izinleri gerekiyor; APK yaklaşık 200 MB.
- **Banka veya kişisel telefon için uygun değil;** hata gerçek mesaj ya da siparişe dönüşebilir.
- **Korunan uygulama listesi her şeyi korumaz:** bankayı kapatsan bile açık e-posta veya tarayıcıdaki hesap başka yoldan görülebilir. En güvenli koruma, telefona o hesabı hiç koymamaktır.
- **Kısa komut gerçek alışverişe dönüşebilir:** kupon karşılaştırırken sepet veya adres değişebilir. Fiyat sorusunda bile "sipariş verme" sınırını açıkça yazmalısın.
- **Pil ve ısı ayrıca izlenmeli:** ekran, ağ ve tarayıcı uzun süre açık kalırsa eski telefonun bataryası şişebilir veya cihaz ısınabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.154** · Fork: **176** · Açık issue/PR: **9** · Son commit: [2026-12-30](https://github.com/HyunSeob/droidpod/commit/70ed2aa21664174946183efd518737bc092b8949) · Son sürüm: [v1.3.0](https://github.com/HyunSeob/droidpod/releases/tag/v1.3.0) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/HyunSeob/droidpod)
- Değerlendirme (2026-12-30): **çok aktif** — 10 Aralık 2026'da açıldı, 1.3.0 yayımlandı. Farklı telefon markalarına ait sorunlar sürüyor. Belgeler incelendi, telefonda denenmedi.

## Best practices
- **Senaryo:** Güvenli başlangıç → **Nasıl kullanılır:** Kişisel hesabı olmayan yedek telefon kullan, Tailnet Only seç ve bağlanmadan önce korunan uygulamaları doldur.
- **Senaryo:** İlk test → **Nasıl kullanılır:** Yalnız hesap makinesini açtır; Recent activity kaydıyla ajan yanıtını karşılaştır.
- **Senaryo:** Mesaj ve alışveriş → **Nasıl kullanılır:** Ajan taslakta dursun, son göndermeyi telefonda sen yap.
- **Senaryo:** Sürekli kullanım → **Nasıl kullanılır:** Pil optimizasyonunu kapat, ekran kapalı ve mobil ağda birkaç saat dene; iş bitince Pause'a bas.
- **Senaryo:** Telefon hazırlığı → **Nasıl kullanılır:** Fabrika ayarına dönmüş yedek cihaz kullan. Yeni bir deneme hesabı aç, SMS ve asıl e-postayı ekleme, ekran kilidini kaldırıp evde bırakma.
- **Senaryo:** İlk bağlantı → **Nasıl kullanılır:** Ajanın önce yalnız `status` ve uygulama listesini okumasını iste. Beklediğin telefon ve sunucu adresi doğruysa hesap makinesi denemesine geç.
- **Senaryo:** Onay sınırı → **Nasıl kullanılır:** Ajanı taslak ekranında durdur, alıcı adını ve son metni sen oku. Gönderme veya ödeme düğmesini ajanın hiç kullanmadığı bir görevle başla.
- **Senaryo:** Ağ testi → **Nasıl kullanılır:** Wi-Fi'da başarılı olduktan sonra ekranı kapat, mobil veride bir saat bekle ve bildirime yanıtı tekrar dene. Tek bağlantı başarısı sürekli çalışma değildir.
- **Senaryo:** Emniyetli kapatma → **Nasıl kullanılır:** İş bitince Pause seç, tarayıcı oturumunu kapat ve Tailscale erişimini gözden geçir. Telefon satılmadan önce uygulamayı kaldırmak tek başına hesap silmez.
- **Senaryo:** Günlük kaydı → **Nasıl kullanılır:** Her gözetimli işten sonra ajanın anlattığını Recent activity ile karşılaştır. Eksik veya fazladan bir dokunuş görürsen yeni görev verme, önce erişimi duraklat.

## Alternatifler
- **scrcpy** — Telefonu bilgisayardan kendin yönetmek istiyorsan.
- **Appium** — Aynı sonucu veren otomatik uygulama testi gerekiyorsa.
- **OpenUltron** — Telefonda oturan sesli bir asistan arıyorsan.
- **Maestro** — Ajan kararı değil, telefonda yazılı ve tekrarlanabilir arayüz testleri istiyorsan.
- **Vysor** — Telefonu uzaktan yalnız kendin izlemek ve kullanmak yeterliyse.

## Karar özeti
- ✅ **Kullan:** Ayrı bir Android cihazın varsa ve ajanın gerçek mobil uygulamalarla gözetimli çalışmasını istiyorsan.
- ❌ **Kullanma:** Tek telefonun kişisel cihazınsa, salt okunur erişim gerekiyorsa veya kesintisiz üretim hizmeti kuracaksan.
