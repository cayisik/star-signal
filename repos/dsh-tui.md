# dsh-TUI — DSH oturumlarını terminalde çalıştıran tam donanımlı TUI

**Repo:** https://github.com/ccch1mneyyy/dsh-TUI · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DeepSeek Harness (DSH) oturumlarını tarayıcı yerine terminalde çalıştıran React/Ink tabanlı bir arayüz. Aynı oturum deposunu, araçları ve izinleri kullanıyor; üstüne fare seçimi, görsel önizleme, Mermaid/LaTeX çizimi, zaman çizelgesi, oturum yöneticisi ve canlı bağlam çubuğu ekliyor. v0.15.0'dan beri yalnızca profile takılan bir eklenti değil, kendi giriş noktası olan bir uygulama; DSH çekirdeğini süreç içinde birinci taraf arka uç olarak yüklüyor ve kaldırınca yama bırakmadığını iddia ediyor.

## Kullanım alanları
- **SSH / uzak sunucu:** Tarayıcı açamadığın makinelerde DSH oturumlarını tam arayüzle sürmek.
- **Uzun oturumlar:** Sanallaştırılmış kaydırma, zaman çizelgesi, yan panel ve oturum yöneticisiyle saatlerce süren işleri tek terminalde tutmak.
- **Çoklu arka uç:** Aynı arayüzde DSH, Claude Code (Claude Agent SDK 0.3.287) ve Codex (`codex app-server`, taban 0.160.1) arasında `/kernel` ile geçiş yapmak.
- **Geçmiş taşıma:** `dsh-tui migrate` ile Claude Code, Codex, OMP, zcode ve Grok Build konuşmalarını DSH oturum deposuna aktarmak.
- **Otomasyon:** `dst -p "görev"`, `dst run --json`, `dst session list --json` ile TUI açmadan başsız çalıştırma.
- **Windows:** Node/DSH kurmadan, kullanıcı bazlı çevrimdışı `dsh-tui-setup-win-x64.exe` ile kurulum.

## Avantajlar
- **Terminal-native deneyim:** `Ctrl+B` yan panel, fareyle seç/kopyala, Kitty/Sixel görselleri, Mermaid diyagramları, Unicode LaTeX, OSC 777/9 masaüstü bildirimleri, `/resume` oturum yöneticisi ve `#L12-14` satır aralığı tamamlama.
- **Performans odaklı mimari:** Olay güdümlü projeksiyon, sanallaştırma ve `O(görünür pencere)` render; animasyonlar boştayken duruyor. TPS, önbellek isabeti ve oturum maliyeti canlı gösteriliyor.
- **Olgun mühendislik:** 37 sürüm, 76 katkıcı, 5 bakımcı, CI (Node 24 + pnpm 11), `doctor` ve `safe --rescue` kurtarma modu, Windows installer, iki dilli (`docs/*.md` + `.en.md`) kapsamlı dokümantasyon.
- **Göç ve otomasyon:** Kaynak depoyu salt okunur okuyup deterministik UUID ile idempotent aktarım; `dst` CLI'si JSON çıktısı veriyor.
- **Esnek izin modeli:** Kendi sandbox'ı yok; DSH profilinin dosya sistemi, kabuk ve onay politikalarını devralıyor. Kalıcı izin seçimi `~/.dsh-tui/permission.json` içinde tutuluyor.
- **MIT lisansı** ve geniş topluluk (344 fork, GitHub Trending #7).

## Dezavantajlar
- **Sürüm uyumu kırılgan:** Birincil hedef DSH `0.2.1-rc.5`; `package.json` peer listesi tek tek sürüm pinliyor. Açık issue #1881 bunu bildiriyor: DSH `0.2.2-rc.1` çıktı, 0.18.0'ın peer listesi `0.2.1-rc.5`'te bittiği için yükseltme sonrası bundle atlanıyor ve TUI açılmıyor.
- **Kurulum sürtünmesi:** Node `^22.19 || >=24`; pnpm ≥11 kurulum betiklerini engelliyor (`ERR_PNPM_IGNORED_BUILDS`); git URL'den kurulum desteklenmiyor; global launcher hizalaması ayrı bir bakım başlığı. Windows installer ~308 MB.
- **Güvenlik varsayılanları:** README açıkça uyarıyor — Windows profilinde varsayılan `danger-full-access` ve onay `never`, yani araçların sınırsız erişimi var. Ayrıca `/plugin install` izinleri `~/.dsh-tui/extension-grants.json` dosyasına yazıyor; README bunları "güvenlik sınırı değil davranışsal kısıt" olarak niteliyor.
- **Raporlama:** DSH profilleri resmî varsayılanı devralıyor; API istekleri eklenti kimliklerini ve artımlı oturum loglarını yapılandırılmış `baseURL`'e (üçüncü taraf ağ geçitleri dahil) taşıyor; OpenTelemetry yalnızca açık geri bildirimden sonra log öneki yüklüyor.
- **Açık issue yükü:** 101 açık issue, 14 açık PR. Bilinen performans hataları: #1839 boşluksuz uzun metinde yol bağlantılarının O(n²) davranması, #1882 macOS'ta görsel yapıştırmanın ~3,4 sn sürmesi, #1802 boş LLM yanıtında "çalışıyor" durumunun kilitlenmesi, #1832 ham OSC 8 bağlantılarının `urlGuard`'ı atlaması.
- **Tek kişi ağırlıklı:** En büyük katkıcı 960 commit ile kurucu; hızlı sürüm temposu ve terminal uyumluluk matrisi (tmux, ConPTY, sixel, extended keys) bakım yükünü artırıyor.

## Repo sağlığı
- Son commit: **4 Kasım 2026** · Yıldız: **6.963** · Açık issue: **101** · Son sürüm: **v0.18.0** (1 Kasım 2026, 37 sürüm)
- Değerlendirme: **aktif** — 76 katkıcı, günlük commit ve düzenli release; ancak açık issue birikimi ve DSH sürüm pinleri bakımı kırılgan kılıyor.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `npm install -g @deepseek-ai/dsh @deepseek-harness-tui/dsh-tui`; ardından `dsh-tui doctor` ile ortamı denetle, `dsh-tui` (veya `dst`) başlat. Açılmazsa `dsh-tui safe` çalıştır, gerekirse `dsh-tui safe --rescue` ile temiz kurtarma profili kur.
- **Senaryo:** DSH yükseltmesi → **Nasıl kullanılır:** Önce `package.json` peer aralığını kontrol et; desteklenen hatta değilsen DSH'yi sabitle. Yükseltme sonrası TUI açılmıyorsa program içi `/update` çalışmaz; `npm install -g @deepseek-harness-tui/dsh-tui@0.18.0` ile doğrudan yükselt.
- **Senaryo:** Geçmiş taşıma ve otomasyon → **Nasıl kullanılır:** Önce `dsh-tui migrate` ile sayımları gör, `dsh-tui migrate codex --dry-run` ile önizle, sonra `dsh-tui migrate claude-code` çalıştır (kaynak depo salt okunur, tekrar import idempotent). CI'da `dst -p "testleri çalıştır"` veya `dst run --json` kullan; TUI yüklenmez, resmî DSH headless servisleri çalışır.
- **Senaryo:** Windows / güvenilmeyen depo → **Nasıl kullanılır:** exe kurulumundan sonra profili `danger-full-access` + `never` varsayılanından çıkar; `/permission` ile daha dar bir preset seç ve `Shift+Tab` ile Plan modunu kullan.
- **Senaryo:** tmux / SSH → **Nasıl kullanılır:** `set -g allow-passthrough on` (OSC bildirimleri) ve `set -g focus-events on` (odak raporu); izin listesi dışı terminalde `DSH_TUI_FORCE_EXTENDED_KEYS=1`, çakışmada `DSH_TUI_DISABLE_EXTENDED_KEYS=1`.

## Alternatifler
- **DSH'nin yerleşik web arayüzü (`dsh web`)** — görsel diff, panel düzeni ve tarayıcı rahatlığı istiyorsan; TUI'nin terminal uyumluluk yükünü taşımazsın.
- **Claude Code / Codex CLI** — yalnızca tek sağlayıcıda çalışıyorsan, dsh-TUI'nin arka uç soyutlaması ve profil katmanı gereksiz karmaşıklık.
- **tmux + `dsh --profile dsh-tui`** — yalnızca oturum sürekliliği ve uzak bağlantı dayanıklılığı istiyorsan daha az hareketli parça yeterli.
- **OpenCode / Aider** — DSH'ye bağlı kalmak istemiyorsan, terminalde çalışan olgun kodlama ajanları.

## Karar özeti
- ✅ **Kullan:** SSH/terminal ağırlıklı iş akışında, uzun oturumlarda, DSH + Claude + Codex arasında geçiş yapıyorsan ve sürümü sabitleyebiliyorsan; Windows'ta Node kurmadan çalışmak istiyorsan.
- ❌ **Kullanma:** DSH `0.2.2` hattına hemen geçeceksen (peer pinleri henüz güncel değil); terminal uyumluluğuyla uğraşmak istemiyorsan; güvenilmeyen bir depoda varsayılan `danger-full-access` izinleriyle açacaksan.
