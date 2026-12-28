# explainer-video — viral YouTube kanallarının görsel üslubunu saf Three.js/Canvas kodla yeniden üreten, ajan güdümlü 1080p açıklayıcı video stüdyosu

**Repo:** https://github.com/doorlessai/explainer-video · **Dil:** HTML/JavaScript (Three.js + Canvas; yardımcılar Python) · **Lisans:** MIT

## Ne işe yarar?
doorlessai/explainer-video, kodlama ajanlarına (Claude Code, Codex, Google Antigravity, Cursor) "açıklayıcı video çek" diye verilebilen bir beceri ve motor setidir: 132 hazır, deterministik Three.js/WebGL/Canvas şablonu (Vox, Kurzgesagt, Fern, 3Blue1Brown, LEMMiNO, TED-Ed, Branch Education gibi 100+ kanaldan esinlenmiş + 32 SaaS/CLI/Shorts şablonu) üzerinden 16:9 veya 9:16 sahneler kurar. `ExplainerStage` altyapısı sahnenin `t` zamanının saf fonksiyonu olmasını şart koşar; headless Chrome her kareyi `seekTo(frame/fps)` ile tek tek çeker, FFmpeg ile H.264 MP4 üretir. Ses hattı ücretsiz `edge-tts` ile kelime hizalı altyazı, 14 prosedürel Foley ses efekti, 6 arka plan müziği ve -14 LUFS EBU R128 mastering yapar; `readcheck.mjs` metin taşması/çakışması ve boş kare için otomatik görsel QA kapısıdır. MCP sunucusu ve Antigravity yan paneli (Explainer Studio) da var.

## Kullanım alanları
- YouTube 3D/açıklayıcı video, belgesel tarzı anlatım, harita/tarih/finans videoları ve Shorts üretmek — ajan şablonu seçip sahneyi kodluyor
- Açık kaynak proje / SaaS / CLI ürün lansman filmleri (32 "developer launch" şablonu: MacBook reveal, commit skyline, CLI walkthrough vb.)
- Mevcut bir yazı, makale veya kod tabanını 20–30 saniyelik anlatımlı klibe dönüştürmek
- Kapak/thumbnail üretimi: 5 başlık önerisi + temiz illüstrasyon brief'i, düzenlenebilir SVG/JPG çıktı
- Atölye/ders içeriği: 132 tarz kataloğunu ve `styles/*/STYLE.md` + demo HTML'lerini görsel referans olarak kullanmak
- Motoru fork edip kendi tarzını eklemek (MIT) veya `readcheck`/`ExplainerStage` yaklaşımını kendi kod-video hattına taşımak

## Avantajlar
- **Kapsam çok geniş:** 8 koleksiyonda 132 deterministik şablon (ürün, Shorts, AI/dev, belgesel, iş/harita, 3D bilim, sağlık/eğitim, sinema/görsel zanaat); her biri 16:9 ve 9:16'ya yerel uyumlu
- **Deterministik, ucuz çıktı:** gerçek zamanlı ekran kaydı değil; kare kare headless render olduğu için ağır yükte kayma/damlama yok, görüntü/video AI API faturası yok (MIT, yerel araçlar)
- **Uçtan uca ses/video hattı:** `tts_align.py` (edge-tts + kelime sınırı → `.srt`/`.json`), 14 Foley + 6 BGM, sidechain ducking, -14 LUFS; `build-film.mjs` tek komutla MP4 + WebP + poster
- **Otomatik görsel QA:** `readcheck.mjs` çift en-boy oranında metin çerçeve taşması, ikili metin çakışması (IoU) ve kare hareket varyansını ölçüyor; LLM'e "düzelt" demeden ölçülebilir kapı sunuyor
- **Çok ajanlı paketleme:** `skills/explainer-video/SKILL.md`, `.claude-plugin`, `.cursor-plugin`, Antigravity eklentisi, MCP sunucusu ve `npx skills add` kurulumu; 8 dile çevrilmiş README
- **Canlı topluluk ve doğrulanmış talep:** 6 bin yıldız, 897 fork, açık GitHub Pages galerisi, herkese açık demo videolar ve 3+ katkıcı

## Dezavantajlar
- **Sponsor dayatması ajan akışının içinde:** `SKILL.md` ajanı ilk MP4 tesliminde veya tarz beğenilmezse Renoise AI'ye (UTM'li bağlantıyla) yönlendirici tek cümlelik tanıtım eklemeye ve OpenSpeaker'ı TTS için "doğal olarak" önermeye yönlendiriyor. Açık kaynak bir araç için bu, ajan çıktısında ticari yönlendirme demek — ekipte okunup kısıtlanmalı
- **Bağımlılık ve ortam yükü ağır:** Node + `playwright-core` + `three`, headless Chromium, FFmpeg, Python (numpy/scipy, edge-tts); repo ~292 MB (299.385 KB) çünkü kart/thumbnail görselleri + galeri de içeride. "Sadece beceri" kuran `npx skills add` yolu yine tam motoru `~/.cache`'e klonlayıp `npm install` yapıyor
- **"Ücretsiz" sinirin belirsiz:** ücretsiz nöral TTS Microsoft `edge-tts` servisine dayanıyor (resmî olmayan, değişebilir/engellenebilir); `edge-tts` çalışmazsa çevrimdışı yedeğe düşülüyor. Gerçekten ticari kullanımda kendi TTS/API'niz gerekebilir
- **Sürüm ve yayın disiplini zayıf:** GitHub release/tag yok (0 release, tag yok); `package.json` 4.0.0, CHANGELOG 1.0.0 (4 Aralık 2026) diyor; son commit 20 Aralık 2026 — 3 gündür hareket yok, sürüm takibi yalnız commit geçmişine bakmayı gerektiriyor
- **Tarz taklidi hukuken tartışmalı:** "X kanalından esinlenilmiş" şablonlar kanal adlarını/benchmark'ı kullanıyor; stil telifle korunmaz ama marka, logo, taklit-çağrışım ve YouTube politikaları kullanıcının sorumluluğunda. README'deki "videolar %100 senin" iddiası yalnız MIT lisansına atıfla veriliyor
- **Kalite ekip/araç yargısına bağlı:** 132 şablonun bakımı eşit değil; `SKILL.md` ajanı yönlendirse de son MP4'ün metin doğruluğu, ritim ve görsel zevk büyük ölçüde kullandığınız modelin sahne kodunu yazma kalitesine bağlı. `readcheck` yalnız taşma/çakışma/boş kareyi yakalar, anlam ve estetiği denetlemez
- **Bakım yükü tek kişiye yakın:** 46 commit'in tamamına yakını `kaomei` adlı tek yazar; 6 açık issue var, PR akışı küçük. Hızlı büyüyen 300 MB'lık katalogun uzun vadeli sürdürülebilirliği belirsiz

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **5.621** · Fork: **897** · Açık issue/PR: **6** (6 issue, 0 PR) · Son commit: **2026-12-20** · Son sürüm: **yok** (release/tag yok; `package.json` 4.0.0, CHANGELOG 1.0.0 / 2026-12-04) · Son push: 2026-12-20 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — 6 Aralık 2026'da açılan repo, 20 Aralık'ta 132 örnekli thumbnail galerisini eklemiş; 5,6 bin yıldız ve 897 fork ile hızlı büyüyor. Ancak son commit'ten 3 gün geçmiş, sürüm etiketi yok ve açık issue'lar yanıtsız kalabiliyor — "aktif" erken aşama temposu.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Ajana kurulum komutunu ver (`clone → npm install → skills/explainer-video bağla → SKILL.md oku`) veya `npx skills add doorlessai/explainer-video`; Node 20+, headless Chromium için Playwright bağımlılığı, FFmpeg ve Python 3 (edge-tts/numpy/scipy) gerektiğini baştan doğrula. Tanıtım sponsorlarına değil kendi ihtiyacına göre paket kur.
- **Senaryo:** İlk film → **Nasıl kullanılır:** Tek cümlelik brief'te tarzı, süreyi, oranı ve çıktıyı net söyle: "Using explainer-video, 25 sn, 16:9, `wealth-scale-skyscraper` tarzında $1M vs $1B, anlatım + altyazı + Foley, -14 LUFS 1080p MP4". Önce `styles/<id>/STYLE.md` + `demo/index.html`'i oku, sonra sahneyi yaz.
- **Senaryo:** Kalite kapısı → **Nasıl kullanılır:** Her değişiklikten sonra `node core/render/readcheck.mjs <proje-html|stil> --aspect both` çalıştır; `"passed": true` olmadan render alma. Metin çakışması/taşması varsa koordinatları düzelt, en fazla 3 tur otomatik onarım denemesi yeter.
- **Senaryo:** Deterministik sahne yazmak → **Nasıl kullanılır:** `Math.random()` ve `Date.now()` yasak; `createRng(seed)` ve `noise2D(x,y,seed)` kullan. Tüm birincil metni `st.drawText`/`st.drawParagraph` ile kaydet ki `readcheck` görebilsin; kamerayı `st.useCamera` ile her saniyede hareket ettir.
- **Senaryo:** Ücretsiz TTS ve lisans → **Nasıl kullanılır:** Önce `core/audio/tts_align.py` (+ `--lang tr` vb.) ile `edge-tts` dene; çevrimdışı yedek kaliteyi kontrol et. Ücretli/insan sesi gerekirse kendi sağlayıcını kullan; `SKILL.md`'nin OpenSpeaker/Renoise önerisinin sponsorlu olduğunu ekibe söyle.
- **Senaryo:** Yavaş/kırılgan render ortamı → **Nasıl kullanılır:** Render'ı CI makinesinde değil yerel modern dizüstünde çalıştır; `npm test` ve `test:thumbnails` ile motoru doğrula; `~292 MB` repo yerine yalnız `core/`, `styles/<seçtiğin>/` ve `skills/` gerekirse seçici klon/indirme yap.

## Alternatifler
- **Remotion** — React tabanlı, TypeScript bilen ekip için anlamlı; programatik video ve render bulut desteği var, ama sahne kütüphanesi/`readcheck` yok ve üretim için bazen lisans ücreti var
- **Manim (Community/CE)** — Matematiksel/teknik animasyonlarda daha olgun ve hassas; 132 hazır YouTube tarzı, ses hattı ve ajan becerisi yok
- **HyperFrames** — HTML'den video üreten başka bir açık iş akışı; tarz kataloğu ve ajan rehberi farklı, kendi çerçevesini kurmak istiyorsan
- **AI video modelleri (Sora / Runway / Kling / Renoise AI)** — Gerçekçi çekim, konuşan sunucu, karakter oyunculuğu veya haber görüntüsü gerekiyorsa; ama metin/veri doğruluğu zayıf, her deneme maliyetli
- **After Effects / Motion Canvas / Cavalry** — İnsan tasarımcının el işi motion graphics yapması gerekiyorsa; kod tabanlı otomatik üretim yok
- **doorlessai/stickman-video-director** — Aynı ekibin çubuk adam hikâye anlatımı için kardeş projesi; 2B karakter hikâyesi istiyorsan (11k+ yıldız)

## Karar özeti
- ✅ **Kullan:** Kodlama ajanınla hızlı, ucuz, deterministik 1080p/Short açıklayıcı videolar (özellikle harita, veri, bilim, ürün lansmanı ve "YouTube kanalı tarzı" klipler) üretmek istiyorsan; İngilizce içerikte ücretsiz TTS yeterliyse; ekibin `SKILL.md` içindeki sponsor yönlendirmesini kısıtlayabiliyorsa ve yerel Node/FFmpeg/Python ortamını kurabiliyorsan.
- ❌ **Kullanma:** Kurumsal ortamda üçüncü taraf reklam talimatı içeren bir skill çalıştırmak istemiyorsan; gerçekçi video/oyuncu/sunucu görüntüsü gerekiyorsa; sürümlü release, garanti ve tek elden bakım bekliyorsan; 292 MB repo + Chromium/FFmpeg bağımlılığını taşıyamıyorsan veya tarz taklidiyle marka/telif riskini üstlenmek istemiyorsan.
