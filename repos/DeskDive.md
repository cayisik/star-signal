# DeskDive — herhangi bir modele düşük gecikmeli ekran görüntüsü, fare/klavye kontrolü ve tıklanabilir HUD sunan ~10–14 MB'lık Rust masaüstü ajan motoru

**Repo:** https://github.com/lymvista/DeskDive · **Dil:** Rust · **Lisans:** MIT OR Apache-2.0

## Ne işe yarar?
DeskDive, Linux (X11 + Wayland), macOS ve Windows'ta çalışan tek ikililik, yerel bir masaüstü kontrol aracıdır: ekranı düşük gecikmeyle yakalar, fare/klavye girdisi enjekte eder ve kendi katmanını (HUD) ekran görüntüsünden hariç tutar. Model seçmez; DeepSeek, Gemini Live, Ollama veya OpenAI/Anthropic uyumlu herhangi bir uç noktayla çalışır. Üç arayüz sunar: bağımsız TUI/CLI (`deskdive ui`, 19 komut), kodlama ajanlarına 6 araçlık stdio MCP sunucusu (`desktop_observe`, `desktop_act`, ...) ve yerel ACP köprüleri. Güvenlik omurgası: fiziksel fare/klavye girişi oturumu anında duraklatır, riskli işlemler yalnız yerel masaüstü HUD'ındaki `Confirm` tıklamasıyla onaylanır; MCP istemcileri bunu onaylayamaz veya atlayamaz.

## Kullanım alanları
- Kodlama ajanlarına (Claude Code, Codex, OpenCode, Cursor, Antigravity, GitHub Copilot) görsel masaüstü kontrolü eklemek: ekranı oku, tıkla, yaz, sürükle
- Sesli veya metin tabanlı "bilgisayarda şunu yap" oturumları yürütmek; yerel Ollama + Whisper + `direct`/`os` moduyla tamamen çevrimdışı çalışmak
- GUI arayüzü olmayan veya erişilebilirliği zayıf uygulamalarda otomasyon akışı kurmak (tarayıcı, çizim uygulaması, form doldurma)
- Anlık ekran modelleri (Gemini Live / Qwen Omni) veya kendi API anahtarınla canlı ekran+girdi ajanı deneyi yapmak
- CI/doğrulama araçları: `deskdive doctor --json` ile ekran yakalama, girdi ve yetki hazırlığını makine tarafından okunabilir biçimde kontrol etmek
- Masaüstü otomasyon güvenliği tasarımına örnek bakmak: onay kapısı, fiziksel devralma, HUD hariç tutma, sürüm başına SHA-256 doğrulaması

## Avantajlar
- **Hafif ve hızlı:** Electron/CUDA yok; Linux'ta 13,8 MiB, macOS'ta 10,2 MiB, Windows'ta 11,4 MiB tek ikili; README'de 5,74 ms 1080p yakalama, 10,74 ms stop ack, 5,57–10,63 ms p50 devralma bırakma ölçümleri var
- **Model ve sağlayıcı bağımsız:** 5 değiştirilebilir rol (Speech/Brain/Decide/Motor/Verify), yerel Ollama'dan bulut API'lerine kadar her model; OpenAI-uyumlu uç noktalar yeterli
- **Güvenlik tasarımı ciddi:** fiziksel girişle anında `Paused`, çift Escape / HUD `Stop` ile `Terminated`; riskli eylemler yerel `Confirm` kapısına takılıyor; MCP uzaktan onay veremiyor; ekran görüntülerinden HUD çıkarılıyor
- **Çok platformlu gerçek test:** 4 masaüstü ortamı (Linux X11, Wayland, macOS Apple Silicon, Windows 10/11) için ölçülmüş doğrulama, 2.000+ Linux testi, platform bazlı otomatik test paketleri ve gerçek donanım notları
- **Entegrasyon kolay:** `deskdive connect <ajan>` mevcut sağlayıcıları ortam değişkenlerini bozmadan MCP kaydı yapıyor; `npx skills add lymvista/DeskDive` ile ajan kurulum becerisi var
- **Şeffaf proje yönetişimi:** SECURITY.md, GOVERNANCE.md, ACCESSIBILITY.md, CODE_OF_CONDUCT.md, ilkeler ve code-signing politikası (SignPath) yazılı; telemetri/çerez yok, veri yalnız kullanıcının seçtiği uç noktaya gidiyor

## Dezavantajlar
- **Çok genç ve tek bakımcılı:** 15 Aralık 2026'da açılmış, 8 günde 0.1'den 0.4.2'ye çıkmış; ana katkı sahibi `lymvista` (54 commit), diğer katkılar küçük. Yönetişim "büyük özellikler kuyruğa alınır" diyor, yani dış PR'lar gecikebiliyor
- **Hızlı mimari değişim:** Ana dal `Cargo.toml`'da 0.5.0 gösteriyor ve `docs/benchmarks.md` 0.5.0 için (ikili 21 MiB sınırı vb.) ölçümler veriyor; yayınlanan sürüm hâlâ v0.4.2. 0.3'ten 0.4'e yükseltme rehberi bile Discussions'ta ayrı — API/ayar kırılmaları beklenmeli
- **Platform ayrıntıları sürtünmeli:** Windows ikilileri henüz Authenticode imzalı değil (SmartScreen "Run anyway" gerekiyor); macOS'ta quarantine + Ekran Kaydı + Erişilebilirlik izinleri elle verilmeli; Linux sürümleri GLIBC 2.39 (Ubuntu 24.04+) hedefliyor
- **Wayland sınırlı:** KWin'de HUD görünüyor ama onay kartı `confirmation_available: false`; GNOME'da HUD görünmüyor; Hyprland başsız Docker'da çalışmıyor; fiziksel giriş doğrulanamayan yerde onay kapısı fail-closed (`Unavailable`), yani bazı işler Wayland'da yapılamaz
- **Güvenlik yüzeyi geniş:** Ekran yakalama + girdi enjeksiyonu + çoklu sağlayıcı anahtarı yönetimi; yanlış yapılandırılmış bir model veya kötü niyetli bir MCP istemcisi tehlikeli olabilir. Yerel `Confirm` kapısı güçlü ama tüm riski ortadan kaldırmaz; kurumsal ortamda politika onayı şart
- **Belge ve repo ağır:** README uzun, 8 dil, benchmark tabloları, TUI/CLI/MCP/ACP dört farklı arayüz; küçük bir ihtiyaç için giriş eşiği yüksek. Ayrıca `engine/dexter` ve `engine/vlx` Python yardımcıları ek bağımlılık ve ayrı test yüzeyi getiriyor
- **Kalite iddiaları kendi ölçümü:** Benchmark'lar proje ekibinin kendi donanımında; bağımsız üçüncü taraf doğrulaması henüz yok. "OpenAI Skydive alternatifi" karşılaştırması da 20 Aralık 2026 durumuna göre yazılmış

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **5.637** · Fork: **639** · Açık issue/PR: **58** (32 issue + 26 PR) · Son commit: **2026-12-23** · Son sürüm: **v0.4.2** (2026-12-21; ana dal 0.5.0'a hazırlanıyor) · Son push: 2026-12-23 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — 8 günlük repo, 2026-12-23 birden çok commit almış; 16–21 Aralık arasında beş sürüm çıkmış ve katkı akışı canlı. Ancak tek bakımcı ve hızlı mimari değişim, kararlılık açısından erken aşama riskini sürdürüyor.

## Best practices
- **Senaryo:** Ajanla ilk kurulum → **Nasıl kullanılır:** Ajana `skills/deskdive/SKILL.md`'yi okut veya elle: sürümden platform arşivini + `SHA256SUMS` indir, hash'i doğrula, çıkar; `deskdive doctor --json` ve `deskdive self-check` çalıştır; macOS'ta karantinayı kaldırıp Ekran Kaydı + Erişilebilirlik izni ver.
- **Senaryo:** Kodlama ajanına bağlamak → **Nasıl kullanılır:** `deskdive connect claude-code` (veya `codex`, `opencode`, `cursor`, `antigravity`, `github-copilot`) çalıştır; mevcut sağlayıcı ayarlarını değiştirmediğini doğrula; ajana yalnız `desktop_observe` ile başlamasını, eylemleri tek tek istemesini söyle.
- **Senaryo:** Yerel/çevrimdışı gizli çalışma → **Nasıl kullanılır:** Ollama + yerel Whisper + `direct`/`os` rolleriyle `deskdive run --text-only` veya `deskdive ui` kullan; `doctor`/`self-check`/`bench` dışında dışarı veri çıkmaz; config'te düz metin API anahtarı tutma (ortam değişkeni veya `~/.config/deskdive/env`).
- **Senaryo:** Riskli eylemler ve acil durdurma → **Nasıl kullanılır:** Silme/temizleme gibi işlemlerde `Reviewing` kapısının ekranda `Confirm` istemesini bekle; MCP istemcisinin onay veremeyeceğini varsay; fareyi oynatarak veya tuşa basarak anında `Paused`, çift Escape/HUD Stop ile `Terminated` olacağını ekibe öğret.
- **Senaryo:** Wayland / çoklu monitör → **Nasıl kullanılır:** KDE Plasma'da bir kez `deskdive register` çalıştır; onay kartı gereken işlerde `confirmation_available` çıkmasını bekle, çıkmıyorsa `--session x11` (XWayland) veya X11 oturumu dene; Windows'ta karma DPI'lı çoklu monitör işlerini v0.4.x'te sınırlı kabul et.
- **Senaryo:** Sürüm yükseltme → **Nasıl kullanılır:** Sürümü sabitle ve yükseltmeden önce `docs/configuration.md`'deki v1/v0.3 göç notlarını + Discussions'taki 0.4.0 rehberini oku; ikili boyut/ölçüm iddiaları için `docs/benchmarks.md`'deki sürüm tablosuna bak, v0.4.2 ile 0.5.0'ı karıştırma.

## Alternatifler
- **OpenAI Skydive** — Resmî, yönetilen bir ürün ve yalnızca OpenAI modelleriyle çalışmak, kurulum/izin yükünü kendin çözmek istiyorsan; ücretli ve Linux yok, ancak imzalı/tüketici arayüzü var
- **Claude Computer Use / OpenAI Computer Use API** — Bulut modeli zaten sağlayıcındansa ve ekstra katman/daemon istemiyorsan; yerel HUD, model bağımsızlığı ve onay kapısı yok
- **Claude in Chrome / browser-use / Playwright MCP** — İhtiyaç yalnız web tarayıcısı otomasyonuysa; tarayıcı içinde çalışır, masaüstü genelinde ekran/girdi kontrolü yapmaz
- **xdotool / ydotool / pyautogui / nut.js** — Tek seferlik betik veya kendi ajan hattına yapı taşı arıyorsan; güvenlik kapısı, MCP sunucusu ve HUD yok
- **UI-TARS / OSWorld tabanlı ajan çerçeveleri** — Araştırma/benchmark odaklı ortamlar için; DeskDive'ın hafif tek ikili + TUI yaklaşımı yerine daha ağır araştırma yığını ister
- **Bekle: v0.5.0+** — Üretim kullanımında kararlılık öncelikliyse; birkaç hafta daha sürüm ritmini ve issue kapanış hızını izleyip öyle karar ver

## Karar özeti
- ✅ **Kullan:** Linux/macOS/Windows'ta kendi modelinle (yerel veya bulut) düşük gecikmeli masaüstü ajanı kurmak istiyorsan; kodlama ajanına güvenli, onay kapılı ekran/girdi erişimi eklemek, açık lisansla ve hafif tek ikiliyle çalışmak senin için önemliyse. Hızlı değişen erken sürüme ayak uydurabiliyorsan.
- ❌ **Kullanma:** Kararlı 1.x API'si, çok bakımcılı destek veya kurumsal SLA bekliyorsan; Wayland'da tam HUD + onay kartı şart ise veya Windows imzalı ikili zorunluysa (henüz değil); sadece tarayıcı otomasyonuyla idare edebiliyorsan ya da kritik makinede imzasız/genç bir arka plan servisine ekran + girdi kontrolü vermek istemiyorsan.
