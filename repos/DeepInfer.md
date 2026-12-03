# DeepInfer — DeepSeek'in üretimde kullandığı, V4.1-Flash'a özel yüksek performanslı çıkarım çerçevesinin açık kaynak çekirdeği

**Repo:** https://github.com/deepseek-ai/DeepInfer · **Dil:** Python (+ C++/CUDA) · **Lisans:** Apache-2.0

## Ne işe yarar?
DeepSeek'in kendi büyük ölçekli servisini çalıştıran çıkarım motorunun açık kaynak sürümü. Yalnızca DeepSeek-V4.1-Flash'ı destekliyor ve NVIDIA SM100 (Blackwell) ya da Huawei Ascend 950 üzerinde çalışıyor; Wide-EP MoE, EPLB, DSpark spekülatif kod çözme, SWA sınırlı replay ve deterministik örnekleme gibi üretim optimizasyonlarını taşıyor. Ancak bu "kutudan çıkınca OpenAI uyumlu sunucu" değil: çevrimdışı çıkarım için çekirdek; KV cache, EPD ayrıştırma yönlendirmesi ve DP yük dengelemesi kapsam dışı.

## Kullanım alanları
- DeepSeek V4.1-Flash'ı kendi kümenizde yüksek verimle servis etmek.
- vLLM/SGLang'a katkı için referans: geniş EP, scheduler ve kernel tasarımını okumak.
- Huawei Ascend 950 üzerinde çıkarım (Çin pazarı / ithal ikamesi senaryoları).
- 1M bağlam, ajan/araç çağrısı ve görsel girdi gerektiren üretim işleri.
- Çevrimdışı değerlendirme ve Pareto ölçümü (`eval/`, `examples/sweep`).
- Deterministik / batch-invariant çıkarım gerektiren test ve uyumluluk hatları.

## Avantajlar
- **Üretim kanıtı:** tek küme 155 trilyon token/gün, GPU-saat başına 38$ gelir (off-peak); DeepSeek'in kendi servisinde çalışıyor.
- **Modern optimizasyon seti:** Wide-EP decode (EP64–128) + EPLB, DSpark, SWA bounded replay, async scheduler, batch-invariant ve deterministik sampling, structured outputs (regex/JSON schema/EBNF).
- **Çift donanım:** SM100 ve Ascend 950; Ascend'de çalışan açık kaynak çıkarım yığını sektörde nadir.
- **Kernel yığını:** FlashMLA, DeepGEMM, DeepEP, DeepSelect ve TileLang; submodule olarak sabitlenmiş.
- **Şeffaf mühendislik:** 372 satırlık deployment Q&A; TP/CP'yi neden kullanmadıkları, KV cache'i neden 72+ saat tuttukları ve decode'da neden Wide-EP seçtikleri gerekçeleriyle yazılı.
- **Açık lisans ve ilgi:** Apache-2.0; HN'de 2.355 puan/892 yorum, 25 bin yıldız, 215 açık PR.

## Dezavantajlar
- **Donanım kapısı çok yüksek:** yalnızca SM100 ve Ascend 950 (kodda `sm90` referansı yok, H100/H200 yok). ~510 GB ağırlık; benchmark 4 GPU prefill + 64 GPU decode ile ölçülmüş.
- **Eksik parçalar:** KV cache, VE/Prefill/Decode ayrıştırma yönlendirmesi ve DP load balancer yok; HTTP/OpenAI sunucusu da yok (entrypoint yalnızca `llm.py`, örnekler offline).
- **Tek model:** yalnızca V4.1-Flash; V3.x/R1 veya başka mimariye uyarlamak ciddi mühendislik işi.
- **Derleme yükü:** Python 3.12, GCC ≥13, CUDA 13.2 (`torch==2.13.0+cu132`, `flash-attn-4` beta), CANN 9.2, 6 submodule ve `./build.sh`.
- **Olgunluk düşük:** v0.1.0, toplam 6 commit, tag/release yok, issue tracker kapalı; 215 açık PR'a karşı 25 kapanmış PR'ın yalnızca 2'si birleşmiş — review darboğazı var.
- **Regülasyon riski:** ABD'de 20 Ekim 2026 tarihli DHS kararı DeepSeek ürünlerini federal sivil sistemlerden çıkarıyor; kurumsal kullanımda hukuk kontrolü şart.
- **Doğrulama pahalı:** iddia edilen verim 64 GPU'lu kümede; küçük ekip aynı ölçümü tekrarlayamaz.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **27.598** · Fork: **3.396** · Açık issue/PR: **315** · Son push: 2026-12-02 · Son sürüm: yok
- Son commit: **3 Kasım 2026** · Yıldız: **25.412** · Açık PR: **215** (issue tracker kapalı) · Son sürüm: **yok (v0.1.0)**
- 16 Ekim 2026'da oluşturuldu · ilk commit 20 Ekim · 6 commit · 4 katkıcı · 3.104 fork · 342 dosya · ~3,2 MB · Apache-2.0
- Değerlendirme: **erken aşama / kod bırakımı** — yoğun topluluk ilgisi ve PR trafiği var, ama sürüm yok ve birleştirme hızı düşük.

## Best practices
- **Senaryo:** Kurup denemek → **Nasıl kullanılır:** Ubuntu 24.04 + CUDA 13.2 + GCC 13 + Python 3.12; `git submodule update --init --recursive`, `export DEEPINFER_ACCELERATOR=nvidia`, `./build.sh`; derleme kırılırsa `requirements-nvidia.txt` içindeki torch/flash-attn pinlerine dön.
- **Senaryo:** İlk çalıştırma → **Nasıl kullanılır:** 510 GB ağırlığı `DEEPINFER_HF_MODEL_DIR` ile yerel diske alıp `examples/offline_inference.py` çalıştır; tek GPU'da deneme, 8×B200 sınıfı node'un altında OOM beklenir.
- **Senaryo:** Performans ölçümü → **Nasıl kullanılır:** `examples/sweep/run_sweep.sh` ile Pareto'yu kendi donanımında tekrarla; README'deki 4/64 GPU sonuçlarını tek GPU sonucu gibi okuma.
- **Senaryo:** Üretim servisi → **Nasıl kullanılır:** KV cache (3FS veya kendi deposu), EPD router ve DP load balancer'ı kendin yaz; `deepseek-recipe` ile API protokolünü eşle; autoscaling ve sağlık kontrolünü ekle.
- **Senaryo:** Küme boyutlandırma → **Nasıl kullanılır:** prefill'de mümkün olan en küçük EP2–8/DP2–8, decode'da EP64–128 Wide-EP; TP/CP kullanma (Q&A gerekçeli).
- **Senaryo:** Maliyet planı → **Nasıl kullanılır:** 38$/GPU-saat DeepSeek'in doluluğu ve off-peak fiyatı; kendi doluluk oranınla yeniden hesapla, doğrudan çarpan olarak kullanma.
- **Senaryo:** Uyum → **Nasıl kullanılır:** ABD federal/NDAA kapsamındaysan hukuk ekibiyle doğrula; AB dışı barındırma ve yerel düzenlemeleri kontrol et.

## Alternatifler
- **vLLM** — genel amaçlı, H100/A100 dahil geniş donanım, OpenAI uyumlu sunucu; çoğu ekip için doğru başlangıç.
- **SGLang** — yüksek performanslı servis, RadixAttention, geniş model desteği.
- **TensorRT-LLM** — NVIDIA'da maksimum performans; Blackwell desteği var.
- **LMDeploy** — verimli servis, Çin ekosisteminde yaygın.
- **HF TGI** — kurumsal, geniş model desteği.
- **llama.cpp** — CPU/consumer GPU, kuantize, küçük ölçek.
- **MindIE (Huawei)** — Ascend için resmî servis yığını; DeepInfer'a alternatif/tamamlayıcı.
- **DeepGEMM / FlashMLA / DeepEP** — yalnızca kernel optimizasyonu istiyorsanız.

## Karar özeti
- ✅ **Kullan:** SM100/GB200 veya Ascend 950 kümen varsa, V4.1-Flash'ı servis edeceksen ve KV cache/router/LB'yi yazacak ekibin varsa; performans araştırması için referans arıyorsan.
- ❌ **Kullanma:** H100/A100/RTX'in varsa (vLLM/SGLang); tek GPU'da denemek istiyorsan; kutudan çıkınca OpenAI API bekliyorsan; ABD federal kapsamındaysan; sürüm ve bakım garantisi arıyorsan; V3.x/R1 çalıştırmak istiyorsan.
