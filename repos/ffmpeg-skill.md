# ffmpeg-skill — kodlama ajanlarına yerel FFmpeg ile video kurgulama, altyazı ve platform çıktısı veren Agent Skill

**Repo:** https://github.com/kajisho5/ffmpeg-skill · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Claude Code, Cursor, Codex veya herhangi bir MCP istemcisine "video editörü" kazandırır: 41 adet tipli Python aracı (kesme, birleştirme, sessizlik atma, 9:16 kırpma, yakma altyazı, gürlük normalizasyonu, HDR→SDR, platform ön ayarları, proje render'ı, toplu iş) kendi makinendeki `ffmpeg`/`ffprobe` ile çalıştırır. Ajan ham FFmpeg komutu yazmak yerine `probe → düzenle (mümkünse kayıpsız) → ölç → doğrula` akışını izler; her aracın bayrakları makine-okunur bir sözleşmeye (`contract --json`) ve MCP `inputSchema`'sına argparse'tan türetilir. Bulut yok, API anahtarı yok; kurulum `npx ffmpeg-skill setup`, son kontrol `npx ffmpeg-skill doctor`.

## Kullanım alanları
- Uzun konuşma/podcast kaydından sessizlik ve dolgu sözcük (`--filler`, transkript şartıyla) atıp jump-cut yapmak
- 16:9 konuşmayı 9:16 Reels/TikTok/Shorts'a kırpıp altyazıyı platform güvenli alanına yakmak (`render.py --template tiktok --cues cues.txt`)
- Çok kameralı kayıtları ses korelasyonuyla senkronlayıp (`sync.py`, `multicam.py`) kesme listesine göre birleştirmek
- FFmpeg'i tanımayan birine bırakılacak teslim paketi: `check.py --platform youtube|reels|tiktok|podcast` ile süre, gürlük, true peak ve format denetimi
- Hücreli/mentor kamerası odaklı MCP kurulumu: video düzenlemeyi ajanın araç kutusuna eklemek (`mcp/server.py`)
- Toplu klasör işleme: aynı tarifi onlarca klibe uygulamak (`batch.py --jobs N --watch`)

## Avantajlar
- %100 yerel ve ücretsiz: FFmpeg + Python 3.10+ stdlib; ağ isteği yok, API anahtarı yok, kareler/medya buluta çıkmaz
- Ölçümle doğrulama kültürü: yazılan dosya yeniden prob edilir, gürlük/true peak/süre/kanal sayısı ölçülür; ölçülemeyen şey `unverified` olarak açıkça listelenir
- Güvenlik varsayılanları: girdiler asla ezilmez, mevcut çıktı `--overwrite` olmadan reddedilir, `--dry-run` ve `--plan` ile önce komut görülür, MCP'de `FFMPEG_SKILL_ROOTS` ile dizin kısıtı
- Makine-okunur sözleşme + MCP: 41 aracın şeması testlerle argparse'tan türetilir; ajan entegrasyonu ve sürüm kayması için sağlam zemin
- Olgun CI kanıtı: Linux/macOS/Windows'ta FFmpeg 6.1–9 arası test ediliyor; OpenSSF Scorecard, Trendshift "repository of the day" ve Zenodo DOI'li tasarım yazısı
- Gerçek kullanım senaryoları: demo galerisi ve `docs/use-cases/` (dikey kısa, audiogram, iki kameralı konuşma, telefon klibi) yeniden üretilebilir komutlarla belgeli

## Dezavantajlar
- **Çok hızlı sürüm temposu:** 3,5 ayda 356 GitHub sürümü (v0.10 → v4.40.43); 41 aracın yalnız 12'si `stable`, 29'u `beta` ve minor sürümde argüman/çıktı anahtarı değişebilir — sürüm pinlemek (`npx ffmpeg-skill@4.40.43`) şart
- **Görsel zekâ vaat etmiyor:** yüz/özne takibi, otomatik yeniden çerçeveleme, konuşmacı tanıma veya "en iyi klip" seçimi yok; varsayılan kırpma ortadan. Kontrol listesi (contact sheet) üretir, ama "güzel mi, doğru mu" kararı ajana/kullanıcıya kalır; doğrulama yalnızca ölçülebilir özellikleri kapsar
- **Ortam bağımlılıkları:** FFmpeg ≥ 6.1 (macOS'ta düz `brew ffmpeg`'de `subtitles`/`drawtext`/`zscale` gibi filtreler eksik olabilir, `ffmpeg-full` gerekir); Python 3.10+ (4.38'den beri 3.10 kullanımdan kalkıyor, 5.0 için 3.11+) ve kurulum için Node 16+
- **Bağlam/öğrenme yükü:** 41 araç ve çok uzun dokümantasyon; MCP varsayılan 12 araçla ~20k token, 41'iyle ~50k token; yeni kullanıcı için araç seçimi ezici, isteğe bağlı transkripsiyon ayrı ses motoru ve model indirmesi ister
- **Uzun işlerde zaman aşımı:** ffmpeg çağrısı başına varsayılan 1800 s; saatlik 1080p tam re-encode 4 çekirdekte aşabilir (`--timeout 0` veya `--fast` gerekir). `join.py` varsayılan olarak yeniden encode eder
- **Tek yazarlı ekosistem riski:** depo ve çevresindeki 10+ kardeş "skill" (remotion-ffmpeg, subtitle, thumbnail, qc…) tek geliştiricinin (kajisho5); Windows'ta gerçek cihaz korpusu tam doğrulanmamış (issue #143). Bağımsız/kritik topluluk incelemesi bulunamadı; mevcut yazılar tanıtım ve blog incelemeleri

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **18.439** · Fork: **1.387** · Açık issue/PR: **24** · Son commit: **2026-12-19** · Son sürüm: **v4.40.43** (2026-12-19) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve son sürüm v4.40.43 2026-12-19'da, son push 2026-12-22; neredeyse günlük geliştirme sürüyor.

## Best practices
- **Kurulumu doğrula:** `npx ffmpeg-skill setup` → `npx ffmpeg-skill doctor --json`. `ok: false` tek eksik filtre yüzünden yanıltıcı olabilir; `tools` alanındaki aracın `usable` değerine bak (ör. `caption` "no" ise macOS'ta `brew install ffmpeg-full`).
- **MCP'yi daralt:** Yapılandırmada `FFMPEG_SKILL_ROOTS=/Users/sen/Videos` ver (dışına yazma reddedilir) ve yalnız gereken araçları listele: `FFMPEG_SKILL_MCP_TOOLS=probe,cut,fit,export,check` (~6,8k token) veya `render,probe,look,check` (~4,4k). Tam 41 araç için `FFMPEG_SKILL_MCP_FULL=1`.
- **Tek komutla sosyal çıktı:** `python3 $S/render.py talk.mp4 --template tiktok --cues cues.txt` tek encode'da 9:16 kırpar, güvenli alana altyazı basar, −14 LUFS uygular ve `check.py --platform tiktok` çalıştırır. 9:16 kırpma öncesi `look.py` çıktısına bakıp `--crop-x/--crop-y` ile odağı sen ver.
- **Pahalı render'ı önce planla:** `--dry-run` ile komutları, `--plan FILE` + `render.py FILE` ile parmak izli tekrar üretimi kullan; aynı girdilerde `render.py --cache DIR`, toplu işte `batch.py --jobs N`, uzun masterlarda `--timeout`'u artır.
- **Türkçe altyazı/dolgu sözcük:** Yerel transkripsiyon için `pip install faster-whisper` kur; `caption.py --transcribe` ve `silence.py --filler` Türkçe dolgu listesiyle çalışır. Sürümü sabitle (`npx ffmpeg-skill@4.40.43`), 12 çekirdek aracın arayüzü 5.0'a kadar sabit.

## Alternatifler
- **Raw FFmpeg CLI** — tek seferlik, sabit ve kısa bir komut yeterliyse; ajan/şema/doğrulama katmanı gereksizse
- **Remotion / HyperFrames** — yeni görüntü, React/HTML tabanlı hareketli grafik veya kodla video üretmek istiyorsan (ffmpeg-skill yalnızca mevcut footage'ı düzenler; aynı yazarın `remotion-ffmpeg-skill`'i ikisini köprüler)
- **AutoClip** — podcast/oyun yayınlarından ilginç klip seçimi (highlight kararı) istiyorsan; ffmpeg-skill "neyin kesileceğine karar vermez"
- **Descript / CapCut / DaVinci Resolve** — GUI, transkript tabanlı insan editörü veya renk/bitirme işçiliği öncelikliyse
- **video-editing-skill / audio-production-skill** (aynı yazar) — çalışma alanı ölçeğinde tipli düzenleme grafiği istiyorsan

## Karar özeti
- ✅ **Kullan:** Claude Code/Cursor/Codex ile yerel video düzenlemeyi (kesme, sessizlik, dikey kırpma, yakma altyazı, gürlük, platform denetimi) tekrar eden bir iş akışına dönüştüreceksen; medya buluta çıkmadan ajanın kendi çıktısını ölçmesini istiyorsan; sürüm pinleyip MCP yüzeyini daraltmaya razıysan.
- ❌ **Kullanma:** Yüz/özne takibi, otomatik reframe, konuşmacı tanıma veya "en iyi anı" seçimi gibi görsel/yaratıcı kararları araçtan bekliyorsan; FFmpeg bakımıyla uğraşmak istemiyorsan; API'si birkaç yıl sabit kalacak olgun, çok katkılı bir proje arıyorsan; GUI'li insan editörü yeterliyse.
