# Omarchy — Arch + Hyprland + Quickshell tabanlı, görsel odaklı ve ajan dostu Linux dağıtımı

**Repo:** https://github.com/omacom/omarchy · **Dil:** Shell + QML (+ Python/JS/Lua) · **Lisans:** MIT

## Ne işe yarar?
DHH'nin "omakase" Linux dağıtımı: Arch tabanlı, Hyprland tiling pencereleri ve Quickshell tabanlı tek bir masaüstü kabuğu (bar, menü, bildirimler, kilit ekranı) üzerine kurulu, kurulumdan sonra üretken olmaya hazır bir sistem. Neovim'den Chromium'a, Obsidian'dan LibreOffice'e, kendi uygulamaları Hype/Monologue'a kadar seçilmiş bir setle geliyor; temalar, 50 dil ve 5 giriş yöntemi, ISO'dan tam disk veya boş alana kurulum, varsayılan LUKS şifreleme, snapshot/geri dönüş ve dört güncelleme kanalı var. 4.5 ile **floating workspace + dock** (geleneksel masaüstü modu) ve **Apple Silicon Mac'e yerel kurulum** (pre-release) eklendi; ajan paneli 20+ kodlama ajanını tek yerden yönetiyor.

## Kullanım alanları
- Linux'ta günlük sürücü olarak: geliştirme, yazım, ofis, medya ve oyun.
- Eski Intel Mac'e yeni hayat (macOS silinir) veya Apple Silicon'da macOS'un yanına ikinci işletim sistemi.
- Hyprland/Wayland ve tiling öğrenmek; hazır, tutarlı bir başlangıç istemek.
- Tema/estetik odaklı masaüstü; 50 dil ve CJK/Korece giriş yöntemleri.
- Ajan çağı iş akışı: Claude Code/Codex/DSH/OpenCode vb. için panel, kullanım ölçerleri ve varsayılan ajan.
- VM'de (Parallels/VirtualBox/VMware) deneme; Steam Deck'te deckarchy; NixOS'a topluluk portu.

## Avantajlar
- **Bütünlüklü ve güzel masaüstü:** tek Quickshell süreci; bar, menü, OSD, kilit ekranı aynı temayı paylaşıyor; her widget sol/sağ/orta tık ve scroll ile çalışıyor. 4.5'in dock'lu floating modu macOS/Windows'tan gelenler için yumuşak geçiş.
- **Hızlı ve güvenli kurulum:** ISO ile tam disk veya boş alana kurulum, varsayılan LUKS, BitLocker kapatma uyarısı, unattended kurulum, Intel Mac için otomatik Wi-Fi/T2 düzeltmeleri.
- **Güncelleme disiplini:** stable/RC/edge/dev kanalları, migration'lar, kernel seçimi, fwupd firmware, snapshot'tan geri dönüş; stable mirror bir ay geriden geliyor.
- **Güvenlik varsayılanları:** LUKS, UFW firewall (Docker dahil), SSH kapalı, AUR minimum, imzalı ISO/paketler; "passwordless sudo" zaman sınırlı ve görünür.
- **Ajan dostu:** 20+ ajanın kurulumu, varsayılan ajan, kullanım/limit paneli, tema senkronu, `omarchy agent prompt`, uygulama üretme skill'i.
- **Aktif ve büyük topluluk:** 7.600 commit, 446 katkıcı, 72 sürüm; 4.5'te 12 haftada 740 PR/180 katkıcı. MIT, manual repoda, 50 dil.
- **Geniş yazılım seti:** Neovim, tmux, tarayıcılar, ofis, TUI/GUI araçları, Steam/RetroArch/Lutris, Windows VM, PDF doldurma.

## Dezavantajlar
- **Apple Silicon kurulumu pre-release:** yerel Mac installer'ın tüm sürümleri GitHub pre-release; stable Mac kataloğu yok, varsayılan **rc** kanal. macOS 15+, yönetici parolası, yedek ve disk bölümleme değişikliği şart; macOS kabuğu küçültülür, boot policy değişir. **M4 ve sonrası desteklenmiyor** (M1/M2/M3 + MacBook Neo; M3 Ultra Mac Studio da yok). İlk açılış parolası şifreleme anahtarı; **kurtarma anahtarı yok**.
- **Donanım matrisi:** Intel Mac'lerde bile bilinen sorunlar var (siyah ekran, T2 güç kesintisi, Broadcom Wi-Fi/Bluetooth çakışması, harici ekran); listede olmayan kartlar/çekirdekler sorun çıkarabilir.
- **Secure Boot/TPM kapatma:** kurulum için gerekli; platform bütünlüğü korumasından feragat anlamına gelir. LUKS ve firewall bunu kısmen dengeler.
- **Ajanlara geniş yetki:** ajan başlatıcıları varsayılan olarak "sormadan devam" modunda çalışıyor; passwordless sudo açıksa kullanıcı adına root işlem yapılabilir. README bunu açıkça risk olarak yazıyor — üretim/parasal işlerde dikkat.
- **Omakase ve Arch:** az seçim, Hyprland/Wayland öğrenme eğrisi, rolling update ve migration'lar; `pacman -Syu` doğrudan engelleniyor. X11 uygulamaları ve bazı donanım/oyun istisnaları sorun çıkarabilir.
- **Devasa kuyruk:** 2.527 açık issue, 3.558 açık PR; destek Discord merkezli. Bir sorunun ele alınması zaman alabilir; issue kalitesi karışık (donanım istekleri, regresyonlar).
- **Tek proje/vizyon bağımlılığı:** DHH ve çekirdek ekibe bağlı; ticari destek/SLA yok. Cloudflare/CDN ve kendi mirror'ı operasyonel bağımlılık.
- **Repo boyutu ve katkı maliyeti:** ~1,25 GB ağırlıklı repo; kaynak katkısı için Quickshell/QML/Arch bilgisi gerekir.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **48.025** · Fork: **6.428** · Açık issue/PR: **7.506** · Son push: 2026-12-03 · Son sürüm: **v4.5.0** (2026-11-05)
- Son commit: **5 Kasım 2026** · Yıldız: **46.274** · Fork: 5.874 · Açık issue: **2.527** · Açık PR: **3.558** (birleşmiş: 1.966)
- Son sürüm: **v4.5.0 (5 Kasım 2026)**, toplam 72 sürüm · 7.600 commit · 446 katkıcı · ~1,25 GB repo · 1 Haziran 2025'te açıldı
- Değerlendirme: **çok aktif ve olgun** — sürüm/test/CI disiplini var; ancak issue+PR yükü bakım kapasitesinin çok üzerinde ve Mac tarafı hâlâ pre-release.

## Best practices
- **Senaryo:** Apple Silicon Mac'te denemek → **Nasıl kullanılır:** Önce `omarchy-mac-installer` deposundaki `scripts/supported-models.json` ile modelinizi kontrol edin (M4+ desteklenmiyor); yedek alın, macOS 15+, boş alan ve güç/şebeke hazır olsun. Kurulum pre-release/rc; kurtarma anahtarı olmadığını bilerek ilerleyin.
- **Senaryo:** Intel Mac → **Nasıl kullanılır:** macOS tamamen silinecek; Time Machine yedeği alın, Secure Boot'u kapatın, USB'den kurun; Wi-Fi/T2/ses/uyku sınırlarını manual 44'ten okuyun.
- **Senaryo:** Normal PC/laptop → **Nasıl kullanılır:** Önce VM'de (VirtualBox/VMware/Parallels) dene; Wi-Fi, GPU, parmak izi, uyku uyumluluğunu kontrol et; Secure Boot/TPM kapat, LUKS parolasını sakla, BitLocker'lı Windows varsa önce kapat.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Stable kanalda kalın, `omarchy update` kullanın (doğrudan `pacman -Syu` yok), güncelleme öncesi snapshot'a güvenin; kurtarma USB'si bulundurun.
- **Senaryo:** Ajan güvenliği → **Nasıl kullanılır:** `passwordless sudo`u kapalı veya 15 dk gibi kısa süreli tutun; ajanları güvenilmeyen depolarda "sormadan devam" modunda başlatmayın; API anahtarlarını ayrı profilde tutun.
- **Senaryo:** Özelleştirme → **Nasıl kullanılır:** Temaları `omarchy theme`/manual 06, hotkey'leri manual 07'den öğrenin; Lua/Hyprland config'e küçük dokunuşlarla başlayın; omakase dışına çıkacaksanız Arch bilgisi gerekir.
- **Senaryo:** Sorun bildirimi → **Nasıl kullanılır:** Önce issue/Discord'da arayın; donanım bilgisiyle (model, çekirdek, `omarchy` sürümü) ve `omarchy` loglarıyla bildirin.

## Alternatifler
- **macOS'ta kalmak** — Apple Silicon'da en az sürtünme; Linux deneyimi için VM.
- **Asahi Linux** — Apple Silicon'da saf Linux; Omarchy'nin masaüstü katmanı yok.
- **Arch + Hyprland (elle/archinstall)** — tam kontrol, omakase yok; çok daha fazla kurulum işi.
- **CachyOS / EndeavourOS** — Arch tabanlı, daha kolay kurulum; hazır masaüstü/tema seti yok.
- **NixOS + omarchy-nix portu** — deklaratif ve geri alınabilir; Omarchy'nin birebir kopyası değil.
- **Fedora/Ubuntu (GNOME/KDE)** — daha geniş donanım/destek, daha az estetik ve tiling.
- **Pop!_OS / Windows + WSL** — daha tanıdık; Hyprland/Quickshell deneyimi yok.
- **Steam Deck + deckarchy** — oyun odaklı taşınabilir varyant.

## Karar özeti
- ✅ **Kullan:** Linux'ta estetik, tutarlı ve hazır bir günlük sürücü istiyorsan; Hyprland/Arch öğrenmeye hevesliysen; Intel Mac'i değerlendirmek veya M1–M3 Mac'te macOS yanında denemek istiyorsan (pre-release riskini kabul ederek); ajan çağı araçlarını tek panelde istiyorsan.
- ❌ **Kullanma:** M4 veya sonrası bir Mac'teysen (destek yok); tek makineni riske atamıyorsan/yedek almayacaksan; Secure Boot'u kapatmak istemiyorsan; kurumsal destek/SLA ve uzun vadeli tek sağlayıcı garantisi arıyorsan; tiling/Wayland öğrenmeye vaktin yoksa; ajanlara geniş otonomi vermek istemiyorsan.
