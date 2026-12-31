# qm — Y Combinator'ın Slack ve web üzerinden ekipça çalışan çok kişilikli (multiplayer) ajan altyapısı

**Repo:** https://github.com/yc-software/qm · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
qm, ekip arkadaşlarının Slack veya kendi web arayüzünden bir AI ajana mesaj atarak kod çalıştırmasını, bağlı araçları sorgulamasını, iç web uygulaması yayınlamasını ve zamanlanmış/webhook tetiklemeli işleri otomatikleştirmesini sağlayan, kendi bulutunuzda barındırılan (self-host) bir ajan altyapısıdır. Her kişi, kanal, paylaşımlı sohbet ve bot kendi izole kapsamına (hafıza, dosya, izinler, cron, isteğe bağlı Docker sandbox) sahiptir; durum ve konuşma kayıtları kendi Postgres'inizde tutulur, model çağrıları sizin seçtiğiniz sağlayıcının anahtarıyla (Anthropic, OpenAI, OpenRouter veya yerel Ollama) yapılır. Y Combinator ekibi bu aracı kendi operasyonlarında (muhasebe, hukuk, etkinlik, mühendislik) kullanmak için geliştirip MIT lisansıyla açmıştır.

## Kullanım alanları
- Slack kanalında ekipçe bir ajana iş devretmek: repo testleri çalıştırma, PR açma, hata triyajı
- Kişisel kapsamda kod çalıştırma ve dosya saklama (herkesin kendi izole sandbox'ı)
- Ajanın yayınladığı iç web uygulamaları (yalnızca seçilen kişilere veya yetenek linkine açık)
- Cron ve gelen webhook'larla arka plan işleri: gelen kutusu tasnifi, kanal güncellemeleri
- MCP bağlayıcıları ve paylaşılabilir "skill" paketleriyle şirket içi bilgi/araç erişimi
- Kendi bulutunuzda (AWS, Render, Fly.io, DigitalOcean, E2B) veri egemenliğini koruyarak ajan barındırma

## Avantajlar
- Yerel-first ve kendi anahtarınızla: çekirdek + Postgres + sandbox sizin altyapınızda; sağlayıcı kilidi yok
- Gerçek çok kişilikli tasarım: kapsam bazlı izolasyon, Slack + web arasında kimlik ve geçmiş sürekliliği
- Zengin özellik seti: paylaşımlı skill'ler, MCP/Composio bağlayıcıları, iç uygulama yayınlama, zamanlanmış işler, swarm'lar
- Güvenlik katmanları: strict/auto/dangerous güvenlik duruşu, araç onay kapıları, komut politikası, içerik tarama, denetim kaydı
- Kurumsal destek ve ekosistem: YC Labs imzası, tek komutla şablon deploy (DigitalOcean, Render, E2B, Superserve), ayrıntılı doküman
- MIT lisansı ve canlı geliştirme: neredeyse günlük commit, aktif CI

## Dezavantajlar
- README'nin kendisi "erken, deneysel yazılım" diyor; izolasyon ve onaylar "resmi bir ayrışmama garantisi veya sertleştirilmiş çok kiracılı SaaS sınırı değil"
- Ağır altyapı: Node 24.22+, Docker, Postgres 16, sandbox image derlemesi; tek kişilik kullanım için fazla
- Yüksek issue/PR yükü: 1.381 açık issue/PR — bakım ve öncelik takibi zorlaşabilir
- Katkı modeli alışılmadık: kod PR'ı yerine `adrs/` altına yazılı öneri dosyası isteniyor; dış geliştirici için sınırlı
- Hızlı hareket eden erken ürün: sürüm etiketleri (desktop-v0.1.x) ve arayüz/ayarlar sık değişiyor; yükseltmeler kırılgan olabilir
- Güvenlik modeli "ajan sizin kimliğinizle her şeyi yapabilir" varsayımına dayanır; hassas hesaplara bağlamadan önce dikkatli yapılandırma şart

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **16.691** · Fork: **2.069** · Açık issue/PR: **1.421** · Son commit: **2026-12-22** · Son sürüm: **desktop-v0.1.16** (2026-12-17) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve push 2026-12-22, son sürüm 2026-12-17 (desktop-v0.1.16, 2026-12-17); günlük geliştirme sürerken 1.421 açık issue/PR birikmiş.

## Best practices
- **Senaryo:** Küçük ekip, Slack'te ortak ajan → **Nasıl kullanılır:** `qm init . --org <slug> --target docker` ile iskelet kur, `qm.config.jsonc` içinde `sandbox.backend: "local"` seç, `qm setup` + `qm up` + `qm admin-login` ile ilk oturumu aç. Önce tek kanalda pilot yap.
- **Senaryo:** Hassas şirket verisiyle çalışma → **Nasıl kullanılır:** `HARNESS_SECURITY_POSTURE=strict` ve `HARNESS_SHARING_POSTURE=isolated` ile başla; `securityScreen.mode: "enforce"` aç; hassas bağlayıcıları ancak denetim kaydı ve komut politikası oturduktan sonra ekle.
- **Senaryo:** API maliyetini kontrol etme → **Nasıl kullanılır:** Ücretsiz/yerel deneme için `docs/self-hosting.md` ve `docs/ollama.md` izlenerek Ollama ile çalıştır; bulut modelde `qm.config.jsonc` içinde izinli modelleri sınırla.
- **Senaryo:** Kendi özel araçlarını ekleme → **Nasıl kullanılır:** `sandbox/tools/<id>/tool.json` ve `install.files` ile binary'leri sandbox'a taşı; paylaşılan yetenekleri git skill-pack olarak içeri al.
- **Senaryo:** Üretime taşıma → **Nasıl kullanılır:** `--target aws|render|fly` ile ayrı bir deployment deposu oluştur; sürüm etiketlerini sabitle, `qm check` ve `npm test` ile doğrula, güncellemeleri tek ortamda dene.

Bir ekip üyesi Slack üzerinden görev başlatsın, diğeri web arayüzünden sonucu incelesin. Hangi mesajların iki kullanıcıya da göründüğünü ve üretilen dosyalara kimlerin erişebildiğini deneme verisiyle sınayın. Görevi başlatan kişi ekipten ayrıldığında bu erişimleri tekrar kontrol edin.

## Alternatifler

- **[openwaka](https://star-signal.winternai.workers.dev/repos/openwaka/)** — Ekip sohbetlerinden ortak dosya ve uygulamalarla çalışan yapay zekâ asistanı.
- **[SoduWork](https://star-signal.winternai.workers.dev/repos/SoduWork/)** — Ekip taleplerini farklı kodlama ajanlarına dağıtmak ve her işi bağımsız incelemeden sonra insan onayına göndermek için ortak bir çalışma alanı sağlar.

## Karar özeti
- ✅ **Kullan:** Küçük/orta bir ekip Slack ve web'den ortak, kendi bulutunda barındırılan, kapsam izolasyonlu bir ajana ihtiyaç duyuyorsa; kendi model anahtarınızı ve veri yerinizi korumak istiyorsanız; cron/webhook/MCP/skill gibi kurumsal özellikleri tek çatı altında arıyorsanız.
- ❌ **Kullanma:** Tek kişilik geliştiriciyseniz veya Docker + Postgres + Node 24 altyapısı kurmak istemiyorsanız; "erken, deneysel" uyarısı ve 1.381 açık issue/PR sizin için risk ise; sertleştirilmiş çok kiracılı güvenlik garantisi gerekiyorsa; klasik kod PR'ı akışıyla katkı vermek istiyorsanız.
