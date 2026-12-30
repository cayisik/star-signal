# Cindy — Claude Code, Codex ve Pi'yi masaüstü ve telefonda tek çalışma alanında birleştiren açık kaynak AI ajan istemcisi

**Repo:** https://github.com/makecindy/cindy · **Dil:** TypeScript · **Lisans:** Apache-2.0 (istemci deposu; sunucu kodları bu repoda değil)

## Ne işe yarar?
Cindy, Electron masaüstü (macOS/Windows/Linux) ve Expo/React Native mobil (iOS/Android) istemcilerinden oluşan açık kaynak bir AI ajan uygulamasıdır. Claude Code, Codex ve Pi ajan altyapılarını (harness) kendi arayüzünde çalıştırır; görev sırasında birinden diğerine geçerken işin özetini (handoff) devreder. Mevcut Claude/ChatGPT abonelikleri, kendi API anahtarları, yerel modeller (Ollama, llama.cpp, LM Studio) veya Cindy'nin ücretli model servisiyle çalışabilir; paralel ajan ekibi, PR takibi, otomasyonlar, MCP/eklentiler ve telefondan uzak masaüstü kontrolü ekler. "Skip Sign-In" ile hesap açmadan yerel ajanlar kullanılabilir, ancak bulut özellikleri devre dışı kalır.

## Kullanım alanları
- Claude Code, Codex ve Pi'yi tek masaüstü/mobil uygulamada kullanmak, görev ortasında harness değiştirmek
- Paralel "lead + worker" ajan ekibiyle ayrı Git worktree'lerde çalışıp bağımsız gözden geçirme yapmak
- Açılan PR'ları arka planda izletmek: başarısız CI, yorum ve merge çakışmalarını ajanla çözdürmek (GitHub/GitLab)
- Telefondan masaüstüne bağlanıp aynı oturumu sürdürmek, dosyalara bakmak veya uzak masaüstünü kullanmak
- Masaüstü uygulamaları/tarayıcıyı kullanma, Word/PowerPoint/Excel üretme, görsel/video ve sesli etkileşim
- Slack, Telegram, Discord ve Çin iş sohbetleri (WeChat, Feishu, DingTalk, WeCom) üzerinden görev alma; cron/webhook otomasyonları ve kalıcı hafıza

## Avantajlar
- Üç ajan altyapısı (Claude Code, Codex, Pi) ve karışık model ekibi tek istemcide; ACP eklentileriyle genişletilebilir
- Masaüstü + mobil + uzak masaüstü + sohbet kanalları geniş bir özellik yelpazesi ve Apache-2.0 lisansı
- README'de telemetry artık kod düzenlemeden kapatılabiliyor (Ayarlar → Hakkında → Kullanım istatistikleri); "Skip Sign-In" yerel modu TapDB'ye rapor göndermiyor
- Paylaşılan TypeScript/pnpm monorepo'su, CI, DCO katkı akışı ve ayrıntılı katkı/telemetry/linux belgeleri mevcut
- Kendi hafıza, Skills, SkillHub, sandbox eklenti ve "companion" sistemiyle kodlama dışı iş akışlarını da kapsıyor

## Dezavantajlar
- Yalnızca istemci açık kaynak; backend ayrı repoda ve açık kaynak değil, tam self-hosting bu repodan mümkün değil
- Varsayılan uç noktalar Cindy'nin resmi bulut servislerine ve resmi CDN güncellemesine bağlanıyor; "Skip Sign-In" sunucu destekli özellikleri kapatıyor
- Resmî derlemeler TapDB analitiği içeriyor (cihaz kimliği, OS, sürüm; oturum sonrası bölgesel hesap takma adı, günlük model seçimi/token toplamları). Sohbet/dosya hariç tutuluyor; mobilde kurumsal SSO sonrası analitiğin onay olmadan başlayabildiği belgelenmiş bir istisna var
- Çok yüksek issue/PR yükü: 1.598 açık issue + 1.698 açık PR (toplam API'de 3.297); destek önceliği ve olgunluk belirsiz
- Ağır geliştirme ortamı: Node.js >= 22.13, pnpm 11.x, Git LFS; depo ~3,6 GB boyutunda ve hızlı değişiyor
- Açık issue'larda Pi entegrasyon farkları, alt süreç bellek/CPU birikimi, otomasyon zaman aşımı gibi bildirilen hatalar var (ör. #5830, #11257, #1991)
- Farklı modeller, hesaplar, izinler ve (opsiyonel) uzak masaüstü devrede; hassas veride kullanmadan önce dış servis ve araç izinleri doğrulanmalı

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **11.379** · Fork: **1.576** · Açık issue/PR: **3.324** · Son commit: **2026-12-22** · Son sürüm: **v0.1.198** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve son push 2026-12-22, son sürüm v0.1.198 2026-12-21 çıktı; 3.324 açık issue/PR yüksek hacim olarak sürüyor.

## Best practices
- **Senaryo:** Kişisel değerlendirme → **Nasıl kullanılır:** Önce "Skip Sign-In" ile yerel ajanları (Claude Code/Codex/Pi) dene; hangi özelliklerin bulut hesabı ve ücretli model servisi istediğini ayır.
- **Senaryo:** Telemetry'siz kullanım → **Nasıl kullanılır:** Ayarlar → Hakkında → Kullanım istatistiklerini kapat (mobilde Ayarlar → Kullanım istatistikleri); mobil SSO istisnası için `docs/privacy-and-telemetry.md`'yi oku, gerekirse kaynaktan derle.
- **Senaryo:** Hassas kod tabanı → **Nasıl kullanılır:** Resmî uç noktaları (`config/endpoint*.json`) ve model sağlayıcılarını gözden geçir; araç izinlerini sınırla, worktree kullan ve her değişikliği kabul etmeden önce diff'i incele.
- **Senaryo:** Paralel geliştirme → **Nasıl kullanılır:** Lead ajana her yerel worker için ayrı Git worktree açtır; reviewer/tester rollerini karışık harness ve modellerle ata.
- **Senaryo:** Ekip/katkı kurulumu → **Nasıl kullanılır:** Node 22.13+, pnpm 11.x ve Git LFS sürümlerini sabitle; `CONTRIBUTING.en.md` ve DCO imza kuralını (`git commit -s`) izle; backend'in bu depoda olmadığını hesaba kat.

**Uygulama örneği.** Bir işin planını masaüstünde oluşturun ve aynı işi telefonda açtığınızda hangi dosya yollarının, eklerin ve bekleyen onayların göründüğünü kaydedin. Ardından bağlantıyı kapatıp yerel ajana yalnızca bir dosyanın içeriğini özetletin. İstemcinin açılması, geçmişin eşitlenmesi ve aracın dosyaya erişmesi ayrı yeteneklerdir. Özellikle sunucuyu kendiniz çalıştırmak istiyorsanız hangi aşamanın kapalı hizmete ihtiyaç duyduğunu kurulum kararından önce belirleyin. Önceden yüklenmiş bir konuşma ağ yokken okunabilir. Önbellek ile yeni işlem arasındaki farkı görmek için bağlantı kesildikten sonra oluşturduğunuz bir dosyayı sorun ve yeni bir deneme hesabıyla karşılaştırın.

İlgili kaynak — [NOTICE](https://github.com/makecindy/cindy/blob/8145d37d91926bb35b496f2db4193daf66705d85/NOTICE).

## Alternatifler
- **T3 Code** — açık kaynak masaüstü+telefon ajan uygulaması yeterliyse; Cindy'nin model servisi, Office/görsel üretimi, Çin sohbet kanalları ve uzak masaüstü gibi ekstraları istemiyorsan.
- **Orca (Stably)** — paralel ajan + worktree + PR takibi Çin iş sohbetleri ve uzak masaüstü olmadan yeterliyse (ad benzerliğine dikkat: Cindy'nin kendi çoklu ajan bileşeninin kod adı da "Orca").
- **Claude Code veya Codex CLI'yi doğrudan kullanmak** — tek ajan altyapısı yeterliyse, ek istemci/hesap/telemetry istemiyorsan.
- **OpenHands / Continue** — farklı yerel/uzak ajan veya IDE içi model yönetimi akışı gerektiğinde.

## Karar özeti
- ✅ **Kullan:** Farklı ajan altyapılarını ve modelleri tek masaüstü/mobil çalışma alanında birleştirmek, telefondan masaüstüne erişmek ve güçlü otomasyon/paralel ajan akışları istiyor; bulut ve telemetry tercihlerini bilinçli seçip yönetabiliyorsan.
- ❌ **Kullanma:** Tam self-hosting, sıfır harici servis/telemetry veya düşük issue yükü ve olgun kurumsal kararlılık şartsa; hafif, hızlı kurulan bir araç arıyorsan.
