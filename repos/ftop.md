# ftop — Apple Silicon Mac'ler için tek bir yüzen "cam panel" sistem monitörü

**Repo:** https://github.com/Nongfsq/ftop · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Apple Silicon Mac'ler için native bir sistem monitörü: masaüstünde istediğin yere bırakabileceğin, kenarından sürükleyip istediğin boyuta getirebileceğin tek bir cam panel. Çekirdek kullanımı/frekansı, bellek (doluluk, sıkıştırma, swap, pressure), ağ hızı, GPU (kullanım, frekans, VRAM, watt; hover'da sıcaklık), toplam güç, sıcaklık ve en yoğun uygulamaları gösterir. Terminalde sürekli açık tuttuğun `btop`/`top` sekmesinin yerini almayı hedefliyor: "yerel model çalışırken, agent derlerken bir bakışta kim ne yiyor?" sorusuna cevap.

## Kullanım alanları
- Yerel LLM / uzun build / agent çalıştırırken kaynak takibi (özellikle GPU watt + termal)
- Menü çubuğunda tek rakam (CPU/bellek/GPU/indirme/yükleme/güç) + tıklayınca panel açma
- "Hangi uygulama CPU yiyor?" anlık bakışı; helper süreçler app altında toplanmış
- Pencerelerin arasına sığdırma: her boyutta otomatik layout (menü çubuğu genişliğine kadar küçülür)
- Sürekli açık hafif monitör: gizliyken ~%0 CPU
- Konfigürasyon: `~/.config/ftop/config.json5` (yorumlu JSON) + ayarlar paneli iki yönlü senkron

## Avantajlar
- "Her boyutta çalışır" gerçekten çözülmüş: kenardan çek, layout otomatik seçilir; büyük pencere daha fazla içerik gösterir, yazı büyümez
- Maliyet gerçekten düşük: küçük/orta panelde tek çekirdeğin %0,8'i altında CPU, 30MB altı RAM; gizli/örtülüyken %0,0-0,1
- Okunabilirlik tasarımı: rozet + renk dili, neredeyse metinsiz; animasyonlar ölçüme yumuşak eşlik eder (sıçrama yok)
- Dürüstlük ilkesi: donanımın vermediği değer "0" değil "kullanılamaz" gösterilir; `ftop doctor` hangi okumanın neden yok olduğunu söyler
- Olgun mühendislik izi: btop'tan başlayıp sıfırdan yeniden yazılmış; `scripts/check.sh` kapısı (format + warningsiz build + test); 0.2.6'dan beri Developer ID imzalı + Apple notarize; güncelleme aynı imzalayıcıdan gelme şartına bağlı
- Dağıtım kanalları: GitHub release, MacPorts (`sudo port install ftop`), kaynaktan derleme

## Dezavantajlar
- Yalnızca Apple Silicon + macOS 15+; Intel Mac'ler kullanamaz
- Per-core frekans ve sıcaklık özel (private) macOS API'lerinden (IOReport, HID sensör servisleri) geliyor — macOS güncellemesiyle bozulabilir; bu yüzden Mac App Store'a giremez
- Tarihçe yok, disk paneli yok (bilinçli tasarım): "ne oldu" değil "şu an ne oluyor" aracı
- Genç proje: 6 Ekim 2026'da oluşturuldu (≈9 günlük), v0.x, tek geliştirici; dış PR kabul edilmiyor (geliştirme kapalı, yalnız issue)
- Sistem süreçleri için `sudo ftop grant` gerekir: uygulama içinde bir helper setuid root yapılır (kaynağı açık ve küçük ama izin verirken bunu bilmek gerekir)
- Arayüz yalnızca İngilizce + Çince; otomatik güncelleme varsayılan açık (kapatılabilir)

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **456** · Fork: **29** · Açık issue/PR: **0** · Son push: 2026-11-14 · Son sürüm: **v0.2.11** (2026-11-11)
- Son commit: 14 Eki 2026 (dün) · Yıldız: ~276 · Fork: ~14 · Açık issue: 0 · Açık PR: 0
- Son sürüm: v0.2.6 (14 Eki 2026; imzalı + notarize) · 42 commit · 6 Eki 2026'da oluşturuldu (≈9 günlük, 9 günde 8 release)
- Değerlendirme: **çok aktif ama çok genç** (hızlı iterasyon + net dokümantasyon; tek geliştirici ve kapalı geliştirme modeli riski)

## Best practices
- **Senaryo:** Yerel model/agent çalıştırırken izleme → **Nasıl kullanılır:** Paneli köşeye pinle (üst kenar → pin); GPU satırında watt + hover sıcaklık ile termal throttle'ı takip et; iş bitince `ftop toggle` ile gizle (gizliyken neredeyse sıfır maliyet)
- **Senaryo:** Menü çubuğu minimalizmi → **Nasıl kullanılır:** More → Menu Bar'dan tek okuma seç (ör. güç); panel kapalıyken menüdeki rakam güncellenmeye devam eder, tıklayınca panel açılır
- **Senaryo:** Tam süreç listesi → **Nasıl kullanılır:** `sudo ftop grant` ile sistem süreçlerini aç (WindowServer vb.); önce `Sources/ftop-helper/main.swift` kaynağını oku — argüman almaz, ortam değişkeni okumaz, dosya yazmaz, yalnız süreç tablosunu basar; sonra `ftop doctor` ile doğrula
- **Senaryo:** Kurumsal/sıkı ortam → **Nasıl kullanılır:** More → Updates'te "Never check" seç (ftop hiç ağa çıkmaz) veya "Tell me" ile onaylı güncelleme; sürümü notarize release zip'iyle elle kur
- **Senaryo:** Konfigürasyon yönetimi → **Nasıl kullanılır:** Ayarları `~/.config/ftop/config.json5` üzerinden dotfiles'a al (yorumlu JSON); ayarlar paneli ve dosya iki yönlü senkron çalışır

## Alternatifler
- **Activity Monitor (yerleşik)** — ücretsiz ve kapsamlı; yüzen panel/estetik istemiyorsan yeterli
- **btop / htop (terminal)** — çapraz platform, tarihçe grafikleri ve daha fazla detay; terminalde kalmayı seviyorsan
- **mactop (Go)** — Apple Silicon terminal monitörü; ANE/SoC gücü gibi ek metrikler; ama terminal ve yüksek CPU tüketimi şikayetleri var
- **Stats (exelban/stats, açık kaynak)** — menü çubuğu odaklı, çok daha fazla metrik/eklenti; menü çubuğu çözümü arıyorsan ve panele ihtiyacın yoksa
- **iStat Menus (ticari)** — sensör/fan/disk dahil en geniş set; ücretli ve kapsamlı paket istiyorsan

## Karar özeti
- ✅ **Kullan:** Apple Silicon Mac'in varsa ve yerel model/build sırasında "kim ne yiyor" bakışını masaüstünde tutmak istiyorsan; hafiflik ve estetik öncelikliyse; menü çubuğu + panel kombinasyonu arıyorsan; erken benimseyiciysen
- ❌ **Kullanma:** Intel Mac'teysen veya macOS 15 altındaysan; tarihçe grafikleri/disk paneli gerekiyorsa (tasarım gereği yok); `sudo` ile setuid helper izni vermek istemiyorsan (süreç listesi kısıtlı kalır); kapalı geliştirme (dış PR yok) ve tek geliştirici riskini istemiyorsan; Mac App Store'dan kurulum şartsa
