# inferrax — Apple Silicon için saf Rust + Metal 4.1 LLM çıkarım ve sunum motoru; Python/MLX/llama.cpp olmadan 95B MoE modellerini ~23 GiB RAM'de çalıştırır (eski adı inferrex)

**Repo:** https://github.com/erfanzar/inferrax · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Inferrax, Apple Silicon macOS'ta çalışan bağımsız bir Rust + Metal çıkarım motorudur (inference — hazır modeli çalıştırma): MLX SafeTensors dosyalarını, önceden paketlenmiş `.rax` kontrol noktalarını ve Hugging Face depolarını doğrudan okur; Python, MLX çalışma zamanı ya da llama.cpp bağımlılığı yoktur. OpenAI ve Anthropic uç noktalarıyla uyumlu bir sunucu sunar ve 95B-A7B MoE (uzmanlar karışımı) kontrol noktalarını yaklaşık 23 GiB birleşik bellekle, macOS takası (swap) olmadan çalıştırır. Geliştirme ve kıyaslar esas olarak Apple M5 Max/Pro (Metal 4.1 NAX) üzerindedir; M1-M4 kapsamı hâlâ sertleştirilmektedir.

## Kullanım alanları
- Büyük MoE'yi küçük Mac'te koşma: 95B-A7B'yi `--quant mxfp4 --expert-cap 19g` ile 32-36 GiB Mac'te ~23 GiB tepe bellek ve sıfır swap ile sunma
- Ajan CLI'larını yerel modelle besleme: `inferrax launch claude|codex|opencode|hermes|xerxes --model ...` — sunucu arkada açılır, ajan bağlanır
- Hızlı yerel sohbet/sunucu: `serve` ile OpenAI (`/v1/chat/completions`) ve Anthropic (`/v1/messages`) uyumlu uç noktalar, görme (vision) girdisi, önbellekli çoklu oturum
- Model paketleme: `pack` ile herhangi bir dizini ya da HF reposunu önceden nicemlenmiş (quantized) tek dosyalık `.rax`'e çevirme, `inspect --verify` ile SHA-256 doğrulama, `push` ile HF Hub'a gönderme
- Spekülatif hız: DFlash2/MTP taslak başlıklarıyla doğrulanmış tahmin (speculation) — Qwen4-35B-A3B'de 321 tok/s'ye kadar (INT8 KV) iddiası
- Kıyas/audit: `bench` yerleşik mikro kıyas; `BENCHMARKS.md` MLX/LM Studio ile yöntemi ve tekrar komutlarını verir

## Avantajlar
- Bellek sınırı gerçek bir özellik: sınırlı SLRU uzman havuzu, 46,55 GiB'lik kontrol noktasını 23,19 GiB tepeyle çalıştırır; daha sıkı tavan hızı yumuşakça düşürür, OOM/swap yapmaz (0 B swap iddiası tüm süpürmelerde)
- Bağımsız yığın: saf Rust HF istemcisi (Range resume, HF önbelleği reuse, `--offline`), MLX SafeTensors doğrudan okuma; Python/MLX/llama.cpp yok
- Platforma derin optimizasyon: Metal 4.1 NAX16/NAX64, grouped MoE çekirdekleri, Waves (4 çekirdekli) önbellek; M5 Max'te MLX'e göre 2,2-3,9 kat decode hızı iddiaları yöntemiyle belgeli
- `.rax` biçimi: 256 bayt hizalı, gömülü config/tokenizer/görme ayarları ve SHA-256 özetleriyle yeniden nicemleme gerektirmeyen tek/parçalı kontrol noktaları
- Ajan başlatıcılar: claude/codex/opencode/hermes/xerxes için otomatik port, zararsız birleştirilen yapılandırma ve arka planda sunucu; maliyet/kullanım HUD ile izlenebilir
- MIT lisans, 317 test (265 + 52 surgecore), vision için ImageIO/CoreGraphics ile yerel görüntü kodlama; kıyaslar tekrarlanabilir komutlarla

## Dezavantajlar
- Çok yeni ve tek katkıcı: 22 Aralık 2026'da açıldı, v0.1.1 26 Aralık'ta; 1 katkıcı, 20 açık issue — bakım riski tek kişide, sürüm 0.1.x olgunluk sinyali zayıf
- Yalnız Apple Silicon macOS: Metal 4.1 esas; Metal 4.0/3.2 yedek yolları ve M2 Pro topluluk raporları var ama M1-M4 donanım kapsamı "hâlâ sertleştiriliyor" — CUDA/Linux/Windows yok
- Yalnız çıkarım: eğitim/fine-tune yok; desteklenen mimariler sınırlı (Inkling-2, Mistral Large 5, Qwen4 MoE, Qwen3.5/Qwen3.Next) — yeni mimari = beklemek
- İddialar M5 Max'e bağlı: hız/bellek sayıları 64 GiB M5 Max üzerinde; kendi Mac'inizde aynı oranları görmeyebilirsiniz, uzun bağlamda (120K) tepe bellek yine ~25-28 GiB
- İsim değişikliği: görev listesindeki `inferrex` artık `inferrax`'e yönleniyor; eski bağlantılar/taşıma adımları karışıklık yaratabilir
- Dağıtım olgunluğu: `cargo build --release --locked` ile kendi derlemeniz gerekir; imzalı hazır paket ve otomatik güncelleme belgelenmemiş

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **916** · Fork: **69** · Açık issue: **20** · Son commit: [2026-12-26](https://github.com/erfanzar/inferrax/commit/122c14fdf2414d1f97b5277ca21e477320c1ff1d) · Son sürüm: [v0.1.1](https://github.com/erfanzar/inferrax/releases/tag/v0.1.1) (2026-12-26) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/erfanzar/inferrax)
- Değerlendirme (2026-12-27): **aktif** — 22 Aralık'ta açıldı, 26 Aralık'ta v0.1.1 çıktı; tek katkıcı ve v0.1 olgunluğuyla tempo tek kişiye bağlı.

## Best practices
- **Senaryo:** 95B MoE'yi 32 GiB Mac'te sunma → **Nasıl kullanılır:** `--quant mxfp4 --expert-cap 19g --max-model-len 131k` ile başlatın; tepe belleği HUD/`phys_footprint` ile izleyin, tavan arttıkça hızın nasıl değiştiğini `BENCHMARKS.md` tablolarıyla karşılaştırın
- **Senaryo:** Yerel modelle kod ajanı koşma → **Nasıl kullanılır:** `inferrax launch claude --model <model> --max-model-len 131k --kv-cache int8`; sunucu arka planda, ajan kendi yapılandırmasını korur, çıkışta temiz kapanış
- **Senaryo:** Modeli tek dosyada taşıma → **Nasıl kullanılır:** `pack <dizin> --out model.rax --quant mxfp4`, sonra `inspect --verify` ile özetleri doğrulayın; HF'ye `push` ile gönderin
- **Senaryo:** Doğruluk kontrolü → **Nasıl kullanılır:** Nicemleme kalitesini `examples/quant_kld.rs` ile MLX BF16 referansına karşı ölçün; INT8-row ile MXFP4 arasındaki KLD farkını görmeden üretimde MXFP4'e geçmeyin
- **Senaryo:** Hız iddiasını kendi makinenizde sınama → **Nasıl kullanılır:** `bench` ve `benchmarks/compare.py` komutlarını olduğu gibi çalıştırın; M5 Max sayıları kendi donanımınızda garanti değildir

## Alternatifler
- **Apple MLX (+ mlx-lm/mlx-vlm)** — olgun, geniş topluluk ve çok makine desteği istiyorsan; ama tam model yükleme 95B'de 42,6 GiB ve swap yapar, sınırlı uzman ikameti (residency) yoktur
- **LM Studio (Splash/oMLX)** — hazır uygulama deneyimi ve tek tık model yönetimi istiyorsan; en yüksek hız bazı senaryolarda yakın ama bellek yükleme yavaş ve tavanları aşamaz
- **llama.cpp** — GGUF ekosistemi, Linux/Windows/CUDA ve geniş mimari desteği lazımsa; MLX SafeTensors'i doğrudan okuyamaz, Mistral Large 5 henüz yok
- **Ollama** — tek komutluk kurulum ve model kütüphanesi kolaylığı istiyorsan; büyük MoE'de sınırlı uzman tavanı ve Metal 4.1 NAX yolu yoktur

## Karar özeti
- ✅ **Kullan:** Apple Silicon Mac'te, özellikle 32-36 GiB RAM'de 95B MoE'yi swap'sız koşmak ya da yerel modelle kod ajanlarını (claude/codex/opencode) beslemek istiyorsan; kıyasları kendi makinenizde doğrulayacaksan.
- ❌ **Kullanma:** Linux/Windows/CUDA ya da Intel Mac'te çalışman şartsa; M1-M4'ü üretimde aynen güveneceksen; imzalı hazır paket/otomatik güncelleme bekliyorsan; eğitim ya da desteklenmeyen bir mimari lazımsa.
