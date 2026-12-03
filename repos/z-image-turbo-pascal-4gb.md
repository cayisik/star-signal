# z-image-turbo-pascal-4gb (Sınırsız Foto) — 4 GB Pascal kartta Q8_0 Z-Image-Turbo'yu çalıştıran, her sayısı ölçülmüş Windows paketi

**Repo:** https://github.com/alexturkey/z-image-turbo-pascal-4gb · **Dil:** Python (kurulum/üretim betikleri; motor C++/CUDA yamaları) · **Lisans:** Apache-2.0 (motor yamaları MIT)

## Ne işe yarar?
Z-Image-Turbo'yu (6,6 GB Q8_0 GGUF) 4 GB VRAM'li GTX 1050 Ti'de, 768x1344 çözünürlükte, tam kalitede çalıştıran Windows kurulumu. stable-diffusion.cpp motoruna eklenen üç yamayla (refiner bloklarının adım başına bir kez çalışması, cuDNN float32 VAE, görseli tek parçada çözme denemesi) görsel başına süre 261,6 s'den 193–228 s'ye, VAE aşaması 23–36 s'den 8–16 s'ye iniyor. Her iddia `run.json`, `PIXEL_SHA256` ve repodaki kanıt loglarıyla bağlı; aynı tohum aynı pikseli veriyor.

## Kullanım alanları
- Elindeki 4 GB NVIDIA laptopla buluta gitmeden görsel üretmek.
- Yerel/offline çalışma gereken işler (görsel ve istem makineden çıkmıyor).
- Eski/ucuz donanımı değerlendirmek: 1050 Ti + 16 GB RAM.
- Aynı seed'le tekrarlanabilir üretim; piksel hash'iyle çıktı doğrulamak.
- 4 GB'ta Z-Image denemek isteyenler için ölçüm referansı; motor yamalarını kendi kartına uyarlamak.
- Claude Code/Codex/Cursor gibi bir ajanla adım adım kurmak.

## Avantajlar
- **Nadir ve ölçülmüş kombinasyon:** 4 GB kart + Q8_0 (tam kalite) + 768x1344. GPU tepesi 3057–3059 MiB/4096, süre 193–228 s, VAE 8–16 s; Q3/Q4'e düşmeden.
- **Kanıt disiplini:** her satırın arkasında komut ve dosya var; `run.json` (aşama süreleri, `vae_path`, komut), `PIXEL_SHA256`, `compare.py`, 300 KB'lık motor logları repoda.
- **Tekrarlanabilirlik:** aynı seed + aynı VAE yolu aynı pikseli veriyor (iki çift bağımsız çalıştırmayla `SAME_PIXELS`); HDD/SSD farkı bile test edilmiş.
- **Dürüst sınır listesi:** "ölçülmedi" etiketleri, `RELATED.md`'de başkalarının işi atıflı, PSNR'in kendi CPU decode'una göre olduğu açıkça yazılı.
- **Kurulum otomasyonu:** iki komut; `models.lock.json` sha256 pinli, kesilen indirme `.part`tan devam ediyor, Preflight bloğu ve `ERROR: ... Fix: ...` satırları.
- **Motora gerçek katkı:** refiner tekrarı (2–8. adımlar ~1,3 s hızlı, piksel aynı), cuDNN F32 VAE (PSNR 38–43 → 71–73 dB), tek parça VAE; 12 yama MIT ve uygulama sırası yazılı.
- **Ajan ve çok dil:** `AGENTS.md` + `AGENT_METHOD.md`, 30 dilde README, issue/PR şablonları, Apache-2.0 + NOTICE.

## Dezavantajlar
- **Tek donanım, tek işletim sistemi:** yalnız GTX 1050 Ti 4 GB + Windows 10/11. Linux, macOS, AMD ve Apple Silicon yok; AMD/Linux topluluk testi ayrı ve yamasız upstream motorla. Açık tek issue (#4) Apple M4 Pro'da Draw Things yolunu soruyor, yanıtsız.
- **Yavaş:** görsel başına 3–4 dakika; 8 adım, cfg 1.0, euler/simple sabit ve düşürülemez (model 8 adım için damıtılmış). Toplu iş için gece kuyruğu gerekir.
- **RAM'i bitiriyor:** motor ~10,7–10,9 GB RAM tutuyor, boş RAM 418–545 MiB'e iniyor; çalışırken makine başka işe yaramaz. 16 GB altı test edilmedi.
- **Kurulum ağır:** ~12,2 GB indirme, ölçülen 29 dakika, ~14 GB boş disk. SSD şart; HDD'de görsel başına 325–378 s ölçülmüş.
- **cuDNN lisansı:** NVIDIA EULA'sı altında, varsayılan olarak indirilir; kabul etmeyen `--no-cudnn` ile eski yavaş VAE yoluna düşer (VAE 23–36 s).
- **Motor sm_61'e özel:** başka kart için kendi CUDA derlemesi gerekir (CMake + CUDA 12.8 + cuDNN); yamaların çoğu Pascal'a özel, taşınacağı garanti değil.
- **Genç ve tek bakımcı:** 14 Kasım'da açıldı, 2 günlük, 6 commit; tek dış issue yanıtsız, üretimde kullanım kanıtı yok. 30 dil README yapay zekâ destekli çeviri, sürüklenme riski.
- **Kalite ölçümü dar:** PSNR bağımsız bir referansa değil, kendi motorunun CPU decode'una göre; prompt sadakati kısmi, görsel içi metin ve gerçek mekânlar değerlendirilmemiş.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **206** · Fork: **42** · Açık issue/PR: **0** · Son push: 2026-11-28 · Son sürüm: **v0.3.0** (2026-11-25)
- Son commit: **16 Kasım 2026** (`53b524f`) · Yıldız: **123** · Fork: 21 · Açık issue: **1** (#4) · Son sürüm: **v0.2.0** (14 Kasım; motor zip'i 85 indirme)
- Oluşturulma: 14 Kasım 2026 · 2 gün · 6 commit · 187 dosya · 2,6 MB · Python 89 KB
- Değerlendirme: **aktif ve yeni** — günlük commit, hızlı dokümantasyon, 21 fork; bağımsız doğrulama ve olgunluk yok

## Best practices
- **Senaryo:** Elindeki kart uygun mu → **Nasıl kullanılır:** Önce `nvidia-smi --query-gpu=name,memory.total --format=csv` çalıştır; 4 GB Pascal değilse 12 GB'ı indirme, `docs/OTHER_GPUS.md`deki yolu seç.
- **Senaryo:** Temiz kurulum → **Nasıl kullanılır:** Boş klasör, SSD ve ~14 GB boş disk; kurulum sırasında tarayıcı/OBS kapalı. Kesilirse aynı komutu tekrar çalıştır, `.part`tan devam eder; `models.lock.json` hash'lerini elle düzenleme.
- **Senaryo:** cuDNN lisansını kabul etmiyorum → **Nasıl kullanılır:** `python scripts/setup.py --no-cudnn`; her şey çalışır ama VAE eski yolda kalır (VAE aşaması 22–36 s'ye çıkar).
- **Senaryo:** Üretimi doğrulamak → **Nasıl kullanılır:** `prompts/*.txt` + sabit seed kullan; `run.json` içindeki `stages.vae_path` ve `PIXEL_SHA256`ı `docs/MEASUREMENTS.md` ile karşılaştır; fark varsa `scripts/compare.py` ile iki görseli kıyasla.
- **Senaryo:** Toplu üretim → **Nasıl kullanılır:** Tek seferde tek görsel (ikinci iş OOM/yavaş), gece kuyruğu kur, her çıktıyı `outputs/` dışına taşı; makineyi başka iş için kullanma.
- **Senaryo:** Kartım farklı → **Nasıl kullanılır:** Betikleri uyarlamaya çalışma; `sd-cli`yi doğrudan çağır (`docs/OTHER_GPUS.md` §3) ya da `docs/BUILD.md` ile kendi mimarin için derle.

## Alternatifler
- **stable-diffusion.cpp (upstream `sd-cli`)** — Linux, AMD/Vulkan, Metal; yamasız ve daha yavaş, ama tek platforma bağlı değil.
- **ComfyUI + GGUF** — düğüm tabanlı iş akışı, LoRA/ControlNet; 4 GB'ta VRAM yönetimi elle, bu repo kadar ölçülmüş değil.
- **Draw Things (macOS/iOS)** — Apple Silicon'da Z-Image Turbo 6-bit; macOS'ta bu reponun yerine geçen yol (issue #4).
- **wan22-pascal-4gb** — aynı yazarın video modeli; video üretiyorsan.
- **Bulut GPU (RunPod, Replicate, fal)** — hız ve ölçek; yerel gizlilik ve sıfır maliyet yok.

## Karar özeti
- ✅ **Kullan:** Elinde 4 GB Pascal (1050 Ti sınıfı) + 16 GB RAM'li Windows laptop varsa, görsel başına 3–4 dakika kabul edilebilirse, yerel/ücretsiz üretim ve ölçülmüş/tekrarlanabilir çıktı önemliyse.
- ❌ **Kullanma:** Windows/NVIDIA dışı bir hedefin varsa (macOS, Linux, AMD); saniyeler mertebesinde hız gerekiyorsa; makineyi çalışma sırasında başka iş için kullanacaksan; üretim SLA'sı/uzun vadeli destek istiyorsan; farklı kartta C++/CUDA derlemesiyle uğraşmak istemiyorsan.
