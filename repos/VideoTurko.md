# VideoTurko — 4 GB ekran kartında MiniMax H3 video modelini çalıştıran bellek yamaları ve tarifler

**Repo:** https://github.com/alexturkey/VideoTurko · **Dil:** Python (GitHub'a göre; betiklerin çoğu PowerShell) · **Lisans:** MIT (kod) · model: MiniMax H3 Community License

## Ne işe yarar?
stable-diffusion.cpp için küçük bellek/zamanlama yamaları ve çalıştırma tarifleri topluyor; böylece MiniMax H3 video modeli (HyperFlow Flash 13.7B Q4_K_M GGUF; metin kodlayıcı ayrı bir 32B Qwen3-VL) 4 GB'lık bir GTX 1050 Ti'de çalışabiliyor. Tek geçişte 209 kareye (8.7 sn, 640x384, 24 fps) kadar metinden video, görüntüden video için 192 kare. Model ağırlıkları repoda yok; kurulum betiği onları resmi kaynaktan sha256 doğrulamasıyla indiriyor.

## Kullanım alanları
- Düşük VRAM'li NVIDIA kartlarda yerel video üretimi
- Metinden videoya, görüntüden videoya (`-InitImg`) ve ilk-son kare (FLF) klipleri
- stable-diffusion.cpp'yi düşük bellekte denemek
- Hız profilleriyle daha yüksek çözünürlük veya daha uzun klip (832x480, 896x512, 260 kare)
- Kendi kartının ölçümünü PR ile tabloya eklemek

## Avantajlar
- Gerçek 4 GB hedefi: 209 kare ~57 dk (3414 s), VRAM zirvesi 3777/4096 MiB ölçülmüş
- MIT lisanslı kod; model repoda yok, indirme sha256 doğrulamalı
- Kanıt etiketleri ([measured]/[read]/[guess]) ve sınırların dürüstçe yazılması ("clean-root test pending")
- Kalite kapıları, otomatik testler, CI, sabit hata kodları ve hata giderme tablosu
- 30 dilde README, kalite ayarlarının asla düşürülmemesi ilkesi
- Aktif: inceleme sırasında aktifti, 28 katkıcı, 345 yıldız

## Dezavantajlar
- Yalnızca GTX 1050 Ti 4 GB'de doğrulanmış; diğer kartlar topluluk bildirimi
- Kurulumun boş klasörden uçtan uca testi henüz yok ("clean-root test pending")
- Ağır ön koşullar: ~29.3 GiB model, toplamda ~30 GiB indirme, 32+ GiB disk, 16 GB RAM ve ~11 GB boş RAM
- Windows 10/11 odaklı; Linux deneysel ve GPU işi resmi olarak Linux'ta hiç denenmemiş
- VRAM payı çok ince (3777/4096 MiB): tarayıcı veya ekran yükü bile koşuyu bozabilir
- 640x384 / 6 adım kalitesi sinematik beklentiler için sınırlı; uzun film için klip zincirinin kalitesi ölçülmemiş
- Model lisansı ciddi kısıtlı: AB, Birleşik Krallık, Güney Kore ve ABD toprakları dışında kullanım/dağıtım/yayın yasak, üretilen videolar dahil (V.4)

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **363** · Fork: **67** · Açık issue/PR: **0** · Son commit: **2026-12-21** · Son sürüm: **v0.1.4** (2026-11-27) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-21, son sürüm v0.1.4 (2026-11-27); yıldız 345 → 363, açık issue/PR yok.

## Best practices
- **Senaryo:** 4 GB NVIDIA + Windows'ta ilk deneme → kısa bir klasöre (ör. `C:\vt`) indir, `kur.cmd` çalıştır, önce 56 karelik örnek istemle (`uret.cmd docs\ornek_istem_R0.txt`) doğrula, sonra 209 kareye çık.
- **Senaryo:** 4 GB'den büyük kart → `scripts\kur.ps1 -Kuru` ile motor seçimini gör; RTX 30/40 serisinde stok CUDA motoru otomatik devreye girer ve belirgin şekilde hızlıdır.
- **Senaryo:** `blocks.0` / yetersiz VRAM hatası → 17k+5 ızgarasında kare sayısını düşür, tarayıcıyı ve ikinci ekranı kapat.
- **Senaryo:** 8.7 sn'den uzun video → tek geçişte kal; zincir gerekiyorsa `zincir.py` ile planla, her dikişi gözle ve `dikis_denetim.py` ile kontrol et.
- **Senaryo:** hız → hız paketi (`-HizPaketi`, `-Profil yuksek832` vb.) ama VRAM payı çok ince; kararlılık istiyorsan varsayılanda kal.
- **Senaryo:** yayın → videoyu AI üretimi olarak etiketle; AB, UK, Güney Kore ve ABD'de yayınlama.

## Alternatifler
- **stable-diffusion.cpp (upstream, leejet)** — H3 desteği ve "4 GB VRAM'de çalıştırma" wiki'si var; daha genel ve geniş topluluklu, ama bu repodaki yamalar/ölçümler/tarifler yok.
- **ComfyUI (+ H3 node'ları)** — görsel akış ve geniş ekosistem; 4 GB'de çok daha fazla el emeği ve ayar gerekir.
- **unsloth/MiniMax-H3-GGUF** (Hugging Face) — donanımına daha uygun farklı bir nicemleme denemek istersen.
- **8+ GB kart veya GPU kiralama (RunPod vb.)** — ince VRAM payıyla uğraşmadan daha hızlı ve daha uzun klipler istiyorsan.
- **Wan 2.x gibi daha izin verici lisanslı açık video modelleri** (ComfyUI ile) — MiniMax H3'ün toprak/çıktı kısıtları seni bağlıyorsa; kalite ve hız farklı, karşılaştırarak seç.

## Karar özeti
- ✅ **Kullan:** 4 GB NVIDIA kartın varsa, Windows'ta H3'ü yerelde denemek istiyorsan, lisansın toprak/yayın kısıtlarına uyabiliyorsan ve deneysel bir projeye razıysan.
- ❌ **Kullanma:** 8+ GB kartın varsa (upstream/ComfyUI daha hızlı), tek tıkla kararlı kurulum bekliyorsan, AB/UK/Güney Kore/ABD'de yaşıyor veya orada yayınlayacaksan, üretim ortamı için veya Linux'ta GPU işi için (deneysel).
