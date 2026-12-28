# PhoneBox — eski Android telefonu bilgisayarın masaüstü paneli ve dokunmatik kontrol kartına çeviren araç

**Repo:** https://github.com/ersinkoc/phonebox · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
PhoneBox iki parçadır: bilgisayarda çalışan küçük bir masaüstü ajanı (Windows, Linux, macOS; .NET 10) ve telefonda tam ekran çalışan bir Android uygulaması. Ajan bilgisayarın CPU/GPU/RAM, medya, AI kodlama oturumları, Home Assistant gibi verilerini toplar; telefon bunları tarayıcıdaki görsel düzenleyiciyle kurulan sayfalarda (167 widget, 36 şablon) gösterir ve dokunmatik kısayol/makro/OBS kontrolleri olarak çalışır. Telefon yalnızca ajanın tanımladığı eylem kimliklerini gönderir; komutlar bilgisayarda kalır. Bağlantı USB (adb) veya eşleştirilmiş Wi-Fi/Tailscale üzerinden kurulur; root, hesap ve bulut gerekmez. Android'i olmayanlar için deneysel bir iOS uygulaması ve tarayıcı paneli vardır.

## Kullanım alanları
- **Çekmecedeki eski Android telefonu/tableti Stream Deck benzeri dokunmatik kontrol kartı yapmak** (uygulama açma, tuş kombinasyonu, makro, ses/mikrofon/OBS kontrolü)
- **PC izleme:** CPU, GPU, RAM, disk, ağ, ping ve süreç grafiklerini ikinci ekran harcamadan masada görmek
- **AI kodlama oturumu paneli:** Claude Code, Codex, OpenCode, Cursor, Pi vb. oturum durumu, kota/limit ve hız tahmini; izin verilen oturumlarda telefon­dan "Allow / Deny" ile onay verme
- **Akıllı ev:** Home Assistant panosu/ kontrolleri, MQTT, webhook ile bildirim ve bilgisayardaki olaya göre otomatik sayfa değiştirme
- **Günlük kullanım:** saat, hava durumu, takvim, Slack, radyo, pomodoro, notlar, checklist, yazıcı/NAS/Steam/Jellyfin widget'ları

## Avantajlar
- **Zengin ve olgun kapsam:** 167 widget + 36 şablon, 25 dilde arayüz; AI oturum onayları, Control Deck, Klipper/Bambu/TrueNAS gibi niş entegrasyonlar
- **Güçlü güvenlik tasarımı:** ajan yalnızca `127.0.0.1:8765`'i dinler; Wi-Fi'de TLS sertifikası pinlenir, eşleştirilmiş anahtar kullanılır; telefon komut değil yalnız eylem kimliği gönderir; telemetri/hesap yok
- **MIT lisanslı, ücretsiz, kendi kendine barındırılan (self-hosted):** bulut bağımlılığı yok; makalede incelenen yazarlar kurulumun hızlı ve widget'ların akıcı olduğunu aktarıyor (Pocket-Lint, Ars Technica, MakeUseOf)
- **Kurulumu kolay:** release ajanları .NET'i içerir; setup betiği SHA-256 doğrular, bağımlılıkları ve otomatik başlatmayı önerir; Linux için .deb/.rpm, Windows'ta Scoop
- **Çok aktif gelişim:** neredeyse günlük commit, haftada birkaç sürüm, CI, testler, ayrıntılı dokümantasyon ve gizlilik politikası
- **Çoklu cihaz/PC:** birden çok telefon kendi düzenleriyle bağlanabilir, tek telefon eşleştiği bilgisayarlar arasında geçebilir

## Dezavantajlar
- **Tek geliştirici yükü:** 1.084 katkının çoğu ersinkoc'a ait; proje 7 Kasım 2026'da açıldı, 6 haftada 18.8K yıldıza ulaştı ama bakım tek kişide ve çok hızlı sürüm temposu kırılma riski taşır
- **Windows ajanı imzasız:** SmartScreen/antivirüs uyarabilir; hızlı kurulum `irm ... | iex` / `curl ... | bash` ile uzaktan betik çalıştırır — README önce betiği okumayı önerir
- **Derin sistem erişimi:** Claude Code kotası için `~/.claude/.credentials.json` OAuth jetonunu Anthropic'in kullanım uç noktasına gönderir, oturum klasörlerini okur; USB hata ayıklama ve Wi-Fi'de 8766 portu ek saldırı yüzeyi
- **Android şart:** resmî iOS uygulaması yok (deneysel SwiftUI kopya Xcode ile derlenir); tarayıcı paneli resmî olarak kapsam dışı; musl Linux (Alpine) release yok; macOS'ta GPU/ses desteği platforma göre sınırlı
- **Kararsızlık riski:** 0.11.8'de Wi-Fi'de canlı akışın asılı kalıp thread biriktirdiği (1.740 thread / 724 MB) bir hata raporlandı ve kapatıldı; 0.11.8 ayrıca özelden bildirilen güvenlik açıklarını kapatıyor — güncel kalmak şart
- **Resmî olmayan dağıtım/yankı:** README, sahte bir sitenin "PhoneBox" adıyla kripto madencisi kuran değiştirilmiş ajan dağıttığını bildiriyor; yalnızca GitHub releases'ten indirilmeli
- **Donanım riski:** sürekli şarjda kalan eski telefonlarda pil şişmesi/ısınma riski toplulukta (Reddit) dile getiriliyor; her eski modelde akıcı çalışma garanti değil

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **19.011** · Fork: **1.819** · Açık issue/PR: **12** · Son commit: **2026-12-22** · Son sürüm: **v0.12.0** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve push 2026-12-22, son sürüm v0.12.0 2026-12-21 çıkmış (2026-12-21); 6 haftada ~19K yıldıza ulaşan hızlı geliştirme sürüyor.

## Best practices
- **Pilot kurulum (USB):** `setup.sh`/`setup.ps1` öncesi betikleri oku → resmî releases'ten indir → USB hata ayıklamayı aç → önce USB ile bağlan, paneli ve ayarları `http://127.0.0.1:8765`'te doğrula; Wi-Fi'yi ancak USB çalıştıktan sonra aç.
- **AI izin riskini daralt:** Claude Code/Codex izin istemlerini telefon­dan kullanmak yerine yalnızca kendi ağınızda ve Tailscale ile sınırlayın; güvenilmeyen ortak ağlarda Wi-Fi modunu kapatın ve ajanı güncel tutun (0.11.8+ güvenlik düzeltmeleri).
- **Sade başla:** Tek bir "Home" ve bir "AI" sayfasıyla başlayın; her sayfada sorunlu widget'ları (OBS, ses) tek tek test edin — platform tablosu macOS/Linux farklarını gösterir.
- **Yedekleme:** Tüm düzen `%APPDATA%\PhoneBox\config.json` (veya kullanıcı dizinindeki karşılığı) dosyasında durur; büyük düzen kurmadan önce kopyasını alın.
- **Pil güvenliği:** Telefonu sürekli %100'de tutmak yerine şarj sınırı/%80 modu olan bir cihaz veya akıllı priz kullanın; şişme belirtisinde cihazı hemen çıkarın.

## Alternatifler
- **Elgato Stream Deck / makro pedler** — fiziksel tuşlara bakmadan basma ve kararlılık öncelikse; PhoneBox yazılımı ücretsiz ama donanım değil
- **Macro Deck / basit web panelleri** — yalnızca kısayol değil uyarlanabilir widget ekosistemi istiyor ve Android/PC istatistiği yeterliyse
- **Fully Kiosk + Home Assistant panosu** — sadece akıllı ev/ofis panosu yeterliyse (PC verisi ve AI entegrasyonu yok)
- **spacedesk / Deskflow** — dilediğin uygulamayı gösteren gerçek ikinci ekran/klavye-fare paylaşımı istiyorsan
- **Homedroid** — telefonu sunucuya çeviren ters yönde çözüm istiyorsan (PhoneBox bilgisayarı komuta eder)

## Karar özeti
- ✅ **Kullan:** Elinde çalışır durumda eski bir Android telefon/tablet varsa ve PC istatistikleri + AI kodlama kotaları/onayları + akıllı ev kontrollerini tek dokunmatik masada görmek istiyorsan; MIT lisansı, yerellerde duran veri ve kurulum kolaylığı arayan bireysel/hobi kullanıcıysan.
- ❌ **Kullanma:** Fiziksel tuşlu donanım kararlılığı veya kurumsal destek/SLA arıyorsan; iPhone/iPad dışında tarayıcıdan kullanılacaksa; Windows'ta imzasız ajan çalıştırmak istemiyor, `~/.claude` jetonuna erişim veremiyorsan; Alpine/musl Linux hedefliyorsan ya da "tek geliştirici, çok genç proje" riskini taşımak istemiyorsan.
