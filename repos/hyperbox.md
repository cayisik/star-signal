# hyperbox — Rust ve Qt Quick ile yazılmış, tarayıcı kullanmadan GPU'da posta çizen yerel öncelikli hızlı e-posta istemcisi

**Repo:** https://github.com/daedlock/hyperbox · **Dil:** Rust · **Lisans:** GPL-3.0

## Ne işe yarar?
Hyperbox, Linux, macOS ve Windows için Rust ile yazılmış ücretsiz ve açık kaynak bir e-posta istemcisidir; her hesabı tek sakin pencerede toplar, yanında takvim ve rezervasyon bağlantıları sunar. Posta tarayıcı motoruyla (Chromium/WebKit/Gecko) değil, litehtml ile çizilip GPU'da gösterilir; tıklamadan açık postaya 17 ms gibi bir süre iddia eder ve çevrimdışı çalışır — posta bilgisayarınızda kalır. Her işlem önce yerelde uygulanır sonra sunucuya gider, Z ile geri alınır.

## Kullanım alanları
- Çok hesap tek gelen kutusu: Gmail, Outlook, Fastmail, iCloud, Proton ve herhangi bir IMAP/JMAP sunucusu, her birine ayrı renk ve Birleşik Gelen Kutusu
- Yerel tam metin arama: yazdığınız her tuşta tüm postalarınız üzerinde bilgisayarınızda arama; çevrimdışı okuma, yazma ve arama
- Takvim ve rezervasyon: Google, Microsoft 365 ve CalDAV takvimleri tek hafta görünümünde; insanların boş zamanınızı ayırabileceği tek bağlantı
- Klavye odaklı akış: Ctrl+K komut paleti, ? ile tüm kısayollar; J/K gezinme, E arşiv, C yazma gibi her eylemin bir tuşu
- Ajan erişimi denetimle: Claude Code, Codex ve Cursor için yerleşik MCP sunucusu; hesap başına ve geri alma (Undo) ile sınırlı erişim
- Masaüstüne uyum: masaüstü vurgu rengi, 10 tema ve üç düzen, Wayland'da yerli, Linux/Windows'ta tepsi simgesi, macOS'ta menü çubuğu öğesi

## Avantajlar
- Tarayıcısız yerli hız: HTML posta GPU'da çizilir, tıklama-açık posta 17Yapıcı ms; her eylemin bir tuşu ve komut paletiyle Superhuman tarzı akış, ücretsiz ve GPL
- Yerel öncelikli ve geri alınabilir: her eylem önce bilgisayarda değişir, sunucu sonra güncellenir; Z ile tek tuşla geri alma, posta bilgisayarınızda kalır
- Gizlilik tasarımı: postada betik yok, uzak resimler siz izin verene dek engelli, belirteçler sistem anahtar halkasında (keyring — anahtarlık); kullanım verisi gönderilirse bile adres/konu/metin asla gitmez ve `DO_NOT_TRACK=1` ile tamamen kapanır
- Platform ve tema genişliği: Linux, macOS ve Windows'ta yerli uygulama; masaüstü vurgu rengini izleyen açık/koyu görünüm, 10 tema, Native Wayland
- Geniş sağlayıcı desteği: adresi yazınca sunucuların bulunması, özel alan adlarında DNS kaydı, JMAP varsa tek bağlantıyla okuma/gönderme/push (IMAP yoklamasız)
- Kendi kendini güncelleme ve belge disiplini: kurulum betikleri her adım için ayrı, ADR (mimari karar) kayıtları ve karşılaştırma tablosu güncel tutuluyor

## Dezavantajlar
- Çok yeni ve tek geliştiricili: 29 Kasım 2026'da açıldı, v0.1.84'e ulaştı; yazar "tek başıma ve Claude Code ajanlarıyla" yapıyorum diyor — 19 katkıcıya rağmen tempo bir kişiye bağlı, 147 açık issue birikiyor
- Gmail girişi denetim bekliyor: Google'ın CASA güvenlik denetimi sürüyor; geçene dek 100 kişi sınırına takılmamak için Gmail/Google Workspace hesapları uygulama parolasıyla bağlanır, Google ile giriş askıda
- İmzasız dağıtım uyarıları: macOS'ta imzalı ama notarize değil ("Open Anyway" gerekir), Windows'ta code signing sertifikası henüz yok ("More info → Run anyway"); ilk açılış her iki tarafta da sürtünme yaratır
- Kısmi platform olgunluğu: Linux aarch64 ve Windows ARM64 "beta ve gerçek cihazda denenmemiş"; Windows 10 1903 öncesi, eski glibc ve dağıtım dışı kurulum yolları sorun çıkarabilir
- GPL-3.0 bulaşıcılığı: değiştirip dağıtan kaynak açmak zorunda; kapalı ürüne gömmek isteyenler için engel
- Kullanım verisi varsayılanı açık tartışmalı: anonim kullanım verisi (sürüm, işletim sistemi, özellik sayımları, çökme türleri) varsayılan gönderilir; kapatmak için ayarı bulmak gerekir — DO_NOT_TRACK yolu belgelenmiş ama varsayılan açık

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **2462** · Fork: **121** · Açık issue: **147** · Son commit: [2026-12-27](https://github.com/daedlock/hyperbox/commit/bc1cdcfae06dee475197ee38f46a7f4b2ab4809a) · Son sürüm: [v0.1.84](https://github.com/daedlock/hyperbox/releases/tag/v0.1.84) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/daedlock/hyperbox)
- Değerlendirme (2026-12-27): **aktif ama çok genç** — bir ayda v0.1.84 ve 19 katkıcı; tek geliştirici temposu ve 147 açık issue olgunluk için izlenmesi gereken iki sinyal.

## Best practices
- **Senaryo:** İlk kurulum ve hesap bağlama → **Nasıl kullanılır:** Adresi yazın, Hyperbox sunucuları bulsun; Gmail'de CASA denetimi bitene dek uygulama parolasını kullanın, Proton'da Bridge parolasını girin; ilk açılışta işletim sistemi uyarısını bir kez aşın (macOS: Settings › Privacy & Security › Open Anyway)
- **Senaryo:** Klavye akışına alışma → **Nasıl kullanılır:** ? tuşuyla tüm kısayolları açın, Ctrl+K komut paletinden başlayın; Superhuman/Gmail/Thunderbird hazır kümelerinden birini seçip zamanla kendi tuşlarınızı ekleyin, her eylemi Z ile geri almayı öğrenin
- **Senaryo:** Gizlilik ayarı → **Nasıl kullanılır:** Settings › General › Send anonymous usage data'yı ilk gün kapatın ya da `DO_NOT_TRACK=1` ile başlatın; uzak resimleri yalnızca güvendiğiniz gönderenlerde açın, belirteçleri sistem anahtar halkasında tutun
- **Senaryo:** Ajan erişimini sınırlama → **Nasıl kullanılır:** MCP sunucusunu yalnızca ihtiyaç duyduğunuz hesaplara açın, erişimi hesap başına ayırın; ajan eylemlerinde geri alma yolunu hazır tutun
- **Senaryo:** Geri alma refleksi → **Nasıl kullanılır:** Yanlışlıkla arşive taşıdığınız iletiyi beklemeden Z ile geri getirin; "yerelde önce, sunucuda sonra" modelinde hataların çoğu sunucuya gitmeden düzelir

## Alternatifler
- **Thunderbird** — olgun, çok platformlu ve eklenti ekosistemi geniş bir posta istemcisi istiyorsan; Gecko tabanlı, Hyperbox'ın tarayıcısız hızı ve yerleşik rezervasyon bağlantısı yok
- **Mailspring** — tanıdık Electron deneyimi ve üç platform birlikteliği istiyorsan; Chromium içinde çalışır, çevrimdışı yerel öncelikli model Hyperbox gibi değil
- **Flectar Mail** — tarayıcısız ve yerli bir diğer seçenek istiyorsan; Blitz/Slint tabanlı, Hyperbox'ın takvim+rezervasyon bütünlüğü yok
- **Superhuman** — ücretli hız ve kısayol deneyimi şartsa; kapalı, pahalı ve sunucu bileşenleri var — Hyperbox ücretsiz, GPL ve posta cihazınızda

## Karar özeti
- ✅ **Kullan:** Tarayıcısız hız, yerel öncelikli posta ve tek tuş akışı istiyorsan; Linux/macOS/Windows'ta birden çok hesabı tek pencerede, takvim ve rezervasyon bağlantısıyla yöneteceksen; ve klavye kısayollarına yatırım yapacaksan.
- ❌ **Kullanma:** İmzasız/noterliksiz dağıtım uyarılarını göze alamıyorsan; Gmail'de Google ile girişi CASA denetimi bitmeden zorunlu tutuyorsan; ARM64'te gerçek cihaz testi bekliyorsan; ya da tek geliştiricili v0.1.x'i kritik posta akışına sokacaksan.
