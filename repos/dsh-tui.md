# dsh-TUI — DSH oturumlarını terminalde çalıştıran tam donanımlı TUI

**Repo:** https://github.com/ccch1mneyyy/dsh-TUI · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DeepSeek Harness (DSH) oturumlarını tarayıcı yerine terminalde çalıştıran React/Ink tabanlı bir arayüz. Aynı oturum deposunu, araçları ve izinleri kullanıyor; üstüne fare seçimi, görsel önizleme, Mermaid/LaTeX çizimi, zaman çizelgesi, oturum yöneticisi ve canlı bağlam çubuğu ekliyor. v0.15.0'dan beri yalnızca profile takılan bir eklenti değil, kendi giriş noktası olan bir uygulama; DSH çekirdeğini süreç içinde birinci taraf arka uç olarak yüklüyor ve kaldırınca yama bırakmadığını iddia ediyor. v0.20.1 (14 Kasım 2026) itibarıyla DSH `0.2.2-rc.3` doğrulama çizgisinde; peer aralığı rc.1–rc.3'ü birlikte taşıdığı için eski hatta kalanlar da kurabiliyor.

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
- **Olgun mühendislik:** 40 sürüm, 74 katkıcı, CI (Node 24 + pnpm 11), `doctor` ve `safe --rescue` kurtarma modu, Windows installer ve tek başına çalışan (standalone) arşivler, iki dilli (`docs/*.md` + `.en.md`) kapsamlı dokümantasyon.
- **Göç ve otomasyon:** Kaynak depoyu salt okunur okuyup deterministik UUID ile idempotent aktarım; `dst` CLI'si JSON çıktısı veriyor.
- **Bildirim kapsamı genişledi:** v0.20.0'dan beri yalnız görev bitişi değil, araç izni bekleyen onay, seni bekleyen soru ve plan incelemesi de masaüstü bildirimi üretiyor; `/settings` → `taskNotifications` ile `always` / `unfocused` / `off`.
- **Tek komutla hizalama:** `/update` artık TUI'yi, global `dsh` motorunu ve global başlatıcıyı aynı planla sırayla hizalıyor; motor, hedef TUI'nin peer aralığındaki en yüksek sürümle sınırlı seçiliyor ve kurulum `dsh --version` ile doğrulanıyor.
- **Eklenti `@` sağlayıcıları (deneysel):** v0.20.1 ile eklentiler `ctx.tuiMentions.register` üzerinden girdi kutusunun `@` tamamlamasına satır ekleyebiliyor; sorgu başına 300 ms bütçe ve iptal sinyali var.
- **Esnek izin modeli:** Kendi sandbox'ı yok; DSH profilinin dosya sistemi, kabuk ve onay politikalarını devralıyor. Kalıcı izin seçimi `~/.dsh-tui/permission.json` içinde tutuluyor.
- **MIT lisansı** ve geniş topluluk (344 fork, GitHub Trending #7).

## Dezavantajlar
- **Sürüm uyumu kırılgan (ama hızlı kapanıyor):** `package.json` peer listesi tek tek sürüm pinliyor. DSH `0.2.2` hattına geçişte aynı duvar üç kez yaşandı: v0.19.0 rc.1'i, v0.20.0 rc.2'yi, v0.20.1 rc.3'ü ekleyerek kapattı — ama DSH `0.3.x`e geçen herkes yine "incompatible, skip" hatası görür. Hızlı rc temposunda TUI'yi DSH ile birlikte yükseltmek şart.
- **Kurulum sürtünmesi:** Node `^22.19 || >=24`; pnpm ≥11 kurulum betiklerini engelliyor (`ERR_PNPM_IGNORED_BUILDS`); git URL'den kurulum desteklenmiyor; global launcher hizalaması ayrı bir bakım başlığı. Windows installer ~308 MB.
- **Güvenlik varsayılanları:** README açıkça uyarıyor — Windows profilinde varsayılan `danger-full-access` ve onay `never`, yani araçların sınırsız erişimi var. Ayrıca `/plugin install` izinleri `~/.dsh-tui/extension-grants.json` dosyasına yazıyor; README bunları "güvenlik sınırı değil davranışsal kısıt" olarak niteliyor.
- **Raporlama:** DSH profilleri resmî varsayılanı devralıyor; API istekleri eklenti kimliklerini ve artımlı oturum loglarını yapılandırılmış `baseURL`'e (üçüncü taraf ağ geçitleri dahil) taşıyor; OpenTelemetry yalnızca açık geri bildirimden sonra log öneki yüklüyor.
- **Açık issue yükü:** 52 açık issue + ~106 açık PR (toplam 158). Güncel bilinen hatalar: #2041 başlangıç ekranında Tab ile odak çıkınca Backspace/Delete/Ctrl+W'nin sessizce ölmesi, #2032 VS Code entegre terminalinde bildirime tıklamanın işlememesi, #2026 JediTerm inline kısa kare çiziminin ekran geçmişini sol üstten silmesi, #1992 eklenti sıcak yeniden yüklenmesinde oturumun "kapandı" sanılıp giriş yuvasının kilitlenmesi.
- **Yol haritası dalgalanması:** #2005 ile LiangShen (`liangshen`) presetinin 0.21'de işaretlenip 0.22'de kaldırılması planlanıyor; preset üzerine kurulu iş akışları için göç hazırlığı gerekiyor.
- **Yayın zinciri:** #2021 npm yayınında uzun ömürlü token kullanıldığını ve Trusted Publishing'e geçilmesi gerektiğini bildiriyor — tedarik zinciri hijyeni için takip edilmeli.
- **Tek kişi ağırlıklı:** En büyük katkıcı 960 commit ile kurucu; hızlı sürüm temposu ve terminal uyumluluk matrisi (tmux, ConPTY, sixel, extended keys) bakım yükünü artırıyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **8.631** · Fork: **403** · Açık issue/PR: **167** · Son push: 2026-12-03 · Son sürüm: **v0.20.2** (2026-11-19)
- Son commit: **17 Kasım 2026** (`2d6c9a1`) · Yıldız: **7.846** · Açık issue: **52** (PR dahil 158) · Son sürüm: **v0.20.1** (14 Kasım 2026, 40 sürüm)
- Değerlendirme: **çok aktif** — 74 katkıcı, günlük commit, 2–3 günde bir sürüm; risk topluluk değil sürüm hattı: DSH rc temposuna yetişme ve issue/PR birikimi.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `npm install -g @deepseek-ai/dsh @deepseek-harness-tui/dsh-tui`; ardından `dsh-tui doctor` ile ortamı denetle, `dsh-tui` (veya `dst`) başlat. Açılmazsa `dsh-tui safe` çalıştır, gerekirse `dsh-tui safe --rescue` ile temiz kurtarma profili kur.
- **Senaryo:** DSH yükseltmesi → **Nasıl kullanılır:** v0.19.0'dan beri `/update` TUI + `dsh` motoru + global başlatıcıyı birlikte hizalar; önce onu dene. "incompatible" hatası alırsan `npm install -g @deepseek-harness-tui/dsh-tui@latest` ile doğrudan yükselt, sonra `dsh --version` ve `dsh-tui doctor` ile doğrula. `/update` prensip olarak hiçbir katmanı geri almaz; DSH'yi düşürmen gerekirse elle yap.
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
- ❌ **Kullanma:** DSH `0.3.x` hattına geçeceksen (peer pinleri hâlâ 0.2.x'te bitiyor); terminal uyumluluğuyla uğraşmak istemiyorsan; güvenilmeyen bir depoda varsayılan `danger-full-access` izinleriyle açacaksan; LiangShen presetini uzun vadeli sayıyorsan.
