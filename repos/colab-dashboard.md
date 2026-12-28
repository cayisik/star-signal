# colab-dashboard — Colab GPU'larını yerel OpenAI/Anthropic ağ geçidine ve MCP sunucusuna çeviren masaüstü uygulaması

**Repo:** https://github.com/mbilalbenli/colab-dashboard · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Google Colab GPU'larını (T4, L4, A100, H100, G4) tek yerel portta (`:8765`) OpenAI ve Anthropic uyumlu bir API ağ geçidine dönüştürür; aynı zamanda 10 araçlı yerleşik bir MCP (Model Context Protocol — ajanların araç çağırması için standart) sunucusu çalıştırır. Gelen istek uyuyan GPU sanal makinesini otomatik uyandırır, boşta kalanı kapatır ve günlük/oturum Compute Unit (CU — Colab'ın işlem birimi) limitine gelince durdurur. Dört bağımsız servis yönetir: çok modlu sohbet/görme (`qwen_vl`), görüntü üretimi (`flux`), Türkçe/çok dilli ses sentezi (`tts_tr`) ve headless Blender GPU render hattı (`blender`).

## Kullanım alanları
- Claude Code, Codex CLI veya OpenAI SDK'larını Colab'daki açık ağırlıklı modele bağlamak: `/anthropic` ve `/openai/v1` uç noktalarına yönlendirmek.
- Türkçe TTS (metinden konuşmaya) üretimi: XTTS-v2, Chatterbox, F5-TTS Turkish, MMS ve Piper ONNX sesleriyle referanstan ses klonlama dahil.
- Görüntü üretimini yerel araç zincirinden çalıştırmak: Flux modelleri, LoRA ve referans görsellerle.
- Blender sahnesini Colab GPU'sunda Cycles ile render etmek: `colab-blender` CLI'sı ve ajan skill'i üzerinden preview/render/export.
- Colab maliyetini izlemek ve kontrol etmek: tüm makineleri görme, canlı GPU/VRAM/sıcaklık telemetrisi, 24 saat/7 gün/30 gün CU harcama geçmişi.
- Model ağırlıklarını Google Drive'da önbelleklemek (`HF_HOME`), böylece her açılışta indirme beklememek.

## Avantajlar
- **Tek port, çift protokol:** `:8765` üzerinde hem OpenAI (`/openai/v1`) hem Anthropic (`/anthropic`) istemcileri; opsiyonel API anahtarı ile koruma. Claude Code ve Codex aynı geçide bağlanır.
- **Ajan hazır:** `:8766/mcp` HTTP veya stdio üzerinden 10 MCP aracı; canlı denetim günlüğü ve isteğe bağlı elle onay modu. Yanıtı kopyalanabilir `mcp_config.json` parçacıkları verir.
- **Maliyet freni:** Auto-Wake (istekte uyandırma) + arka planda çalışan bekçi (watchdog) boşta kapatma, günlük/oturum CU limiti ve her makineyi (uygulama dışından açılanlar dahil) durdurabilme; tepsiden onay adımı yanlışlıkla durdurmayı zorlaştırır.
- **Dört servis tek panelde:** sohbet/görme, görüntü, Türkçe TTS ve Blender; her biri ayrı VM'de, ayrı API anahtarı ve fetih limitiyle. Blender servisi OpenAI/Anthropic rotalarına açılmaz.
- **Görünürlük:** Her Colab makinesinde canlı GPU kullanımı, VRAM, sıcaklık, güç, RAM/disk; hesap bazlı CU geçmişi (35 gün saklama) ve çok hesaplı (multi-account) makine listesi (v0.7.1).
- **Güvenlik sertleştirmesi:** Loopback dışı Host/Origin isteklerine 403 (DNS rebinding ve tarayıcıdan ücretsiz VM açtırma koruması), günlüklere sızan tokenları maskeleme, SHA-256 ile doğrulanan güncelleyici, 0600 izinli yapılandırma.

## Dezavantajlar
- **Çok genç ve tek kişilik ağırlıklı:** 5 Aralık 2026'da açılmış, 15 yıldız, 4 fork, 2 katkıcı (biri 280, diğeri 3 commit). Topluluk testi ve uzun dönem bakım garantisi yok; otobüs faktörü yüksek.
- **macOS için hazır kurulum yok:** Linux (AppImage/.deb) ve Windows (.exe/.msi) hazır paket var; macOS'ta kaynaktan derleme gerekir — Rust, Bun, uv ve Tauri sistem kütüphaneleriyle ağır bir kurulum.
- **Colab bağımlılığı ve CU maliyeti:** GPU kapasitesi olmayabilir (`NO_RUNTIMES`), ilk açılış dakikalar sürer, A100/H100 hızla CU yakar. Uygulamayı kapatmak uzak VM'i durdurmaz; unutulan makine faturayı büyütmeye devam eder.
- **Doğrulama boşlukları:** Blender için varsayılan L4 canlı VM'de doğrulanmamış (sadece T4/Linux'ta uçtan uca test edilmiş); Windows derlemesi canlı VM'e karşı denenmemiş. Açık issue'lar arasında Windows'ta arka planda tekrarlayan konsol/PowerShell penceresi yanıp sönmesi (#18) ve arayüz sadeleştirme (#19) var.
- **Blender exec riski:** `colab-blender exec` VM'de root olarak çalışır ve tüm Drive bağlıyken kod çalıştırır; README'nin kendi uyarısıyla yalnızca güvendiğiniz kodu çalıştırın.
- **Kurulum ve model lisans karmaşıklığı:** Drive OAuth, HF token'ı (kapılı modeller için) ve her servisin ayrı Python bağımlılık pinleri ayrı adımlar ister. Model ağırlıkları MIT değildir; her HF modelinin kendi lisansı var, BILGE modellerinde kamuya açık demoda "Built with Bilge" zorunluluğu ve demo kaldırma uyarısı bulunuyor.

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **18** · Fork: **4** · Açık issue/PR: **3** · Son commit: [2026-12-18](https://github.com/mbilalbenli/colab-dashboard/commit/af9c284a1f4e1e68544016f20edcf3d67f44bc40) · Son sürüm: [v0.7.1](https://github.com/mbilalbenli/colab-dashboard/releases/tag/v0.7.1) (2026-12-18) · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/mbilalbenli/colab-dashboard)
- İlk incelemedeki değerlendirme: aktif ama çok genç ve tek geliştirici ağırlıklı

## Best practices
- **Senaryo:** Claude Code/Codex'i Colab modeline bağlamak → **Nasıl kullanılır:** Önce Ayarlar'da günlük CU limiti ve boşta kapatma süresini yazın, yerel API anahtarını açın; sonra Claude Code'u `http://127.0.0.1:8765/anthropic`, Codex/OpenAI SDK'yı `http://127.0.0.1:8765/openai/v1` adresine yönlendirin. İlk isteğin VM açılışı + model indirme nedeniyle dakikalar sürebileceğini varsayın.
- **Senaryo:** Türkçe ses sentezi / görüntü üretimi → **Nasıl kullanılır:** Modeli **Models** sihirbazıyla ekleyin; ağırlıkları Drive önbelleğe alın, kapılı modelde salt-okunur HF token'ı kullanın. VRAM'i yetmeyen model sihirbazda engellenir, yine de ilk canlı çalıştırmada doğruluğu kontrol edin.
- **Senaryo:** Blender render işi → **Nasıl kullanılır:** `colab-blender status --json` ile `drive_mounted` değerini kontrol edin, `drive:` yollarını ancak Drive bağlıysa kullanın; `exec` yalnızca kendi kodunuz için, preview'ı düşük örneklemeyle alıp sonra tam render'a geçin. VM faturası siz durdurana kadar işler.
- **Senaryo:** Maliyeti unutmayıp kontrol etmek → **Nasıl kullanılır:** CU geçmişi grafiğini ve Machines sayfasını düzenli kontrol edin; uygulama dışından açtığınız not defterlerini de aynı listede görüp tek tuşla durdurun. Tepsi menüsü "Stop all VMs/Quit" onayında isteği iptal etmeyi bilin — quit etmek uzak VM'leri kapatmaz.
- **Senaryo:** Ajanlara MCP üzerinden GPU işi yaptırmak → **Nasıl kullanılır:** MCP sayfasından `mcp_config.json` parçasını kopyalayın; hassas kurulumlarda manuel onay modunu (`require_approval`) açın ve denetim günlüğünü izleyin. Diagnostik dışa aktarırken token'ların maskelendiğini doğrulayın.

## Alternatifler
- **stdevMac/colab-forge** — benzer Tauri tepsi uygulaması, 17 araçlı MCP ve LoRA eğitimi dahil. Eğitim de gerekiyorsa ya da daha geniş MCP araç kümesi istiyorsanız bunu seçin.
- **google-colab-cli (resmî) + manuel notebook/SSH tüneli** — geçit katmanı olmadan doğrudan Colab. Ara sıra tek notebook çalıştırıyorsanız en sade yol; API sunumu ve otomatik uyandırma yok.
- **ColabLLM / colabinet / velaia/colab-llm** — yalnızca LLM çıkarımı odaklı, vLLM/ExLlama/llama.cpp tabanlı hafif çözümler. Sadece sohbet modeli yeterliyorsa ve dört servislik panel gerekmiyorsa bunu seçin.
- **RunPod / Vast.ai / Modal** — Colab CU'sunun öngörülemezliği olmadan kiralanan GPU. Üretimde sürekli açık servis veya SLA gerekiyorsa Colab yerine bunları seçin.
- **Yerel Ollama / llama.cpp** — modeliniz yerelde sığıyorsa Colab karmaşıklığı, CU maliyeti ve gizlilik ödünleşmesi olmadan çalışır.

## Karar özeti
- ✅ **Kullan:** Colab CU'nuz varken Claude Code/Codex/Open WebUI'a yerel GPU modeli sunmak, Türkçe TTS/görüntü/Blender renderi tek panelden maliyet izlemeyle denemek istediğinizde.
- ❌ **Kullanma:** macOS'ta hazır kurulum beklerken, üretim/kritik serviste, Colab CU ücreti ödemek istemediğinizde veya tek LLM çıkarımı için hafif bir vLLM çözümü yeterliyse.
