# earshot — Kodlama ajanlarına "kulak" veren, CPU üstünde çalışan ses analizi ve ses üretme araç seti

**Repo:** https://github.com/Leonxlnx/earshot · **Dil:** Python · **Lisans:** MIT (modeller: CLAP Apache-2.0, AST BSD-3-Clause)

## Ne işe yarar?
AI ajanları görüntüyü ve kodu üretebiliyor ama ürettikleri sesi "duyamıyor". earshot, bir ses dosyasını sözcüklerle tarif ediyor (`describe`), bir açıklamaya ne kadar uyduğunu ölçüyor (`match`/`rank`), uzun kayıtta en iyi anı buluyor (`find`), gerçek kayıt mı kod sentezi mi ayırıyor (`realness`), bir film müziğinin dinleme transkriptini ve görüntüyle senkronunu çıkarıyor (`timeline`/`critique`). Ayrıca kodla kendi ses efektlerini üretip (`forge`) ve bir kaydı yeniden üretilebilir koda çeviriyor (`fit`). CLI, Python API ve MCP sunucusu olarak, tamamen CPU'da çalışıyor.

## Kullanım alanları
- Oyun/ürün tanıtım filmlerinde ses efekti seçimi, eşleştirme ve senkron denetimi.
- Ajanın ürettiği arayüz seslerinin (tuş, tık, bildirim) kalitesini ölçmek.
- Uzun kayıtlarda belirli bir sesin geçtiği anları bulmak; podcast/video kurgusuna işaret çıkarmak.
- Kodla sentezlenmiş sesi gerçek kayıttan ayırmak (lisans/provenans triyajı).
- Ses efektlerini kod olarak saklayıp deterministik üretmek (ses kütüphanesi yerine).
- Claude Code/Codex benzeri ajanlara MCP üzerinden "kulak" yeteneği eklemek.

## Avantajlar
- **Ölçülebilir doğruluk:** README'deki doğrulama sayıları komutlarıyla birlikte (held-out 125 kayıt: "strong" verdict %98 doğru tür, %61 tam varyant; realness ROC-AUC 0.92; filmde efekt tespiti %93).
- **Tamamen yerel ve CPU-only:** GPU yok; iki açık model (~1,1 GB) bir kez indirilip önbellekten yükleniyor; tarama sırasında Hub'a çıkmıyor, `EARSHOT_OFFLINE=1` ile tamamen çevrimdışı.
- **Ajan entegrasyonu:** MCP sunucusu, Python API, CLI ve `skills/` klasörü; ajan ses hakkında "kanıt" okuyabiliyor.
- **Ses üretme tarafı:** `forge` ile DSP bloklarından 252 seslik bank ve kit presetleri; `fit` ile kayıt→kod; tümü sürüm kontrollü, ikili dosya yok.
- **Dürüst sınırlar:** tat/duygu, telif/provenans, konuşma içeriği ve 14 kHz üstü değerlendirilemiyor; bunlar açıkça yazılı.
- **MIT kod, atıflı modeller:** CLAP ve AST'nin lisansları ayrıca belirtilmiş; testler ve eval betikleri repo içinde.

## Dezavantajlar
- **Tek geliştirici ve bakım molası:** 40 commit, 1 katkıcı; son commit **22 Ekim 2026**, 14 gündür güncelleme yok. 10 açık PR birikmiş.
- **Ses kalitesi özneldir:** araç "tür" ve "varyant" ayrımını ölçebiliyor ama iyi/kötü, marka tonu veya yaratıcı uygunluk kararı veremiyor; launch scorecard yalnızca 7 referans filmi tarif ediyor.
- **Model sınırları:** 14 kHz üstü, konuşma içeriği ve yoğun miks içindeki olay etiketleri güvenilir değil; ilk kullanımda ~1,1 GB model indirmesi ve CPU'da görece yavaş analiz.
- **Kurulum sürtünmesi:** Python 3.10+, ffmpeg/ffprobe, torch CPU wheel; Windows'ta venv yolu farklı; MCP için istemci zaman aşımı ayarı gerekebiliyor.
- **Üretim sesi değil:** `forge` sinyal üretimi yapıyor; gerçek enstrüman/kayıt yerine geçmez, müzikal üretim beklentisi için uygun değil.
- **GUI yok:** Çıktı terminal/JSON; tasarım ekibi için görsel bir dinleme arayüzü yok (gallery statik sayfa).

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **6.351** · Fork: **468** · Açık issue/PR: **3** · Son push: 2026-11-22 · Son sürüm: **v1.0.0** (2026-11-20)
- Son commit: **22 Ekim 2026** · Yıldız: **3.921** · Fork: 248 · Açık issue: **4** · Açık PR: **10** · Birleşmiş PR: 3
- Son sürüm: **v0.4.0 (22 Ekim 2026)**, toplam 3 · 40 commit · 1 katkıcı · 5.751 indirme
- Değerlendirme: **durgunlaşmış / erken** — ilk sürümden bu yana hızlı çıkmış, sonra durmuş; PR kuyruğu birikmiş.

## Best practices
- **Senaryo:** Ajanın ses seçimini doğrulamak → **Nasıl kullanılır:** `earshot match dosya.ogg "derin tok mekanik tuş sesi" --alts "..."` ile verdict ve z'yi oku; "strong" sonucu tek başına yeterli sayma, alternatifleri de karşılaştır.
- **Senaryo:** Filmde senkron → **Nasıl kullanılır:** `timeline` çıktısındaki cut/cue eşleşmelerini ve `critique` "FIX FIRST" maddelerini kullan; launch scorecard'ı kendi türüne uyarlamadan genelleme yapma.
- **Senaryo:** Çevrimdışı/veri gizliliği → **Nasıl kullanılır:** `earshot doctor --fetch` ile modelleri önceden indir, sonra `EARSHOT_OFFLINE=1`; önbellek bozulursa hata verir, sessizce yeniden indirmez.
- **Senaryo:** Ajan entegrasyonu → **Nasıl kullanılır:** MCP'yi `EARSHOT_THREADS=3` ile kaydet, ilk çağrıda model yüklemesi için `MCP_TIMEOUT` artır; `llm_critique` için API anahtarını ortam değişkeninden ver.
- **Senaryo:** Ses bankası → **Nasıl kullanılır:** `earshot sfx`/`kit` ile efektleri id ile üret; çıktıyı repoda kod olarak tut, ikili ses dosyası commit etme.

## Alternatifler
- **CLAP/AST doğrudan** — daha düşük seviye; ölçüm/verdict katmanını kendin kurarsın.
- **AudioSeek / ses arama modelleri** — büyük kütüphanede semantik arama; ajan entegrasyonu ve üretim tarafı yok.
- **iZotope RX / Izotope** — profesyonel ses onarımı ve analizi; ücretli, GUI, ajan dostu değil.
- **FFmpeg + loudness araçları (ebur128)** — ölçüm için yeterli; anlamsal eşleştirme yok.
- **Sonic Pi / SuperCollider** — kodla ses üretimi; analiz/değerlendirme katmanı yok.
- **Freesound + kulak** — insan seçimi; ölçeklenmez.

## Karar özeti
- ✅ **Kullan:** Ajan destekli ses/sFX iş akışın varsa; CPU-only ve yerel çalışma şartsa; senkron/loudness/eşleştirme gibi ölçülebilir kontrolleri otomatikleştirmek istiyorsan; `forge` ile kod tabanlı ses bankası kurmak istiyorsan.
- ❌ **Kullanma:** Yaratıcı ses tasarımı kararını ajanın vermesini bekliyorsan; konuşma/müzik analizi veya 14 kHz üstü içerik kritikse; bakımı süren bir proje arıyorsan (14 gündür commit yok); GUI'li bir ses editörü istiyorsan.
