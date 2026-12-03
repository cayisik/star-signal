# t3code — Claude Code / Codex gibi kodlama ajanlarını tek arayüzden, herhangi bir cihazdan yöneten kontrol paneli

**Repo:** https://github.com/pingdotgg/t3code · **Dil:** TypeScript (+ Rust yerel bileşenler) · **Lisans:** MIT (kod; marka/logo ayrı ve korunuyor)

## Ne işe yarar?
t3code kendi ajanını üretmiyor; makinede zaten kurulu ve giriş yapılmış ajanları (Claude Code, Codex, Cursor, OpenCode, Grok Build, Antigravity, Kiro, Pi, fx, ACP uyumlu her şey) tek bir hızlı arayüzden sürüyor. Ajanlar senin makinende çalışıyor, t3code bir sunucu + istemcilerden (masaüstü, web, iOS, Android) oluşan "kontrol düzlemi" oluyor: masada başlattığın thread'i telefondan onaylıyorsun. Her thread kendi git worktree'sinde çalışabiliyor; diff'i inceleyip tek tuşla commit + push + PR açıyorsun.

## Kullanım alanları
- Aynı repoda birden çok ajan thread'ini paralel yürütmek, her birini ayrı worktree'de izole etmek
- Uzun süren işi (VPS, ev sunucusu, Mac mini) uzaktan — telefon ya da tarayıcıdan — onaylayıp yönlendirmek
- Thread ortasında model/ajan değiştirmek: Claude'un başlattığı işi Codex'e devretmek
- Ajan çıktısını diff olarak gözden geçirip PR'a çevirmek (terminalde `git` yazmadan)
- Claude Code + Codex + Antigravity aboneliklerini tek yerden, kendi tokenlarınla kullanmak (token yeniden satın alınmıyor)
- Dış ajanları MCP üzerinden bağlayıp aynı thread filosuna katmak (docs/user/outside-agents.md)

## Avantajlar
- **Aboneliğini kullanır:** API anahtarı/reseller yok; mevcut Claude/Codex girişlerini sürer, maliyet modeli şeffaf.
- **Uzaktan çalışma gerçekten çözülmüş:** `t3 up` ile sunucu ayağa kalkar; LAN, Tailscale ya da T3 Connect ile bağlanılır. Kabuk/SSH ile uğraşmadan telefondan onay.
- **Provider soyutlaması ciddi:** `packages/provider-*` altında her ajan için ayrı adaptör var; arayüz ajan adını değil yetenekleri okuyor. Yeni ajan eklemek mimari olarak temiz.
- **Mimari disiplinli:** Effect tabanlı, event-sourced orkestrasyon; komut onayı = kalıcı niyet + tek transaction'da commit. Dokümantasyon (docs/internals) bir OSS için beklenenden çok daha iyi.
- **Hız bir gereksinim olarak yazılmış:** performans ölçülüyor, "düşen frame bug'dır" deniyor; electron uygulamalarının çoğundan farklı bir yaklaşım.
- **MIT + fork serbestliği:** kodu alıp kendi markanla fork'layabilirsin (yalnız isim/logo kullanılamaz).

## Dezavantajlar
- **Tek başına çalışmaz:** kendi başına ajan değil; en az bir ajanın kurulu ve giriş yapmış olması şart. "Ajan kurmayı bilmiyorum" diyen için t3code bir çözüm değil.
- **Hâlâ 0.1.x:** günde birkaç nightly sürüm çıkıyor, sürümler arası davranış/arayüz kayması oluyor. Kırılganlık en çok provider adaptörlerinde: Antigravity kota çubuğu, OpenCode izin kalıplarının yok sayılması, Codex shadow-home gibi açık regresyonlar var.
- **Devasa hacim, zayıf triyaj:** ~4.000 açık issue; README açıkça "review kapasitemiz sınırlı, küçük odaklı düzeltmeler birleşir, özellik talebi önce onaylı tartışma ister" diyor. Kendi bug'ının düzeltilmesini bekleme.
- **Telemetri geçmişi lekeli:** v0.1.11'de ilk açılışta OpenAI/Claude hesap kimliklerini hash'leyip `ingest.t3.codes`'a gönderdiği ölçüldü (mitmproxy ile doğrulandı). Sonradan rastgele kurulum kimliğine geçildi ve `DO_NOT_TRACK` desteği eklendi, ama varsayılan açık ve ayarlarda kullanıcıya dönük bir kapatma anahtarı hâlâ açık issue.
- **Katkı maliyeti yüksek:** pnpm workspace + Electron + native Rust bileşenler, Node tam sürüm pinli (`26.13.1`), repo ~1.2 GB. "Fork ederim" diyen geliştirici için bile ağır.
- **T3 Connect bulut rölesi ticari kapı:** ücretsizde 3 makine; 10 makine için T3 Chat Pro, 100 için Premier gerekiyor. Self-host/Tailscale ile aşılabilir ama "tamamen ücretsiz" değil.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **87.847** · Fork: **15.247** · Açık issue/PR: **4.201** · Son push: 2026-12-03 · Son sürüm: **v0.1.13** (2026-11-26)
- Son commit: 1 Aralık 2026 · Yıldız: 85.7k · Fork: 15k · Açık issue: 3.981 · Son sürüm: v0.1.13 (26 Kasım 2026; nightly'ler günlük)
- Katkı: ~1.466 katkımcı, son 30 günde 6.700+ PR merge; son 7 günde 864 issue açıldı / 711 kapandı
- Değerlendirme: **aktif** (olağanüstü hızlı; buna karşılık issue kuyruğu büyüyor)

## Best practices
- **Senaryo:** Evdeki Mac mini / VPS'te ajan çalıştırıp gün içinde telefondan onay vermek → `t3 up` ile o makinede sunucuyu başlat, Tailscale ile bağlan, mobil uygulamayı eşleştir. T3 Connect'in 3 makine sınırına takılmamak için Tailscale tercih et.
- **Senaryo:** Uzun refactor'ü ajanla yürütmek → thread'i kendi worktree'sinde başlat, iş bitince diff'i t3code içinde gözden geçir, PR'ı oradan aç. Ana checkout'u kirletme.
- **Senaryo:** Bir ajanın tıkanması → thread ortasında model değiştir; aynı bağlamı yeniden anlatmak yerine işi Codex'e devret.
- **Senaryo:** Gizlilik önceliği → kurulumdan önce kabuk profiline `export DO_NOT_TRACK=1` ekle; hassas repolarda telemetriyi ayrıca ağ seviyesinde `ingest.t3.codes`'a kapat.
- **Senaryo:** Sürüm kırılganlığı → nightly yerine stable (`v0.1.x`) kanalında kal; bir provider regresyonu işini durduruyorsa sürümü sabitle, "güncel kalmak" için körlemesine güncelleme.

## Alternatifler
- **Codex masaüstü uygulaması / Claude Desktop** — tek sağlayıcıda kalmak ve resmi desteği önemsemek yeterliyse; t3code'un çoklu ajan ve mobil katmanına ihtiyaç yoksa.
- **Conductor / Cursor** — yerel, tek kullanıcı, masaüstü odaklı çoklu-worktree akışı istiyorsan; mobil/uzak kontrol derdi yoksa.
- **herdr** — terminalde kalmak istiyorsan; ajanları pane olarak host edip durum rozetleriyle izler, GUI katmanı yok.
- **omux** — macOS'ta kalmak, SwiftUI ile yerel hissiyat ve oturum başına worktree + PR paneli istiyorsan; Windows/Linux/mobil yok.
- **Omnara / Vibe Kanban benzeri panolar** — sadece "hangi ajan ne durumda" görünürlüğü istiyorsan; t3code'un sağladığı kontrol düzleminin tamamına gerek yoksa.

## Karar özeti
- ✅ **Kullan:** Birden çok kodlama ajanını (özellikle Claude Code + Codex) tek yerden yönetiyorsan, uzaktan/telefondan onay akışı istiyorsan, git worktree + PR döngüsünü ajanlarla birleştirmek istiyorsan, MIT lisansı ve fork edilebilirlik senin için önemliyse.
- ❌ **Kullanma:** Ajan kurulu değilse ya da tek sağlayıcıyla mutluysan, kararlı (1.x) bir araç ve sıfır sürpriz bekliyorsan, telemetri varsayılan açık olması kurumsal kuralına takılıyorsa, ya da fork edip kendi ürününü çıkarmayı planlıyorsan (marka kısıtı + 1.2 GB/monorepo yükü).
