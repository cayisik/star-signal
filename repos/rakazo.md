# rakazo — kendi sunucunda çalışan, her botuna ayrı bilgisayar ve hafıza veren açık kaynaklı AI takım arkadaşı platformu

**Repo:** https://github.com/elie222/rakazo · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Rakazo, Grok Bot / OpenClaw tarzı barındırılan AI ajanlarına açık kaynaklı, self-hosted bir alternatif. Her bota bir "iş" verirsin; botun kendi hafızası, zamanlanmış rutinleri (routine), bağlı uygulamaları ve içinde tarayıcı, terminal, dosyalar ve masaüstü olan kendi bilgisayarı olur. Modeli sen seçersin (OpenRouter veya kendi API anahtarların), sandbox'ı sen seçersin (yerel Docker, E2B, Daytona, Railway, DigitalOcean vb.); web, Electron masaüstü, iOS/Android uygulaması aynı sunucuya bağlanır. Kurulum Docker Compose ile tek betikle (`install-images.sh`) veya kaynaktan (Node 24 + pnpm 12 + Postgres) yapılır.

## Kullanım alanları
- Kişisel AI asistanı: Gmail/Slack/GitHub/Notion/Linear bağlantılarıyla e-posta özetleme, takvim ve görev takibi, webhook veya e-postadan tetiklenen rutinler
- "Bilgisayarı olan bot" senaryoları: bot kendi tarayıcısında gezinir, terminalde komut çalıştırır, masaüstünde iş yapar; gerektiğinde kontrolü devralıp giriş kodu yazarsın
- Takım içi bot grupları: birden çok botu aynı gruba koyup @mention ile işi bölüştürmek, birbirini kontrol ettirmek, alt görev (subagent) devretmek
- Botun ürettiği canlı dashboard ve dokümanları ("Pages") linkle paylaşmak
- Sohbet asistanın ötesinde haftalık rapor, SEO/veri toplama gibi zamanlanmış otomasyonlar (kendi OpenAI/Anthropic/yerel model anahtarlarınla)
- Şirket içi / gizlilik odaklı kurulum: her şey kendi sunucunda, veri sende

## Avantajlar
- Lisans temiz ve özgür: Apache-2.0; model sağlayıcısı ve sandbox sağlayıcısı konusunda kilit yok
- Ciddi kapsam: rutinler, hafıza, grup sohbeti, subagent delegasyonu, sesli görüşme, MCP + OpenAPI + Composio/Pipedream entegrasyonları, Pages panoları
- Çoklu istemci: web, Electron (macOS/Linux AppImage/Snap), Expo ile iOS/Android; 17 dilde arayüz (Türkçe dahil)
- Ciddi operasyon dokümantasyonu: backuplar, yükseltme, Kubernetes/k3s, audit log, credential proxy, güvenlik ve izolasyon notları repoda
- Sunucu tarafı hafif: 2 vCPU / 4 GB RAM VPS yeterli deniyor; DigitalOcean/Railway/Render tek tıkla kurulum seçenekleri var
- Çok hızlı gelişim: son 4 ayda açılmış repoda 30 sürüm ve neredeyse günlük commit/PR trafiği

## Dezavantajlar
- Genç ve 1.0 öncesi: repo Ağustos 2026'da açıldı, sürüm v0.39.0; hızlı hareket eden projelerde sık sık breaking change ve şema migrasyonu beklenmeli
- Issue yükü ağır: 310 açık issue + 314 açık PR; sorunların bir kısmı uzun süredir açık (ör. tarayıcının birkaç dakikada bir yeniden başlaması bildirimi #1387, worker'da 1-3 günde bir heap/OOM #6204, her recreate'te tüm appdata'yı `chown` eden data-init #3764)
- Tek kişi ağırlıklı proje (elie222 — Inbox Zero'nun yazarı); otobüs faktörü düşük, kurumsal SLA yok
- Kurulum ve işletme basit değil: Docker + Postgres + Prisma + Graphile Worker + ayrı sandbox sağlayıcısı; kaynaktan çalışmak Node 24 zorunlu (Node 25 desteklenmiyor), AppImage için FUSE 2 şart
- Botlara gerçek bilgisayar ve dosya/terminal erişimi vermek geniş bir güvenlik yüzeyi; egress kuralları eksikse varsayılan açık ağ erişimine düşebiliyor (#5350), kendi sunucunda sandbox izolasyonunu sen doğrulamalısın
- Gmail/Outlook dışı genel IMAP/SMTP posta henüz yok (#1905); Exact istemcisi hâlâ alfa; büyük monorepo (~368 MB) ve hosted cloud ile karışık ürünleşme
- Ücretsiz self-host seçeneği yanında rakazo.com üzerinde bulut/sunucu planları var (üçüncü taraf incelemelerde ~$15/ay bandı geçiyor); özelliklerin bir kısmı cloud'da daha kolay

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **12.337** · Fork: **2.210** · Açık issue/PR: **635** · Son commit: **2026-12-22** · Son sürüm: **v0.40.0** (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit, push ve sürüm v0.40.0 hepsi 2026-12-22; günde birden fazla commit/sürüm akışı sürüyor.

## Best practices
- **Senaryo:** İlk deneme, hassas olmayan iş → **Nasıl kullanılır:** Docker'ı olan bir makinede `install-images.sh` ile kaldır, `http://127.0.0.1:5173`'ten hesap aç, OpenRouter veya kendi model anahtarını bağla; önce sadece okuma ağırlıklı tek bir bot/rutin kur, 1-2 hafta çalışmasını izle.
- **Senaryo:** Ev sunucusu/VPS'te 7/24 bot → **Nasıl kullanılır:** 2 vCPU / 4 GB RAM VPS'te `install-images.sh --prepare-only` → `.env`'de `SANDBOX_PROVIDER=boat` (veya `e2b`/`daytona`) ve `RAKAZO_HOST=alanadin` → tekrar çalıştır; önüne HTTPS (Caddy) koy, `docs/self-host-production.md`'deki host sertleştirmesini uygula, `docs/self-host-backups.md`'e göre düzenli yedek al.
- **Senaryo:** Kendi bilgisayarında tek kullanıcı → **Nasıl kullanılır:** Masaüstü uygulamasında "This computer" seçeneğini kullan (Apple silicon macOS 26+ sunucu paketiyle Docker'sız; diğerlerinde Docker Desktop/OrbStack). Fine-grained alan adı/egress kurallarını açıkça ayarla, botlara gereğinden fazla kimlik bilgisi verme.
- **Senaryo:** Maliyet ve gizlilik kontrolü → **Nasıl kullanılır:** Yerel Ollama/OpenAI-uyumlu model veya kendi API anahtarınla "Any model" seçeneğini kullan; Gmail/Slack gibi connector kimlik bilgilerinin şifreli saklandığını ve credential proxy dokümanını okuyup sadece gerekli kapsamları bağla.
- **Senaryo:** Yükseltme → **Nasıl kullanılır:** Sürümleri sabitle; `docs/self-host-upgrading.md`'yi takip et, sürüm notlarında migration/breaking change var mı bak; üretimde `latest` yerine belirli tag kullan ve önce yedek al.

## Alternatifler
- **OpenClaw** — Daha olgun, config dosyalarıyla tam kontrol isteyen ve "bilgisayarı olan ajan" için daha yerleşik ekosistem arıyorsan (Rakazo README'si de alternatif olarak sayıyor)
- **Hermes Agent** — Hafif, terminal/ajan odaklı ve daha az servis altyapısı isteyen bir kurulum yeterliyse
- **n8n / Activepieces** — Sadece zamanlanmış otomasyon ve uygulama bağlantıları (workflow) lazımsa; ajanın kendi bilgisayarı ve serbest sohbeti kritik değilse
- **Dify / Langflow** — Kendi LLM uygulama ve RAG/chatbot akışlarını görsel kurmak istiyorsan; "takım arkadaşı + masaüstü" modeli yerine uygulama geliştirme
- **LibreChat / Open WebUI** — Sadece çoklu model sohbet arayüzü ve ekip erişimi yeterliyse, ağır sandbox altyapısı istemiyorsan
- **Grok Bot / Lindy AI (barındırılan)** — Self-host ve operasyon yükü istemiyorsan, aylık ücret karşılığı hazır hizmet yeterliyse

## Karar özeti
- ✅ **Kullan:** Her bota kendi tarayıcı/masaüstü/bilgisayarını ve hafızasını veren, modelini ve sandbox'ını kendin seçtiğin bir AI takım arkadaşı platformu arıyorsan; Docker/VPS işletmeyi biliyorsan; Apache-2.0 ve verinin kendinde kalması önemliyse; hızlı değişen genç bir projeye ayak uydurabiliyorsan.
- ❌ **Kullanma:** Üretimde kararlı API/şema ve düşük issue sayısı şartsa; ağır altyapı (Docker + Postgres + sandbox sağlayıcı) ve güvenlik sertleştirmesi istemiyorsan; sadece basit bir sohbet arayüzü veya workflow otomasyonu yeterliyse; tek geliştirici riskini kabul edemiyorsan.
