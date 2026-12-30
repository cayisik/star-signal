# misterdownloadmanager — IDM benzeri arayüzle çalışan, Rust ile sıfırdan yazılmış açık kaynak indirme yöneticisi

**Repo:** https://github.com/anefzaoui/misterdownloadmanager · **Dil:** Rust · **Lisans:** GPL-3.0

## Ne işe yarar?
Mister Download Manager (MDM), Internet Download Manager'ın (IDM) pencere düzenini seven kullanıcılar için sıfırdan Rust ve egui ile yazılmış ücretsiz bir indirme yöneticisidir. Dosyayı birden çok bağlantıya bölerek indirir, kesintiden sonra kaldığı yerden devam eder; tarayıcı eklentisiyle indirmeleri yakalar. Aynı uygulamada yt-dlp/ffmpeg ile video ve galeri indirme, BitTorrent/magnet, deneysel debrid hesabı desteği, zamanlayıcılı kuyruklar, CLI, MCP sunucusu ve Android uygulaması da bulunur.

**Kurulum notu.** [Cargo.toml](https://github.com/anefzaoui/misterdownloadmanager/blob/d891c222688a5488372048307d20342723438534/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Rust 1.98`. Bağımlılık bildiriminde `mdm-adblock`, `mdm-aria2`, `mdm-cli`, `mdm-cnl` ve `mdm-crash` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/anefzaoui/misterdownloadmanager/tree/d891c222688a5488372048307d20342723438534) GitHub tarafından listelenen 4441 dosyanın 34 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `crates/` (1848), `website/` (714) ve `docs/` (492). `crates/` altında en sık görülen uzantıların dağılımı 737 `.png`, 473 `.rs` ve 451 `.svg`. Test adlandırmasına uyan 144 kaynak dosyası arasında [tools/ffmpeg/test.py](https://github.com/anefzaoui/misterdownloadmanager/blob/d891c222688a5488372048307d20342723438534/tools/ffmpeg/test.py) ve [tools/extension/test.mjs](https://github.com/anefzaoui/misterdownloadmanager/blob/d891c222688a5488372048307d20342723438534/tools/extension/test.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 27 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/anefzaoui/misterdownloadmanager/blob/d891c222688a5488372048307d20342723438534/.github/workflows/ci.yml) ve [.github/workflows/docs.yml](https://github.com/anefzaoui/misterdownloadmanager/blob/d891c222688a5488372048307d20342723438534/.github/workflows/docs.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Windows, Linux veya macOS'ta IDM tarzı ücretsiz bir indirme yöneticisi aramak
- Büyük dosyaları (ISO, model, arşiv) bağlantı bölerek ve kuyruklayarak indirmek
- YouTube ve benzeri sitelerden kalite/altyazı seçerek video indirmek (yt-dlp + gömülü ffmpeg)
- Torrent/magnet dosyalarını seçili dosyalarla ve önceliklendirerek indirmek, izlemek
- Chrome/Firefox/Edge/Brave eklentisiyle tarayıcı indirmelerini otomatik yakalamak
- Sunucu/NAS üzerinde penceresiz çalıştırmak; CLI, aria2 RPC veya MCP ile betik ve AI ajanlarından indirme başlatmak

## Avantajlar
- Ücretsiz ve açık kaynak (GPL-3.0); reklam, deneme süresi veya hesap yok
- Geniş özellik yelpazesi: segmentli indirme, devam ettirme, ayna adresler, site kuralları, bağlantı yakalayıcı, kategoriler, zamanlayıcı, mini mod, temalar, 87 dil
- Video/arşiv/torrent/debrid tek uygulamada; tarayıcı eklentileri mağazalarda yayında
- Otomasyona açık: başsız CLI, yerel API, aria2 JSON-RPC uyumu ve AI asistanları için MCP sunucusu
- Platform kapsamı geniş: Windows (x64/ARM64/32-bit, Win7 SP1), Linux (deb/rpm/AppImage), macOS, Android APK, Docker/headless
- Çok canlı gelişim: açılışından ~7 haftada v0.6.1'e ulaştı

## Dezavantajlar
- Proje çok genç (29 Ekim 2026'da açıldı); v0.6.x hâlâ erken sürüm, özellikler ve dosya formatları değişebilir
- Kararlılık riski: 109 açık issue; topluluk raporlarında Windows'ta pencere donması, GPU/sürücü kaynaklı çizim hataları ve başlatma sorunları öne çıkıyor
- Windows kurulumları henüz kod imzalı değil: SmartScreen uyarısı ("More info → Run anyway") ve antivirüs yanlış pozitifleri (ör. Kaspersky konusu) görülebiliyor
- macOS yapıları test edilmemiş/deneysel; Linux'ta ekran okuyucu (Orca) ve Flatpak tarayıcı entegrasyonu henüz yok
- README'deki "IDM'den 5× hızlı" tablosu aynı makinedeki yerel test sunucusuyla yapılmış; bağımsız testte gerçek bağlantıda kazanç sunucuya göre değişti, hatta bazen Chrome daha hızlı çıktı
- 87 dilin çevirileri çoğunlukla makine çevirisi; GPL-3.0 türev çalışmalarda copyleft yükümlülüğü getirir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **26.403** · Fork: **2.174** · Açık issue/PR: **83** · Son commit: **2026-12-22** · Son sürüm: **v0.6.1** (2026-12-20) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-22 ve son sürüm v0.6.1 (2026-12-20); 26,4 bin yıldız ve 83 açık issue/PR ile hızlı büyüme sürüyor.

## Best practices
- **IDM'den geçiş:** Önce `winget install AhmedNefzaoui.MisterDownloadManager` (veya sürüm sayfasından `-setup.exe`) kur; tarayıcı eklentisini mağazadan ekle; indirme kategorilerini ve kuyruğu eski düzenine göre ayarla. Büyük dosyalarda bağlantı sayısını 8'de bırak — bağımsız test 16 bağlantının daha yavaş olduğunu göstermiş.
- **Video indirme:** Eklentideki video butonu veya uygulamada "Add URL"; kalite/altyazı seç. Üyelik gerektiren siteler için tarayıcı çerezini içe aktar ya da `cookies.txt` kullan (dosyalar bilgisayardan çıkmaz).
- **Kurumsal/otomasyon:** Sunucuda Docker veya `--headless` çalıştır; betiklerden `misterdownloadmanager-cli` ya da mevcut aria2 betiklerini bozmadan aria2 RPC yüzünden bağla. AI ajanları için `misterdownloadmanager-mcp` sunucusunu kaydet.
- **Önce pilot:** Yeni sürümlerde penceresi donma/çizim hatası yaşarsan `View → Draw with → Software` dene; kararlılık kritikse sürüm notlarını okuyup 1-2 hafta gecikmeli güncelle (0.6.1, 0.6.0'da bildirilen ciddi hataları düzeltti).
- **Veri güvenliği:** Eklentiyi yalnızca gerçekten ihtiyaç duyduğun tarayıcılarda etkinleştir; kurulumun yönetici yetkisi ve yerel port/arp uçlarını kullandığını unutma. Antivirüs uyarısında dosyayı sitedeki "safety" sayfasındaki imza kontrolüyle doğrula.

**Uygulama örneği.** Kendi sunucunuzdaki örnek dosyanın indirmesini yarıda durdurun. Devam ettirmeden önce sunucudaki sürümü değiştirin. Sonuçta farklı sürümlerin parçalarının karışmadığını kaynakla karşılaştırın. Tamamlandı bildirimi tek başına bütünlük denetimi sağlamaz.

İlgili kaynak — [CONVENTIONS.md](https://github.com/anefzaoui/misterdownloadmanager/blob/d891c222688a5488372048307d20342723438534/CONVENTIONS.md).

## Alternatifler
- **IDM / Free Download Manager / Motrix** — olgun, yıllardır stabil bir indirme yöneticisi ister ve deneysel sürüme risk almak istemiyorsan (IDM ücretli; FDM/Motrix ücretsiz)
- **JDownloader 2** — dosya barındırma siteleri ve debrid/toplama (link grab) ağırlıklı ihtiyaçlarda
- **aria2 / AriaNg** — salt sunucu/CLI tabanlı, hafif ve kanıtlanmış segmentli indirme isteniyorsa
- **qBittorrent / Transmission** — yalnızca torrent öncelikliyse
- **yt-dlp CLI** — sadece video/galeri indirme yeterliyse, GUI'ye gerek yoksa
- **AB Download Manager / Motrix** — açık kaynak, daha olgun ve sade bir IDM alternatifi isteniyorsa

## Karar özeti
- ✅ **Kullan:** IDM benzeri ücretsiz, açık kaynak ve özellik dolu bir indirme yöneticisi arıyorsan; video + torrent + tarayıcı yakalamayı tek uygulamada istiyorsan; CLI/MCP/aria2 RPC ile otomasyon planlıyorsan ve erken sürüm riskini bilerek pilot kullanacaksan.
- ❌ **Kullanma:** Kararlılık ve kod imzalı kurulum senin için şartsa; macOS veya Linux'ta sorunsuz ekran okuyucu/Flatpak entegrasyonu gerekiyorsa; antivirüs uyarılarının olamayacağı kurumsal ortamdaysan; kanıtlanmış, yıllardır olgun bir araç dışına çıkmak istemiyorsan.
