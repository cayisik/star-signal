# Edge0 — SSD'den ağırlık akıtarak 145B/120B seyrek MoE modellerini tek tüketici GPU'sunda veya 64 GB Mac'te çalıştıran çıkarım motoru

**Repo:** https://github.com/Edge0-AI/Edge0 · **Dil:** C++ · **Lisans:** Apache-2.0 (kod; modeller ayrı lisanslı)

## Ne işe yarar?
Edge0, seyrek (MoE) büyük dil modellerinin tüm ağırlıklarını belleğe sığdırmak yerine uzman katmanlarını SSD'de tutup yalnızca gerekenleri akıtan bir çıkarım çerçevesi. Bir "ön yönlendirici" (prerouter), hangi uzmanların yükleneceğini bir adım önceden tahmin edip diskten okumayı hesaplamayla örtmeye çalışır. `edge0-infer` motoru; CLI, OpenAI/Anthropic uyumlu yerel sunucu ve Windows/macOS için Edge0 Chat masaüstü uygulamasını tek programda birleştirir. Depo ayrıca Edge0-145B/120B (Qwen3.8-Flash-Next tabanlı, 4 bit "latent MoE") ve önceki 35B/8B modellerinin ağırlık paketlerine ve teknik rapora (arXiv:2609.18063) bağlantı verir.

## Kullanım alanları
- Tek NVIDIA GPU'sunda (CUDA 13; 24 GB VRAM + ~20 GiB RAM bütçesiyle) 120B–145B sınıfı modeli çalıştırıp yerel ajan/kodlama denemek
- 64 GB Apple Silicon Mac'te Metal üzerinden aynı modelleri sunmak (`serve` veya `chat`, iki kart için ikinci GPU'yu uzman katmanı olarak ekleme)
- Yerel OpenAI/Anthropic uyumlu uç noktayı Open WebUI, IDE veya kendi ajan istemcisine bağlamak
- 35B/8B modelleri iOS, Android, macOS ve Windows'ta (CPU/Vulkan/Metal) çalıştırmak
- Görüntülü kullanım: `mmproj-BF16.gguf` görü kodlayıcısı ile sohbete `/image` veya `image_url` göndermek
- SSD'den uzman akıtma ve yönlendirme tahmini üzerine araştırma/deney yapmak (Apache-2.0 kod, teknik rapor)

## Avantajlar
- Kategoride az rastlanan hedef: 120B–145B seyrek modeli tek 24 GB kartta veya 64 GB Mac'te çalıştırabiliyor; topluluk ölçümlerinde RTX 3090'da ~52,8 tok/s, M2 Ultra'da ~57 tok/s gibi gerçek sayılar var
- Teknik iddialar somut: `--mmap-experts`, `--resident-budget-gib`, `--vram-reserve-mib`, `--spec` gibi bellek/VRAM denetim bayrakları belgelenmiş; iki GPU (NVLink'siz) desteği var
- Tek çıkarım programı (`edge0-infer`) + masaüstü uygulaması + OpenAI/Anthropic uyumlu API; 16 Kasım haftasından beri araç çağrısı hatalarını standart biçimde dönüyor
- Hızlı sürüm ritmi: Eylül başındaki ilk çıkıştan bu yana 8 haftada v0.1.1'den v0.3.2'ye; 1.500+ fork ve 10+ düzenli katkıcı
- Kaynak kod Apache-2.0, motor çatalı Strata MIT; sır/telemetri tartışması olmadan kendi donanımında yerel çalışır
- Altı dilli README, ayrıntılı kurulum/sorun giderme ve test preset'leri (`ctest --preset cpu`) mevcut

## Dezavantajlar
- Çok genç ve kırıcı: ilk sürüm 8 Eylül 2026; Python çerçevesi ve platform başına motorlar 4 Kasım'da `edge0-infer` lehine terk edildi (`pre-edge0-infer` etiketi), API ve yapılandırma hâlâ değişiyor
- Kalite iddiaları bağımsız doğrulanmamış: tablodaki Qwen/DeepSeek/Claude sayıları Edge0'ın kendi iç ölçümü; Edge0-120B için README (51,3 / 75,3) ile duyuru (53,6 / 81,3) farklı sonuç veriyor
- Bağımsız testler daha temkinli: CArouter GB10'da 120B'nin kodlamada Qwen3.8-27B ile başa baş (28/50 vs 29/50), talimat izleme (483/541 vs 508) ve araç çağırmada (382/500 vs 402) geride olduğunu, tek istekte 40 tok/s verdiğini raporladı; porsync RTX 5060 Ti 16 GB'da modelin sığdığını ama güvenilir kodlamanın çözülmediğini (27/50 ve 21/50) yazdı
- Donanım/OS sınırı: 145B/120B yalnızca Linux/Windows + NVIDIA CUDA 13 veya Apple Silicon Metal; Android/iOS yalnızca 35B'yi destekliyor, 8B için native motor henüz yok; iki ayrı bileşenin (edge0-strata + edge0-infer) kaynaktan derlenmesi gerekiyor
- "Laptop'ta 145B" iddiası eksik çerçeveli: 24 GB VRAM yanında ~20–31 GiB sistem RAM'i ve hızlı SSD gerekiyor; RAM yetersizse `--mmap-experts` hıza mal oluyor
- Lisans tuzakları: kod Apache-2.0 olsa da Edge0 model katkıları "Edge0 Community Model License 1.0" ile geliyor; model satışı, ücretli çıkarım hizmeti ve bağımsız ticari kodlama/ofis asistanları için ayrı yazılı izin gerekiyor; Qwen üst kaynak şartları ayrıca geçerli
- Bilinen açık hatalar: M2 Ultra'da Metal sürümünün prefill sırasında çıkması (#322), Windows'ta araç içeren isteklerde çökme (#244), Windows imzasız çalıştırılabilir dosyalarını engellemesi (#207), AMD/Vulkan talebi (#197) ve iOS örnek uygulama donmaları (#363)

## Repo sağlığı
- **Canlı 2026-12-21:** Son commit: 2026-12-01 · Yıldız: **11.248** · Açık issue/PR: 15 · Son sürüm: **v0.3.2** (2026-11-28)
- Değerlendirme: aktif — 8 Eylül 2026'da açıldı, ~3,5 ayda 11,2 bin yıldız; son 2 ayda 5+ sürüm ve neredeyse günlük commit; ancak son commit 20 gün önce, açık issue sayısı düşük ve sorunlar ağırlıklı olarak platform/performans raporları
- Diğer: 1.505 fork · 666 izleyici · 1 açık PR · varsayılan dal `main` · GitHub Releases'te Windows/macOS uygulaması

## Best practices
- **İlk deneme (tek NVIDIA kart):** Depoyu klonla, `edge0-strata` için Linux/Windows derleme adımlarını, ardından `edge0-infer` derlemesini izle; model klasörünü (ör. `Edge0-145B-q3k`) tek başına `edge0-infer serve --model ...` komutuna ver, `Listening: http://127.0.0.1:8000` satırını gör, `curl` ile `edge0_145b` model adını kullanarak duman testi yap.
- **Bellek sıkışıksa:** Önce `model.json` içindeki `args` üzerinden `--vram-reserve-mib` ve `--expert-cache` değerlerini ayarla; RAM 20 GiB'i geçmiyorsa statik `expert-profile.bin` ile `--resident-budget-gib 20 --mmap-experts` kullan; ikinci NVIDIA kart varsa `--peer-device 1 --peer-reserve-mib 1024 --peer-slots 0` ekleyip sunucuyu `serve/server.py --config` ile başlat.
- **Kaliteyi kendin ölç:** README tablosuna güvenmeden kendi 10–20 görevlik kodlama/araç çağırma setinle 120B ve 145B'yi Qwen3.8-27B (llama.cpp/Ollama) ile karşılaştır; özellikle talimat izleme ve gereksiz araç çağırma hatalarına bak.
- **Üretim öncesi lisans kontrolü:** Ticari ürün veya müşteriye çıkarım hizmeti planlıyorsan Edge0 model lisansını ve Qwen üst şartlarını hukukla incele; yalnızca dahili kullanım/araştırma ise `licenses/edge0-model/` altını oku.
- **Güncelleme disiplini:** Sürümler arası yapılandırma değiştiği için çalışan sürümü (tag/commit) sabitle; `ctest --preset cpu -L "L0|L1"` testlerini kendi derlemende çalıştır, açık issue'lardaki platform hatalarını (#322, #244) kendi donanımında doğrula.

## Alternatifler
- **llama.cpp / Ollama** — model belleğe sığıyorsa (≤32B sınıfı) veya 35B altı yeterliyse: olgun, kolay kurulan, geniş donanım destekli seçim
- **vLLM / SGLang** — sunucu sınıfı GPU'lar ve yüksek eşzamanlılık için; masaüstünde akıtma derdi yok
- **Strata (Niko1221) / diğer GGML tabanlı motorlar** — Edge0'ın çatalının üzerine kurulduğu temel; Edge0'ın kendi modelleri ve latent MoE desteği gerekmiyorsa daha az katman
- **MLX / MLX-LM (Apple Silicon)** — yalnızca Mac'te sığan modeller için; Edge0'ın Mac yolu da Metal/MLX tabanlı
- **Qwen3.8-Flash-Next / Qwen3.8-27B doğrudan** — kalite taban çizgisi ve bağımsız testlerde 120B'ye yakın/üstün olduğu raporlanan daha küçük model

## Karar özeti
- ✅ **Kullan:** 120B–145B sınıfı seyrek bir modeli elindeki tek 24 GB NVIDIA kartta veya 64 GB Apple Silicon Mac'te denemek istiyorsan; yerel/offline ajan ve araştırma amaçlı deney yapıyorsan; kırıcı değişiklikleri ve kendi derleme/ölçüm sorumluluğunu kabul ediyorsan.
- ❌ **Kullanma:** Kararlı, düşük bakım maliyetli bir çıkarım sunucusu arıyorsan; modelin ≤32B olması yeterliyse; bağımsız doğrulanmış benchmark şartıyla tedarik yapıyorsan; ticari kodlama/ofis asistanı veya ücretli model hizmeti planlıyorsan (ayrı lisans izni gerekir); yalnızca AMD GPU veya ARM dışı Windows/Android üzerinde 120B+ istiyorsan.
