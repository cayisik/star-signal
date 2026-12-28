# Magnitude — modelleri GPU, RAM ve SSD arasında katmanlayıp sıradan Mac ve PC'lerde çalıştıran açık kaynak çıkarım motoru

**Repo:** https://github.com/magnitudedev/magnitude · **Dil:** Rust (motor; masaüstü uygulaması ve CLI TypeScript) · **Lisans:** Apache-2.0

## Ne işe yarar?
Magnitude, açık ağırlıklı LLM'leri (özellikle ultra seyrek MoE'leri) GPU VRAM'i, sistem RAM'i ve NVMe SSD arasında katmanlara bölerek çalıştıran yerel bir çıkarım motoru. Paylaşılan katmanlar ve en sık kullanılan uzmanlar VRAM'de, sonraki katman RAM'de, gerisi SSD'de durur; motor her token'da yaklaşan uzmanları önceden okuyup GPU'ya yetiştirir. Seismic adlı kernel derleyici her modeli indirdiğiniz çipte otomatik ayarlar; `:10100` üzerinde OpenAI ve Anthropic uyumlu API açar ve Pi, OpenCode, Hermes, Codex, Claude Code, Cline gibi ajanlara tek tıkla bağlanır.

## Kullanım alanları
- Kodlama ajanlarını (Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi, Cline) yerel açık modelle çalıştırmak; token maliyeti ve bulut bağımlılığı olmadan.
- VRAM'i yetmeyen büyük MoE modellerini (DeepSeek V4.1 Flash, Qwen vb.) RAM/SSD akışıyla tek makinede denemek.
- Gizli kod ve dokümanlar üzerinde ajan kullanımı: README'ye göre prompt, dosya ve modeller makineden çıkmıyor.
- Masaüstü uygulaması, başsız CLI (`magnitude serve`), Docker imajı (`magnitudedev/magnitude`) veya ağ erişimli sunucu olarak kurulum.
- LM Studio, Ollama, llama.cpp veya Hugging Face cache'inde hazır duran GGUF modelleri kopyalamadan çalıştırmak.
- Kernel otomatik ayarı, spekülatif çözme ve MoE akışı üzerine çıkarım mühendisliği okumak veya katkı vermek (Rust + TypeScript monorepo).

## Avantajlar
- **Tüm makineyi kullanır:** Ultra seyrek MoE'lerde uzmanları SSD'den önceden okuyup VRAM/RAM katmanlarıyla birleştirir; GPU'ya sığmayan modelleri çalıştırır.
- **Çipe özel ayar:** Seismic kernel otomatik ayarlayıcı, modeli indirirken varyantları tam sizin donanımınızda derleyip ölçer; model başına spekülatif draft ve düşük bit KV önbelleği (8-bit anahtar / 4-bit değer) gelir.
- **Ajana hazır:** Tek tıkla sekiz ajan istemcisinin yapılandırmasını `http://127.0.0.1:10100` adresine yönlendirir; OpenAI uyumlu API ile diğer her araç bağlanır.
- **Geniş platform matrisi:** Apple Silicon (Metal), Ampere+ NVIDIA (CUDA), AMD/Intel (Vulkan 1.3) ve CPU; macOS, Windows, Linux; masaüstü, CLI ve Docker.
- **Açık lisans, çevrimdışı gizlilik:** Apache-2.0; model indirildikten sonra internet gerekmez, token ücreti yoktur.
- **Kullanıcı odaklı tasarım:** Donanım profilleme, en fazla üç model önerisi, mevcut GGUF'ları yerinde bulma, `magnitude status` ile ayrıştırılmış tanılama ve ayrıntılı sorun giderme belgeleri.

## Dezavantajlar
- **Hız iddiaları tartışmalı:** Lansman "llama.cpp'ye kadar 2x" iddiasıyla yapıldı; bağımsız kullanıcı ve incelemeler M5 Max'te llama.cpp/MLX'in, RTX 5070 Ti'de llama.cpp'nin daha hızlı olduğunu bildirdi. İncelenen lansman tablosunda kazanç Metal decode'da +%92, CUDA decode'da +%19; prefill'de tek haneli.
- **Genç ve hızlı değişen ürün:** 0.3.x serisi; 0.3.46–0.3.50 sürümleri iki günde çıktı. Açık 128 issue'da donanım algılama, model sığdırma (ör. #828: 12 GB kartta 232 MiB eksikle ret), AMD Vulkan takılması (#832), Metal yükleme hatası (#811) gibi somut şikayetler var.
- **Çoklu GPU kısmi:** Belgeler birden çok GPU'ya bölmeyi anlatıyor; ancak #822'de 2x RTX 3090'lı makinede akışlı MoE model ikinci karta geçmeden tek GPU'ya düşüyor.
- **Model kapsamı sınırlı:** Her GGUF değil; yalnızca desteklenen ailelerin GGUF'ları (quant ve fine-tune dahil) çalışır. Katalog dar tutuluyor; model lisansları Magnitude'tan ayrıdır ve bazıları gated.
- **Telemetri belirsizliği:** README "hiçbir şey makineden çıkmaz" diyor; ancak telemetriyi kapatacak başlatma bayrağı isteyen #812 açık. Kurumsal cihazlarda kurulum öncesi telemetri davranışı doğrulanmalı.
- **Ağır monorepo, dönüşmüş geçmiş:** Depo 2026-06'da açılmış, görünürlüğü Eylül 2026 sonundaki çıkarım motoru lansmanıyla gelmiş; `packages/agent`, `web`, `packages/sdk` eski ajan platformundan kalma. ~225 MB / 6.500+ dosya; derleme Rust, Bun ve CUDA/Metal araç zinciri istiyor; eski npm paketi kurulmamalı.

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **24.473** · Fork: **2.064** · Açık issue/PR: **164** (128 issue + 36 PR) · Son commit: **2026-12-23** · Son sürüm: **@magnitudedev/cli@0.3.50** (2026-12-22) · Son push: 2026-12-23 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — son commit 2026-12-23, son sürüm 2026-12-22, iki günde beş patch; 24,4 bin yıldız ve 109 izleyici. Ancak gündem ağırlıkla hata düzeltme ve platform uyumu; 128 açık issue ve sık sürüm, hızlı hareket eden erken aşama ürün riskini gösteriyor.

## Best practices
- **Senaryo:** Masaüstü + kodlama ajanı → **Nasıl kullanılır:** Kurulumu uygulamadan yap, ilk açılışta donanım ölçümünün bitmesini bekle, önerilen üç modelden birini indir; **Connections → Connect** ile ajanın komutunu kopyala, proje klasöründe çalıştır, ajanın model seçicisinden Magnitude modelini seç.
- **Senaryo:** Başsız sunucu / uzak makine → **Nasıl kullanılır:** `curl -fsSL https://magnitude.dev/install.sh | sh` → `magnitude serve` → `magnitude status`; uygulamayı `magnitude app open` veya `http://127.0.0.1:10100` ile aç; başka bilgisayardan erişim için Network access'i API anahtarıyla aç ve taban URL olarak `http://SUNUCU:10100/inference/v1` kullan.
- **Senaryo:** Konteyner → **Nasıl kullanılır:** `magnitudedev/magnitude` imajını `--gpus all` (CUDA) veya `--device /dev/dri` (Vulkan) ile, `-v magnitude:/data -p 10100:10100` ekleyerek çalıştır; macOS'ta konteyner GPU'yu göremez, hız için masaüstü uygulamasını kullan.
- **Senaryo:** Model seçimi ve doğrulama → **Nasıl kullanılır:** `magnitude hardware` ile GPU'nun "in use" olduğunu doğrula, melez dizüstünde `magnitude devices set` kullan; `magnitude models recommend`, `magnitude models pull "MODEL_ID"` ve `magnitude models families` komutlarını kullan; hızı kendi bağlam uzunluğunda ve modelinizde llama.cpp ile karşılaştır.
- **Senaryo:** Ajan bağlantısı bozuldu / ilk yanıt yavaş → **Nasıl kullanılır:** `magnitude connections sync` sonrası ajanı yeniden başlat; ilk istek gecikmesi için modeli önceden **Load** et veya `modelIdleTimeoutMinutes` ayarla; sorun sürerse `magnitude status` ve Settings → General → Status mesajına bak.
- **Senaryo:** Güncelleme disiplini → **Nasıl kullanılır:** Sürümü sabitle (0.3.x patch'leri hızlı çıkıyor), güncellemeden önce açık issue'ları donanımına göre tara ve llama.cpp/Ollama'yı yedek yol olarak kurulu tut.

## Alternatifler
- **llama.cpp** — En geniş GGUF/model/donanım kapsamı ve bayrak denetimi; olgun, topluluk kanıtı güçlü ve yeni donanımda sık sık daha hızlı. Her modeli tek tek ayarlamak istediğinde Magnitude yerine bunu seç.
- **Ollama** — En basit "model adı ver, çalışsın" deneyimi ve geniş model kitaplığı; kernel ayarı, MoE SSD akışı veya ajan yapılandırma otomatiği yok. Kurulum kolaylığı ve kararlılık öncelikse.
- **LM Studio** — İnsanın sohbet ettiği GUI odaklı yerel çalıştırıcı; geniş model tarama ve grafik arayüz. Ajan trafiği yerine masaüstünde deneme yapıyorsan.
- **MLX / mlx-lm** — Apple Silicon'da yeni M serisi çiplerde ham hız ve olgun Apple kernel'leri; ajan entegrasyonu ve çok platform desteği yok. Mac'in tam performansını istiyorsan.
- **vLLM / SGLang** — Çok kullanıcılı, yüksek eşzamanlı üretim sunucusu; Magnitude tek kullanıcı ve tek makine için. Sunucu ölçeğinde servis gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Apple Silicon (tercihen 16 GB+) veya Ampere+ NVIDIA / Vulkan 1.3 GPU'lu tek kullanıcılı iş istasyonunda kodlama ajanlarını (OpenCode, Pi, Claude Code, Codex, Cline) yerel modellerle çalıştırmak istiyorsan; VRAM'e sığmayan MoE'leri RAM/SSD akışıyla denemek, tek tıkla ajan bağlamak ve Apache-2.0 ile verinin makinede kalmasını önemsiyorsan. Sürüm sabitlemeyi ve gerekirse llama.cpp'ye dönmeyi kabul ediyorsan.
- ❌ **Kullanma:** Çok kullanıcılı üretim servisi, güvenilir çoklu GPU veya desteklenen aileler dışında herhangi bir GGUF gerekiyorsa; sıfır sürprizli kararlılık, Intel Mac/CPU'da hız veya bağımsız doğrulanmış 2x hız garantisi bekliyorsan.
