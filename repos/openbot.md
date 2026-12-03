# OpenBot — her AI çalışanına kendi bilgisayarını veren, kendi sunucunda çalışan açık kaynak "AI coworker" platformu

**Repo:** https://github.com/CopilotKit/OpenBot · **Dil:** TypeScript (ayrıca Rust, Python) · **Lisans:** MIT

## Ne işe yarar?
OpenBot, her AI ajanına ayrı bir bilgisayar veriyor: kendi Chromium tarayıcısı, kendi giriş bilgileri (login'ler), kendi dosya alanı ve sadece senin izin verdiğin araçlar. Ajanın yaptığı her tarayıcı, dosya, shell ve MCP çağrısı tek bir "gateway"den geçiyor; önce politikaya göre karar veriliyor, sonra audit kaydı yazılıyor, en son işlem çalışıyor (veya reddediliyor). Herhangi bir AG-UI ajanı (LangGraph, Mastra, CrewAI, Pydantic AI, Google ADK veya elle yazılmış endpoint) "Bot" olarak bağlanabiliyor.

## Kullanım alanları
- Şirket içi "AI çalışanı" platformu: teknik olmayan ekiplerin tarayıcı + dosya erişimi olan asistanları kullanması, her adımın audit'lenmesi.
- Finans/sigorta gibi denetim gerektiren iş akışları: masraf kontrolü, ticket triage, onboarding soruları, sözleşme yenileme öncesi bilgi toplama.
- Elinde LangGraph/Mastra/CrewAI ajanı olan ekiplerin, ona sohbet arayüzü + yetki + audit katmanı eklemesi.
- Grok Bot / Claude Cowork tarzı deneyimi veri yerleşimi (data residency) ve oturum gizliliği yüzünden hosted ürünle yapamayanlar.
- Kendi policy-gated tool-calling mimarisini kuracaklara referans implementasyon (gateway tasarımı tek başına okumaya değer).
- Self-hosted, izinleri gerçek olan şirket bilgi asistanı (doküman + Drive/Notion + MCP).

## Avantajlar
- **Governance mimariye gömülü:** Her aksiyon öncesi karar + sonrası kayıt; CEL tabanlı politika, deny önce çalışır, boş/bozuk politika "fail closed" davranır. Sonradan "ne yaptı acaba" demek yerine kayıt önceden var.
- **Framework bağımsız:** AG-UI konuşan her ajan aynı kapıdan geçiyor; protokol sayesinde governance ajana değil platforma ait.
- **Gerçek izolasyon:** Bot başına ayrı container, ayrı Chromium profili, ayrı `/workspace` volume; gVisor desteği. Bir Bot'un login'i diğerine geçmiyor.
- **İnsan devralma ("take the wheel"):** 2FA/login duvarında insan tarayıcıyı devralıp geri bırakabiliyor; her devir audit'e yazılıyor, insan sürerken Bot'un aksiyonları reddediliyor.
- **Kendi modelin, kendi anahtarın:** OpenAI/Anthropic/Google; `*_BASE_URL` ile proxy/Ollama/vLLM yolu var. Kimlik bilgileri şifreli saklanıyor, audit'te secret değeri değil sadece "N karakterlik secret istendi" görünüyor.
- **Ticari kilit yok:** MIT; SSO (Google/Microsoft/Okta/SAML/OIDC), audit, Helm chart gibi özellikler enterprise tier'a kilitli değil. Docker image, Compose ve Helm ile deploy ediliyor.
- **Hızlı gelişiyor:** 2 ayda 6.8k yıldız, 45 katkıcı, neredeyse her gün commit, sürümler birkaç günde bir.

## Dezavantajlar
- **Alpha:** README'nin kendisi "template, not a product" diyor; pürüzler, breaking change ve hızlı hareket var. Üretimde bugüne hazır değil.
- **Fork sahipliği:** npm paketi yok, hosted sürüm yok, her workspace private. Repoyu klonlayıp kendine göre değiştiriyorsun; upstream güncellemelerini takip etmek sende.
- **CopilotKit Intelligence bağımlılığı:** Kalıcı thread ve hafıza (memory) Intelligence'a bağlı. Self-host edilebiliyor ve ücretsiz plan var, ama tamamen bağımsız/air-gapped bir kurulum değil; yerel lisans 30 günde bir yenileniyor.
- **Kurulum ağır:** Docker + Bun 1.3+ + PostgreSQL/pgvector + Intelligence projesi + model anahtarı + (paylaşımlı kullanımda) OAuth/SSO, encryption key, TLS. "npm install" rahatlığı yok; platform mühendisi gerekiyor.
- **Güvenli varsayılan değil:** Değerlendirici fail-closed olsa da gelen başlangıç politikası `deny: []`, `allow: ["true"]` — yani ilk açılışta her şey serbest. Gerçek politikayı sen yazmazsan audit sadece seyir defteri olur. Ayrıca gateway sadece platformdan geçen aksiyonları kapsıyor; keyfi kod veya ayrı çalışan agent endpoint'i bu sınırın dışında kalabilir.
- **Kaynak maliyeti:** Bot başına bir Chromium container'ı; çok Botlu kurulumda RAM/disk ciddi artıyor, çok replikalı deploy supervisor'ı zorlaştırıyor.
- **Genç ekosistem:** Sorun giderme bilgisi çoğunlukla blog yazıları; model seçimi, kanaldan üretilen dosyaya erişim, agent pin/duplicate gibi temel istekler hâlâ açık issue. Windows'ta setup sorunları raporlanmış.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **14.571** · Fork: **1.848** · Açık issue/PR: **302** · Son push: 2026-12-03 · Son sürüm: **v1.2.9** (2026-12-03)
- Son commit: 20 Ekim 2026 · Yıldız: 6.835 · Çatal: 937 · Açık issue: 36 (PR'lar dahil; saf issue ~21) · Son sürüm: v0.2.0 (12 Ekim 2026)
- Değerlendirme: **aktif** — alpha ama bakımlı; günlük commit, haftalık sürüm, 45 katkıcı, hızlı PR akışı.

## Best practices
- **Senaryo:** İlk pilot, tek ve dar bir iş akışı (örn. "masraf formunu politikaya göre oku, onay/red öner, asla kendisi göndermesin") → **Nasıl kullanılır:** İlk çalıştırmadan önce başlangıç politikasını değiştir; `deny` varsayılanı + sadece gereken `page.host`/`file.path`/`mcp.tool` allowlist'i yaz, pilotu tek Bot ve tek kanalda tut.
- **Senaryo:** "Bot bir forma yazdı, ne oldu?" → **Nasıl kullanılır:** `/admin/boundaries`'te deny kuralı/preset ekleyip aynı aksiyonu tekrar dene; `/admin/audit`'te karar satırını ve reddedilen kuralın adını gör. Politikayı httpbin gibi zararsız bir hedefte test et.
- **Senaryo:** Kimlik bilgileri ve tarayıcı oturumları → **Nasıl kullanılır:** Secret'ları tenant YAML'ına veya repoya koyma; `/admin/credentials` üzerinden gir. `agent-computer`'ı loopback'te bırak, `AGENT_COMPUTER_ALLOW_PRIVATE_HOSTS`'u prod'da açma; `KEY_ENCRYPTION_KEY`'i `openssl rand -base64 32` ile üret ve git dışında tut.
- **Senaryo:** Laptoptan paylaşımlı ortama geçiş → **Nasıl kullanılır:** `OPENBOT_SINGLE_USER=true`'yu sil, Google/Microsoft/Okta'dan birini kur, `INITIAL_ADMIN_EMAILS` ve TLS'i ayarla; PostgreSQL'i Botların erişemeyeceği ayrı Docker network'ünde tut. K8s'te Helm chart, tek container'da `EMBEDDED_POSTGRES=on`.
- **Senaryo:** Çok Botlu kurulum ve sürüm takibi → **Nasıl kullanılır:** Coworker'ları kod değil YAML config olarak `examples/fintech/` altında tanımla (bir Bot = bir iş), routine'leri 15 dk tabanına göre planla ve dışa yazan adımlara approval koy. Image'ı `:latest` değil `:v0.2.0` gibi pinle; upstream'i düzenli merge edecek bir fork stratejisi belirle.

## Alternatifler
- **Browser Use / Playwright MCP** — sadece tarayıcı otomasyonu istiyorsan; governance, çok kullanıcı ve audit yükü istemiyorsan.
- **OpenClaw / Goose** — kişisel, tek kullanıcılı yerel ajan; bu kadar altyapı kurmak istemiyorsan.
- **Claude Cowork / Grok Bot** — turnkey hosted deneyim, sıfır operasyon; ama oturumlar ve veri vendor'da kalıyorsa.
- **LangGraph Platform / CrewAI / Mastra** — ajan runtime'ı yeterliyse; ama tarayıcı izolasyonu + policy + audit'i kendin kuracaksan.
- **E2B / Daytona** — sadece sandbox'lanmış "bilgisayar" altyapısı istiyorsan, gateway'i kendin yazacaksan.
- **Dify / Flowise / n8n** — workflow/chatbot kurmak istiyorsan; computer-use ve Bot başına izolasyon gerekmiyorsa.

## Karar özeti
- ✅ **Kullan:** Kurum içinde self-hosted, denetlenebilir, politika kontrollü AI çalışanları istiyorsan; elinde Docker/K8s işletecek bir platform mühendisi varsa; zaten AG-UI konuşan ajanların varsa; güvenlik ekibi "hangi kural durdurdu, veri nereye gitti" sorusunun cevabını istiyorsa; alpha toleransın varsa.
- ❌ **Kullanma:** Tek başına kişisel asistan arıyorsan; bugün turnkey üretim çözümü gerekiyorsa; fork bakımı ve alpha breaking change'leri istemiyorsan; sadece browser automation kütüphanesi arıyorsan; Docker/Postgres/Intelligence çalıştıracak altyapın veya vendor bağımlılığına toleransın yoksa.
