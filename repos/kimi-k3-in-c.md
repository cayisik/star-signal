# kimi-k3-in-c — Kimi K3'ün 2,78 trilyon parametreli modelini tek CPU'da 8 GB RAM'e sığdırıp çalıştıran taşınabilir C99 çıkarım motoru

**Repo:** https://github.com/FareedKhan-dev/kimi-k3-in-c · **Dil:** C · **Lisans:** Apache-2.0

## Ne işe yarar?
Kimi K3'ün 1,56 TB'lık (2,78T parametre) resmî checkpoint'ini, Mixture-of-Experts seyrekliğinden yararlanarak tek CPU üzerinde en az 8,24 GB RAM ile çalıştırır. Her token'da 896 uzmandan yalnızca 16'sı ateşlendiği için uzman ağırlıkları RAM'e hiç alınmaz; NVMe'den doğrudan 4-bit paketli haliyle okunup çarpılır. Motor 6 C dosyası + libm/OpenMP ile ~176 KB'lık bir ikiliye derlenir; BLAS, framework ve GPU yoktur. Aynı model her bellek bütçesinde bayt-bayt aynı çıktıyı üretir, daha fazla RAM yalnızca hızı artırır.

## Kullanım alanları
- Sessiz/çevrimdışı ortamda 8 GB RAM'lik sıradan dizüstünde dev bir modeli "bir gün boyunca cevap üretsin" mantığıyla arka planda koşturmak (uç durum)
- MoE yönlendirme, MLA/KDA dikkat, MXFP4 ağırlık paketleme ve NVMe'den streaming deyimlerinin bayt düzeyinde öğrenilmesi (README Part II tam bir ders kitabı)
- 32 GB+ RAM'li üst segment dizüstü / 64-128 GB'lık iş istasyonlarında hız RAM'e sığdıkça artacak şekilde kendi donanımına göre `--preset` seçip benchmark yapmak
- Çevrimdışı/air-gapped ortamda, internet zorunluluğu olmadan XTML sohbet formatında çıkarım denemek
- C99 çıkarım çekirdeklerini (AVX2/NEON, KDA/MLA, safetensors okuyucu) kendi projesine referans olarak almak veya test kapılarını (`make test`) kendi portun için doğrulama ölçütü yapmak

## Avantajlar
- Sıfır bağımlılık: derlenmiş motor ~176 KB, libm + OpenMP; `make -j && make test` bir dakikada, ağırlık indirmeden ve PyTorch olmadan tüm kapıları koşar
- Bellek bir "taban" değil "kadran": 8 GB laptop preseti ~26,5 sn/token, 128 GB+ server preseti ~5,6 sn/token; çıktı her bütçede bayt-bayt aynı
- SEYREKLİK + 4-bit paketleme: 1,45 TB'lık uzman ağırlıkları hiç RAM'e girmez, doğrudan paketli halinden çarpılır; yoğun gövde ise katman katman akıtılır
- Taşınabilirlik: Linux x86-64 referansı; macOS/arm64 (NEON) ve Windows/x86-64 (MinGW-w64) portları v2.0.0'da geçerli; XTML chat modu, `ultra` preseti, cgroup farkındalı bellek kabulü
- Şeffaf kanıt: her ölçüm `docs/data/` altında yeniden oynatılabilir (ör. `tools/sim_cache.py`); `k3-doctor.sh` makinenin RAM'ine göre preset önerir
- Apache-2.0 ve geniş katkıcı havuzu: 2.000+ fork, topluluktan macOS/Windows/NEON portları ve "bu proje nasıl çalışıyor" yazıları

## Dezavantajlar
- Pratikte çok yavaş: 8 GB `laptop` presetinde ~26-33 sn/token (~0,03 tok/sn), 128 GB'lık `server` presetinizde bile ~5,6 sn/token; etkileşimli bir sohbet arka ucu değil, fizibilite gösterimi
- Gerçek eşik RAM değil disk: ~1,56 TB checkpoint + ~109 GB paketli gövde, toplam ~1,7 TB boş ve hızlı yerel NVMe ister; yavaş diskte darboğaz tamamen buraya kayar
- Referans uygulama, üretim altyapısı değil: HTTP sunucu, araç çağırma, görüntü/vision, bağlam sıkıştırma ve chunked prefill yok; bağlam tavanı 32.768 token, batch greedy (sıcaklık/top-p yalnız chat'te opt-in)
- Hız için RAM dışı yol yok: GPU yolu veya CUDA/Metal desteği yok; `memory` kazancı için mimariye (KDA/MLA, 4-bit) bağımlı özel çekirdekler, CPU'ya (AVX2/NEON) ve düzene (O_DIRECT) bağlı
- README devasa bir araştırma makalesi; yeni başlayan için doğru komutu bulmak (trunk, tok, preset, prompt-file) ilk seferde zor, yanlış `--trunk` unutumu ~113 GB'a çıkarıyor
- Doğrulama "kendi kendine" sınırlı: bayt-aynı çıktı implementasyonu doğrular, modelin gerçek doğruluğuna dair bağımsız kalite ölçümü yok; uzun ve karışık prompt'larda ham continuation üretir
- Topluluk beklentisi belirsiz: HN/Reddit'te "etkileyici mühendislik ama elektrik parası API ücretini aşar" ve "8 GB iddiası yanıltıcı, asıl yük 2 TB disk" eleştirileri baskın; kendi notlarında bile "bunu kullanmak için değil, anlamak için yaptım" diyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **13.435** · Fork: **2.086** · Açık issue/PR: **8** · Son commit: **2026-11-16** · Son sürüm: **v2.0.0** (2026-11-15) · Son push: 2026-11-16 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit 2026-11-16, son sürüm v2.0.0 2026-11-15'te çıkmış; 30 gün eşiği aşıldığı için aktif sınıfından bakımda sınıfına düştü, açık issue yalnız 8.

## Best practices
- **Önce ağırlıksız doğrula:** `make -j && make test` çalıştır; "ALL WEIGHTLESS TESTS PASSED" görmeden 1,56 TB indirmeye başlama. Bu, motorun referansla eşleştini ve derleyicinin AVX2/NEON'u doğru ürettiğini 1 dakikada kanıtlar.
- **Donanıma göre preset seç:** `./scripts/k3-doctor.sh` çalıştır, RAM/disk ölçümüne göre önerilen komutu kopyala; 8 GB'da beklentiyi ~30 sn/token'a göre kur, 128 GB+ varsa `--preset server` ile ~5,6 sn/token için oyna. `--trunk` dizinini asla unutma (yoksa tüm gövde RAM'e yüklenir, ~113 GB).
- **Sohbet için doğru yolu kullan:** Ham continuation yerine `--chat` ile XTML REPL'e geç; türkçe/unicode prompt'ları `--prompt` yerine `--prompt-file` ile dosyadan ver (shell `argv` yeniden kodlar).
- **Bellek bütçesini ölçerek ayarla:** `--preset` yerine `--ram`/`--cache` gibi açık değerlerle oynayıp `run report` çıktısındaki peak RSS ve disk bekleme süresini karşılaştır; kazanç doğrusal değildir, uzman önbelleği bir noktadan sonra en kötüye döner.
- **Depolamayı ciddiye al:** Checkpoint'i iyi bir NVMe üzerinde, aynı fiziksel diskte başka yoğun yük yokken tut; 1,7 TB boş yer ve yüksek rastgele okuma hızı (RAID 0 önerisi topluluktan) olmadan denemeye başlama.
- **Kaynak/atıf:** README'deki mimari anlatımı ve `docs/data/` ölçümlerini kendi yazınızda kullanacaksan Apache-2.0 notunu koru; güvenlik açığı bildirimini özel kanal üzerinden isteyen issue'yu (#116) ciddiye al.

## Alternatifler
- **llama.cpp / Colibri** — GPU/CPU karışık çalıştırma, GGUF niceleme ve geniş model desteğiyle günlük kullanım istiyorsan; aynı K3 için hazır ve daha hızlı
- **vLLM / SGLang / Hugging Face** — 32×H100 gibi gerçek GPU kümesiyle saatte binlerce token servisi istiyorsan (K3'ün orijinal yolu)
- **AirLLM / Turbo-Fieldfare / sparse_transformers** — tek amaç 8 GB'lık cihazda büyük model "kıvılcımı" ise; daha olgun kütüphane ve Python ekosistemi
- **Hosted Kimi K3 API'si** — ara sıra soru soracaksan; elektrik + 1,7 TB diskten ucuza gelir, gün/saat beklemesi yok
- **waste (sqliteai)** — MacBook'ta daha yüksek hızda (0,5+ tok/sn) deneme yapmak istediğini bildiren topluluk alternatifi; bu repo ise C99 portu ve eğitsel derinliği için

## Karar özeti
- ✅ **Kullan:** Modelin belleğe nasıl sığdırıldığını bayt düzeyinde öğrenmek istiyorsan; elinde 8 GB+ RAM ve ~1,7 TB NVMe varsa ve "yavaş da olsa çevrimdışı bir dev model" arka planda çalışsın istiyorsan; kendi C/AVX2/NEON çıkarım portun için doğrulanmış referans ve test kapısı arıyorsan.
- ❌ **Kullanma:** Etkileşimli sohbet, ajan/araç kullanımı veya üretim servisi istiyorsan (HTTP, araç, vision, chunked prefill yok; 0,03-0,18 tok/sn); diski olmayan ya da 1,7 TB boş yer bulamayan bir makinedeysen; GPU ile hızlı yerel K3 arıyorsan (Colibri / GPU vLLM); sadece "uçmazsa" diye bakacak, öğrenmeye zaman ayırmayacak bir kullanıcıysan.
