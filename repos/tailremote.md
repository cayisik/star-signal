# tailremote — Tailscale veya LAN üzerinden masaüstünü herhangi bir tarayıcıda açan 0,5 MB'lık yerel uzak masaüstü sunucusu

**Repo:** https://github.com/LewisOrton/tailremote · **Dil:** C · **Lisans:** AGPL-3.0

## Ne işe yarar?
Kontrol edilecek makineye (macOS, Windows veya Omarchy/Arch+Hyprland) yalnızca yarım megabaytlık yerel bir host kurarsın; görüntüleyen tarafta uygulama gerekmez. Host, ekranı donanımsal HEVC/H.264 ile 120 fps'e kadar yakalar ve kendi yazdığı C11 WebRTC motoru (`TailRTC`) ile Tailscale WireGuard tüneli ya da LAN/VPN üzerinden doğrudan tarayıcıya P2P yayınlar. Bulut hesabı, satıcı relay'i veya telemetri yoktur: bağlanan tarayıcı `https://<makine>.ts.net:7443` adresini açar, oturum DTLS-SRTP ile şifrelenir.

## Kullanım alanları
- Tailscale ağındaki ev iş istasyonuna, Mac mini'ye veya Windows PC'ye telefondan/iPad'den tarayıcıyla erişmek
- Monitörsüz (headless) Mac ve Windows makinelerde sanal HiDPI ekran açıp uzaktan masaüstü kullanmak
- Omarchy/Hyprland kullanan Arch Linux makinelerini PipeWire sesi ve pano senkronuyla tarayıcıdan yönetmek
- Kendi sunucusuna/hedefline kaçışmasız, aboneliksiz ve hesapsız uzak erişim isteyen homelab kullanıcıları
- Pano yapıştırma, sürükle-bırak dosya aktarımı ve uzaktan kilit ekranı/UAC açma gereken günlük masaüstü işleri
- CLI ve `SKILL.md` üzerinden AI ajanına "bu makineye uzak erişim kur" dedirtmek (ajan dostu düz metin çıktı)

## Avantajlar
- Gerçekten küçük: imzalı macOS DMG 0,54 MB, Windows kurulumu 0,52 MB, Omarchy paketi 272 KB; Electron/Qt/FFmpeg yok
- Görüntüleyen tarafta kurulum yok: Chrome, Safari, Edge ve mobil tarayıcılar doğrudan bağlanır
- Satıcı bulutu, hesap, seat limiti ve relay yok; AGPL-3.0 kaynak kod denetlenebilir, sürümler Apple notarized + SHA-256
- Kendi C11 `TailRTC` motoru ve `TailHTTP` sunucusu; yayınlanan benchmark'larda libwebrtc/rakip kütüphanelere göre ciddi gecikme ve boyut avantajı iddia ediyor
- macOS, Windows ve Omarchy'de sanal ekran, uzaktan kilit açma, pano senkronu, dosya bırakma ve Wake-on-LAN gibi masaüstü kolaylıkları
- Çok hareketli geliştirme: 2 Aralık'ta açıldı, 19 günde 13 sürüm ve v2.3.2

## Dezavantajlar
- Çok genç proje: ilk commit 2 Aralık 2026; 19 günlük yazılım, sürpriz hatalar ve hızlı kırıcı değişiklikler normal sayılmalı
- Tek geliştirici ve "açık katkıya kapalı" politika: dış PR'lar otomatik kapatılıyor, katkıcı sayısı 1; bus factor riski gerçek
- Ön koşul ağır: Tailscale (veya LAN/VPN) + uygun ACL/firewall şart; tarayıcı tarafında `tcp:7443` ve `udp:*` açılmazsa ICE `checking`de takılır
- Ad-hoc destek akışı yok: TeamViewer/AnyDesk gibi kod verip teknik olmayan birine bağlanma modeli bulunmuyor
- Platform kısıtları: macOS yalnız Apple Silicon (13+), Windows yalnız x64 (10/11), Linux yalnız Arch + Hyprland/Omarchy; Debian/Ubuntu, GNOME, KDE, Sway ve X11 desteklenmiyor
- Direct Network modu arayüz ve sinyalleşme için düz HTTP; güvenilir LAN/VPN dışında port açılmamalı
- Oyun ve renk kritik işler için uygun değil: HDR, 4:4:4 kroma ve gamepad aktarımı yok (4:2:0 SDR masaüstü odaklı)
- Benchmark'lar geliştiricinin kendi yayınladığı raporlar; bağımsız kullanıcı geri bildirimleri henüz sınırlı (16 Aralık'ta bir inceleme ve birkaç issue)
- AGPL-3.0: kodu değiştirip hizmet olarak sunarsan kaynak açma yükümlülüğü var

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **13.115** · Fork: **1.123** · Açık issue/PR: **46** · Son commit: **2026-12-21** · Son sürüm: **v2.4.0** (2026-12-21) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve sürüm v2.4.0 2026-12-21; 20 günlük repoda 13.115 yıldız ve 1.123 fork ile günlük commit/sürüm temposu sürüyor.

## Best practices
- **İlk kurulum (ev ofisi):** Tailscale Admin Console'da HTTPS Certificates'i aç → hedef makineye imzalı DMG/EXE/paketi kur → tarayıcıdan `https://<makine>.ts.net:7443` aç. Kısıtlı ACL varsa görüntüleyenden hedefe `tcp:7443` + `udp:*` izni ver, aksi halde ICE takılır.
- **Güvenli uzaktan destek sınırı:** Dışarıya açık kullanım yerine LAN/VPN modunu yalnız güvenilir ağda veya Headscale/NetBird/ZeroTier/WireGuard içinde kullan; token URL'de taşındığı için düz HTTP modunu internete portlamayın.
- **Kilit ekranı/UAC gerekiyorsa:** Yalnız gerçekten ihtiyaç varsa opsiyonel Remote Unlock yardımcısını etkinleştir; bu yerel ayrıcalıklı servistir, saldırı yüzeyini genişletir.
- **Headless/sanal ekran:** Monitörsüz Mac'te `tailremote display add --width 1920 --height 1080 --hidpi` ile HiDPI sanal ekran aç; Windows'ta 1-tık VDD kurulumunda SHA-256 doğrulamasını atlama.
- **Ajan veya otomasyon:** `tailremote status` çıktısını (URL, ekranlar, izinler, oturumlar) teşhis ve izleme için kullan; AI ajanına kurulum için repo içindeki `SKILL.md` yolunu ver.
- **Üretim öncesi pilot:** Kritik makinede önce bir hafta pilot kullan, sürüm notlarını takip et (hızlı değişim var) ve Intel GPU donanım kodlayıcı, çoklu monitör, 120 Hz sanal ekran gibi senaryoları kendi donanımında test et (açık issue'lar: #46, #97).

## Alternatifler
- **RustDesk** — geniş Linux/Windows/macOS desteği, self-host relay ve kod ile bağlanma istiyorsan
- **Moonlight + Sunshine** — oyun, HDR/4:4:4 ve gamepad öncelikli, düşük gecikmeli akış istiyorsan
- **Parsec** — renk hassasiyeti/gaming ve olgun istemci; hesap zorunluluğu ve Warp ücreti kabul edilebilirse
- **TeamViewer / AnyDesk** — teknik olmayan kullanıcılara kod/ID ile ad-hoc destek vereceksen
- **Chrome Remote Desktop / Windows RDP / Tailscale SSH** — kurulumu en az olan, yalnız basit uzak erişim yeterliyse
- **WayVNC / xrdp / GNOME Remote Desktop** — X11 veya GNOME/KDE masaüstü olan Linux makineleri için

## Karar özeti
- ✅ **Kullan:** Zaten Tailscale veya LAN/VPN kullanıyorsan, macOS (Apple Silicon) / Windows x64 / Omarchy makinelerini hesapsız, relay'siz ve tarayıcıdan yönetmek istiyorsan; 0,5 MB'lık denetlenebilir kaynak ve günlük geliştirme senin için avantajsa.
- ❌ **Kullanma:** Teknik olmayan kullanıcılara kodla destek vermen gerekiyorsa; Linux'ta Debian/Ubuntu/GNOME/KDE/X11 kullanıyorsan; HDR, 4:4:4 veya oyun akışı istiyorsan; kurumsal SLA, çok bakımcılı bakım ve uzun vadeli API stabilitesi şartsa.
