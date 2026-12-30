# DroidPod — yedek Android telefonu uzaktan erişilebilen bir MCP sunucusuna dönüştüren uygulama

**Repo:** https://github.com/HyunSeob/droidpod · **Dil:** Java · **Lisans:** MIT

## Ne işe yarar?
DroidPod, yedek Android telefonu yapay zekâ ajanının uzaktan kullanabileceği bir cihaza çevirir. Telefonun içinde MCP sunucusu çalışır; ajan uygulama açar, ekranı okur, bildirimlere yanıt verir ve tarayıcı kullanır. Bilgisayarın sürekli açık olması veya root gerekmez. Bağlantı Tailscale üzerinden özel ağda ya da herkese açık adreste kurulabilir.

## Kullanım alanları
- Ajanın gerçek telefonda uygulama akışını denemesi.
- Yedek telefondaki bildirimleri özetletmek.
- Mobil sitede oturum gereken adımı insana devretmek.
- Yalnız Android uygulaması olan bir hizmetten bilgi almak.
- Belirli uygulama bildirimini webhook ile sisteme aktarmak.

## Avantajlar
- **Telefon kendi başına yeter:** USB hata ayıklama ve sürekli açık PC gerekmiyor.
- **Özel ağ seçeneği:** Tailnet Only adresi internete açmaz.
- **Korunan uygulamalar seçilebilir** ve Pause yeniden başlatmadan sonra da sürer.
- **İnsan devri:** giriş gereken tarayıcı adımında denetimi sen alabilirsin.
- **MIT lisanslı,** kurulum dosyası GitHub'dan geliyor.

## Dezavantajlar
- **Çok geniş yetki verir:** eşleşen ajan bildirim, uygulama ve açık web oturumlarına erişebilir. Korunan uygulama listesi ilk kurulumda boş.
- **Üretici yazılımı bozabilir:** bazı ColorOS ve OxygenOS cihazları erişilebilirlik iznini kapatıyor ([#102](https://github.com/HyunSeob/droidpod/issues/102)).
- **Uzaktan bağlantı kararsız olabilir:** LTE ve ekran kapalıyken herkese açık bağlantının koptuğu bildirilmiş ([#133](https://github.com/HyunSeob/droidpod/issues/133)).
- **Tarayıcı içi koruma sınırlı:** uygulama engeli tek tek siteleri ayırmıyor.
- **Kurulum uzun:** Tailscale, HTTPS, bildirim ve erişilebilirlik izinleri gerekiyor; APK yaklaşık 200 MB.
- **Banka veya kişisel telefon için uygun değil;** hata gerçek mesaj ya da siparişe dönüşebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.154** · Fork: **176** · Açık issue/PR: **9** · Son commit: [2026-12-30](https://github.com/HyunSeob/droidpod/commit/70ed2aa21664174946183efd518737bc092b8949) · Son sürüm: [v1.3.0](https://github.com/HyunSeob/droidpod/releases/tag/v1.3.0) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/HyunSeob/droidpod)
- Değerlendirme (2026-12-30): **çok aktif** — 10 Aralık 2026'da açıldı, 1.3.0 yayımlandı. Farklı telefon markalarına ait sorunlar sürüyor. Belgeler incelendi, telefonda denenmedi.

## Best practices
- **Senaryo:** Güvenli başlangıç → **Nasıl kullanılır:** Kişisel hesabı olmayan yedek telefon kullan, Tailnet Only seç ve bağlanmadan önce korunan uygulamaları doldur.
- **Senaryo:** İlk test → **Nasıl kullanılır:** Yalnız hesap makinesini açtır; Recent activity kaydıyla ajan yanıtını karşılaştır.
- **Senaryo:** Mesaj ve alışveriş → **Nasıl kullanılır:** Ajan taslakta dursun, son göndermeyi telefonda sen yap.
- **Senaryo:** Sürekli kullanım → **Nasıl kullanılır:** Pil optimizasyonunu kapat, ekran kapalı ve mobil ağda birkaç saat dene; iş bitince Pause'a bas.

## Alternatifler
- **scrcpy** — Telefonu bilgisayardan kendin yönetmek istiyorsan.
- **Appium** — Aynı sonucu veren otomatik uygulama testi gerekiyorsa.
- **OpenUltron** — Telefonda oturan sesli bir asistan arıyorsan.

## Karar özeti
- ✅ **Kullan:** Ayrı bir Android cihazın varsa ve ajanın gerçek mobil uygulamalarla gözetimli çalışmasını istiyorsan.
- ❌ **Kullanma:** Tek telefonun kişisel cihazınsa, salt okunur erişim gerekiyorsa veya kesintisiz üretim hizmeti kuracaksan.
