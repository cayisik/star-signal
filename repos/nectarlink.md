# NectarLink — Android telefon ile Windows, Linux ve macOS PC'yi tek uygulamada birleştiren yerel öncelikli köprü

**Repo:** https://github.com/thtbee/nectarlink · **Dil:** Rust · **Lisans:** GPL-3.0-or-later + MPL-2.0 (karma)

## Ne işe yarar?
NectarLink, Android telefonun bildirimlerini, mesajlarını, aramalarını, panosunu, dosyalarını ve ekranını PC'ye getirir; PC'yi de telefondan kontrol etmeyi sağlar. Cihazlar hesap açmadan, doğrudan yerel ağ, USB veya Tailscale üzerinden QUIC (TLS 1.3) ile şifreli konuşur; eşleştirme QR kod, 6 haneli kod veya USB ile yapılır. Çekirdek Rust, masaüstü Qt Quick + Rust, Android ise Kotlin + Jetpack Compose ile yazılmıştır.

## Kullanım alanları
- Android telefon + Windows/Linux PC arasında bildirim, SMS/arama, pano, dosya ve ekran yansıtmayı tek uygulamada toplamak (Phone Link + KDE Connect + LocalSend yerine)
- Telefon uygulamalarını PC'de ayrı pencerelerde açmak, PC klavyesiyle telefona yazmak ve telefonda PC ekranını kontrol etmek
- Telefonu webcam, mikrofon, hoparlör veya belge tarayıcı (Continuity Camera) olarak kullanmak
- Telefondan PC için touchpad, air mouse, medya kumandası, Stream Deck tarzı "Deck", kilitleme/uyku gibi kontroller yapmak
- Klasör senkronizasyonu, fotoğraf yedeği (yıl/ay klasörleri) ve LocalSend cihazlarıyla uyumlu dosya paylaşımı
- Geliştiriciler için Rust çekirdeği, `nectarlink` CLI'sı, ajanlar için MCP sunucusu (`nectarlink-agent`) ve Nix flake ile derleme/otomasyon

## Avantajlar
- Tek uygulamada geniş kapsam: bildirim, mesaj, arama, dosya, pano, ekran yansıtma, kamera/mikrofon ve uzaktan kontrol
- Yerel-first ve hesapsız: bulut sunucusu yok, cihazlar arası uçtan uca şifreli; özellik izinleri cihaz başına ayrı anahtarlarla yönetiliyor
- Mahremiyet için somut varsayılanlar: hassas özellikler kapalı, parola yöneticisi panosu ve tek kullanımlık kodlar geçmişe yazılmıyor
- Olgun mühendislik sinyalleri: sürümlenmiş protokol dokümanı, ADR'ler, CI, çoklu paket formatları (.exe, .dmg, .deb, .rpm, AppImage, APK), Nix ikilileri ve imzalı güncelleme akışı
- Topluluk ilgisi yüksek: 2,5 ayda 10.464 yıldız, 822 fork; How-To Geek incelemesi eşleştirmeyi ve arayüzü "şaşırtıcı derecede akıcı" buldu

## Dezavantajlar
- Çok genç proje: v0.1.7 ve 118 açık issue/PR; hızlı değişim ve platforma özel hata riski yüksek (ör. yönlendiricinin doğrudan bağlantıyı engellemesi #1418, ColorOS/Android 16'da ekran yansıtma donması #1314)
- Kurulum sürtünmesi: Windows kurulumu kod imzasız (SmartScreen uyarısı), macOS derlemesi Apple tarafından imzalı değil (önizleme), Android APK'sı mağaza dışı; bazı ülkelerde Play Protect engelliyor ve inceleme yazarı bu yüzden kalıcı kurmayı reddetti
- Geniş izin yüzeyi: uygulama pencereleri, gerçek dokunma ve arka plan pano eşitlemesi için USB hata ayıklama/Kablosuz hata ayıklama; Linux webcam için `v4l2loopback` gerekebiliyor
- Günlük telemetri varsayılanı: PC ve GitHub derlemelerinde rastgele 128 bit kimlikle "günlük sayım" açık geliyor; ayarlardan kapatılabiliyor
- Lisans karmaşası: uygulamalar/CLI GPL-3.0-or-later, çekirdek MPL-2.0; GitHub API lisansı `NOASSERTION` gösteriyor; kurumsal kullanımda hukuk incelemesi gerekir
- Tek geliştirici (thtbee) ve hızlı issue birikimi; macOS tarafı önizleme ve özellikleri sınırlı, iPhone desteği yok

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **10.529** · Fork: **826** · Açık issue/PR: **137** · Son commit: **2026-12-22** · Son sürüm: **v0.1.7** (2026-12-14) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-22, son sürüm 2026-12-14 (v0.1.7); 10.529 yıldız ve 137 açık issue/PR ile yoğun geliştirme sürüyor.

## Best practices
- **İlk kurulum:** Resmi GitHub Releases sayfasından indirip SHA-256 özetini doğrula; Windows'ta SmartScreen için "More info → Run anyway", macOS'ta imzasız derleme uyarısını bilinçli aş. Mümkünse Microsoft Store sürümünü tercih et.
- **Hassas kurulum:** "Sync copied passwords", yükseltilmiş (Elevated) erişim, uzak komut ve telefon depolaması gibi özellikleri kullanmadıkça kapalı tut; Linux'ta anahtarlar yalnızca dosya izinleriyle korunduğu için disk şifrelemesi kullan.
- **Gizlilik tercihi:** Günlük telemetriyi istemiyorsan Ayarlar > Storage and privacy bölümünden "Send a daily count" seçeneğini kapat; kurumsal dağıtımda `NECTARLINK_NO_DAILY_COUNT=1` ver.
- **Bağlantı sorunları:** Önce Connection Doctor'ı çalıştır; aynı Wi-Fi/Tailscale/USB ve yerel ağ güvenlik duvarı izinlerini kontrol et. Yönlendirici doğrudan bağlantıyı engelliyorsa USB veya Tailscale'e geç.
- **Nix kullanıcıları:** `nix run github:thtbee/nectarlink/v0.1.7` ile sürüm etiketini sabitle ve Cachix ikilileri için flake onayını ver; kaynak derlemede Linux ekran kodlaması için FFmpeg geliştirme kütüphanelerini, webcam için `v4l2loopback`'i kur.

## Alternatifler
- **Microsoft Phone Link** — yalnızca Windows + Android yetiyorsa ve mağaza onaylı resmi dağıtım istiyorsan; özellik seti daha dar.
- **KDE Connect** — bildirim, pano, dosya ve medya kontrolü yeterliyse; daha olgun ve hafif, ancak uygulama penceresi/ekran yansıtma sunmuyor.
- **LocalSend** — sadece güvenilir dosya/metin paylaşımı istiyorsan; hesap ve eşleştirme yok, iOS dahil tüm platformlarda çalışır.
- **scrcpy** — öncelik yalnızca ekran yansıtma ve ADB ile telefon kontrolü ise; bildirim/dosya/pano entegrasyonu sunmaz.
- **iPhone kullanıcıları** — NectarLink yalnızca Android'i desteklediğinden Phone Link (iOS) veya LocalSend'e yönelmeli.

## Karar özeti
- ✅ **Kullan:** Android + Windows/Linux (macOS önizleme) arasında kapsamlı, yerel ve hesapsız entegrasyon istiyorsan; imzasız kurulum/mağaza dışı APK uyarılarını ve genç proje riskini kabul ediyorsan; hızlı gelişen, açık kaynaklı bir araç denemeye hazırsan.
- ❌ **Kullanma:** Yalnızca imzalı/mağaza onaylı uygulama kullanma şartın varsa; kurumsal ortamda kararlı API ve lisans netliği arıyorsan; iPhone kullanıyorsan; sadece dosya transferi yetiyorsa (LocalSend daha basit); varsayılan telemetri veya macOS önizleme sınırlamaları senin için kabul edilemezse.
