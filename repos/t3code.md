# t3code — Claude Code, Codex ve diğer kodlama ajanlarını her cihazdan yöneten açık kaynak kontrol düzlemi

**Repo:** https://github.com/pingdotgg/t3code · **Dil:** TypeScript (+ Rust yerel bileşenler) · **Lisans:** MIT (kod; T3 Code adı, logosu ve markası ayrı ve korunuyor)

## Ne işe yarar?
t3code kendi ajanını üretmez; makinede zaten kurulu ve giriş yapılmış ajanları (Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx ve ACP uyumlu her şey) tek bir hızlı arayüzden sürer. Ajanlar senin makinende çalışır; t3code bir sunucu ile masaüstü, web, iOS ve Android istemcilerinden oluşan bir "kontrol düzlemidir": masada başlattığın thread'i telefondan onaylarsın. Her thread kendi git worktree'sinde çalışabilir; diff'i inceleyip tek tuşla commit + push + PR açarsın.

## Kullanım alanları
- Aynı repoda birden çok ajan thread'ini paralel yürütmek, her birini ayrı worktree'de izole etmek
- Uzun süren işi (VPS, ev sunucusu, Mac mini) uzaktan — telefon ya da tarayıcıdan — onaylayıp yönlendirmek
- Thread ortasında model/ajan değiştirmek: Claude'un başlattığı işi Codex'e devretmek; `/fork` ile son yanıttan yeni thread açmak
- Ajan çıktısını diff olarak gözden geçirip PR'a çevirmek; GitHub hesabını sahip/repo bazında seçmek
- Claude Code + Codex + Antigravity + Grok Build aboneliklerini tek yerden, kendi girişlerinle kullanmak (token yeniden satın alınmıyor)
- Kalabalık iş akışını toplamak: thread grupları (beta), thread pencereleri (beta), subagent paneli, terminal arama, sesli not dikte; dış ajanları MCP üzerinden bağlamak (docs/user/outside-agents.md)

## Avantajlar
- **Aboneliğini kullanır:** API anahtarı/reseller yok; mevcut Claude/Codex girişlerini sürer, maliyet modeli şeffaf.
- **Uzaktan çalışma gerçekten çözülmüş:** `t3 up` ile sunucu ayağa kalkar; LAN, Tailscale ya da T3 Connect ile bağlanılır. Tailscale/doğrudan bağlantıda 2 GiB'a kadar ek dosya. Kabuk/SSH ile uğraşmadan telefondan onay.
- **Provider soyutlaması ciddi:** `packages/provider-*` altında her ajan için ayrı adaptör var (acp, cursor/grok, fx, kiro, muse, opencode, pi); arayüz ajan adını değil yetenekleri okuyor. Yeni ajan eklemek mimari olarak temiz.
- **Mimari disiplinli:** Effect tabanlı, event-sourced orkestrasyon; `apps/` (desktop, server, web, mobile) + `packages/` ayrımı temiz. Dokümantasyon (docs/internals) bir OSS için beklenenden çok daha iyi.
- **Hız bir gereksinim olarak yazılmış:** performans ölçülüyor, "düşen frame bug'dır" deniyor; electron uygulamalarının çoğundan farklı bir yaklaşım.
- **MIT + fork serbestliği:** kodu alıp kendi markanla fork'layabilirsin (T3 Code adı/logo/marka kullanılamaz).

## Dezavantajlar
- **Tek başına çalışmaz:** kendi başına ajan değil; en az bir ajanın kurulu ve giriş yapmış olması şart. "Ajan kurmayı bilmiyorum" diyen için t3code bir çözüm değil.
- **Hâlâ 0.1.x ve çok hızlı:** 19 günde dört kararlı sürüm (v0.1.14 → v0.1.17) ve günde birkaç nightly çıkıyor; sürümler arası davranış/arayüz kayması oluyor. Kırılganlık en çok provider adaptörlerinde: en tepki alan açık hatalar Antigravity kota/limit tarafında (#41973 79👍, #50247 47👍, #43955 41👍, #47957 37👍), ayrıca OpenCode izin kalıplarının yok sayılması (#11458 31👍), Linux'ta Cursor turn hatası (#41929) ve Codex'in Auto modda sandbox ağ erişimini sıfırlaması (#13987).
- **Devasa hacim, zayıf triyaj:** 2.117 açık issue + 3.442 açık PR = 5.560 açık kayıt; son 7 günde 1.269 issue açıldı / 1.119 kapandı, 4.908 PR açıldı / 3.020 merge edildi. README açıkça "review kapasitemiz sınırlı, küçük odaklı düzeltmeler birleşir, özellik talebi önce onaylı tartışma ister" diyor. Kendi bug'ının düzeltilmesini bekleme.
- **Telemetri varsayılan açık, uygulama içi anahtar yok:** Mart 2026'dan beri ürün kullanım verisi varsayılan açık; Kasım 2026'da analitiğin `~/.codex/auth.json` ve `~/.claude.json`'dan okuduğu sahipsiz (unsalted) SHA-256 hesap kimliklerini gönderdiği ifşa edildi ve #42299 ile kaldırıldı (artık rastgele kurulum kimliği). Kapatmak için `T3CODE_TELEMETRY_ENABLED=false` ya da `DO_NOT_TRACK=1` (desktop dahil, restart gerekir), kurumsalda managed policy `"telemetry": false`. Ayarlara "Share usage data" anahtarı ekleyen PR (#42625) conflict'ten otomatik kapandı; katmanlı telemetri PR'ı (#56412) hâlâ açık. T3 Connect'in relay tanılama verisi Axiom'a gider; "Publish agent activity" mobil bildirimler için ayrı bir ayardır.
- **Katkı maliyeti yüksek:** pnpm workspace + Electron + native Rust bileşenler, Node `26.14.0` ve pnpm `12.26.0` pinli, repo ~2,1 GB. "Fork ederim" diyen geliştirici için bile ağır.
- **T3 Connect bulut rölesi ticari kapı:** ücretsizde 3 host makine; 10 makine için T3 Chat Pro, 100 için Premier gerekiyor. Tailscale/self-host ile aşılabilir ama "tamamen ücretsiz" değil; ayrıca relay'de 10 sn zaman aşımı (#50657) ve yerel ağda `http://` link reddi (#26840) gibi açık sorunlar var.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **107.991** · Fork: **17.975** · Açık issue: **2.117** · Açık PR: **3.442** (toplam 5.560) · Son commit: **2026-12-22** · Son sürüm: **v0.1.17** (2026-12-19; nightly günlük) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — olağanüstü hızlı; 19 günde yıldız 87,8k'dan 108k'ya çıkarken açık issue/PR kuyruğu 5.560'a ulaşmış. Katkı: 475 kayıtlı katkımcı (anonim e-postalarla 1.839); v0.1.17 = 2.562 değişiklik / 240 katkımcı; son 7 günde 1.269 issue açıldı / 1.119 kapandı, 4.908 PR açıldı / 3.020 merge; npm `t3` paketi ~46,6k indirme/hafta (14–20 Ara).

## Best practices
- **Senaryo:** Evdeki Mac mini / VPS'te ajan çalıştırıp gün içinde telefondan onay vermek → `t3 up` ile o makinede sunucuyu başlat, Tailscale ile bağlan, mobil uygulamayı eşleştir. T3 Connect'in 3 makine sınırına takılmamak için Tailscale tercih et.
- **Senaryo:** Uzun refactor'ü ajanla yürütmek → thread'i kendi worktree'sinde başlat; iş bitince diff'i t3code içinde gözden geçir, PR'ı oradan aç. Dallanan işler için `/fork` ve thread gruplarını (beta) kullan.
- **Senaryo:** Bir ajan tıkandı ya da yanlış yola girdi → thread ortasında model değiştir; subagent panelinden alt görevleri izle; gerekirse aynı bağlamı yeniden anlatmak yerine işi Codex'e devret.
- **Senaryo:** Gizlilik önceliği → kurulumdan önce kabuk profiline (Windows'ta kullanıcı ortam değişkenlerine) `T3CODE_TELEMETRY_ENABLED=false` ya da `DO_NOT_TRACK=1` ekle ve yeniden başlat; kurumsalda managed policy'de `"telemetry": false`; hassas repolarda `ingest.t3.codes` ve Axiom'u ağ seviyesinde engelle. Ekran paylaşımında Broadcast modunu (beta) aç.
- **Senaryo:** Sürüm kırılganlığı → nightly yerine stable (`v0.1.x`) kanalında kal; bir provider (Antigravity/Grok vb.) güncellemesi işini durduruyorsa provider sürümünü sabitle, "güncel kalmak" için körlemesine güncelleme.

## Alternatifler

- **[alma](https://star-signal.winternai.workers.dev/repos/alma/)** — herdr'da koşan kod ajanlarını sohbet gibi gösteren ve kendisi de çok sağlayıcılı ajan olan masaüstü + telefon istemcisi (harness — ajan iskeleti).
- **[cindy](https://star-signal.winternai.workers.dev/repos/cindy/)** — Claude Code, Codex ve Pi'yi masaüstü ve telefonda tek çalışma alanında birleştiren açık kaynak AI ajan istemcisi.
- **[bento](https://star-signal.winternai.workers.dev/repos/bento/)** — Paralel kodlama ajanlarını ayrı Git çalışma dizinlerinde yöneten geliştirme ortamı.
- **[orca](https://star-signal.winternai.workers.dev/repos/orca/)** — birden fazla kodlama ajanını paralel çalıştırıp yönetmeye yarayan açık kaynak ajan IDE'si.
- **[infinitary-apps](https://star-signal.winternai.workers.dev/repos/infinitary-apps/)** — Birden çok yapay zekâ ajanını yöneten masaüstü uygulaması.

## Karar özeti
- ✅ **Kullan:** Birden çok kodlama ajanını (özellikle Claude Code + Codex) tek yerden yönetiyorsan, uzaktan/telefondan onay akışı istiyorsan, git worktree + PR döngüsünü ajanlarla birleştirmek istiyorsan, MIT lisansı ve fork edilebilirlik senin için önemliyse.
- ❌ **Kullanma:** Ajan kurulu değilse ya da tek sağlayıcıyla mutluysan, kararlı (1.x) bir araç ve sıfır sürpriz bekliyorsan, telemetri varsayılan açık olması kurumsal kuralına takılıyorsa (env/policy ile kapatmadan), ya da fork edip kendi ürününü çıkarmayı planlıyorsan (marka kısıtı + 2,1 GB/monorepo yükü).
