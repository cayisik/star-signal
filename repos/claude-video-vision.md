# claude-video-vision — Claude Code'a ffmpeg kareleri ve zaman damgalı ses dökümüyle video izleme yeteneği veren algı katmanı

**Repo:** https://github.com/jordanrendric/claude-video-vision · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Claude Code plugin'i ve MCP sunucusu: `/watch-video dosya.mp4 "soru"` dediğinizde veya bir video/YouTube URL'si andığınızda ffmpeg ile kareler çıkarıp sesi paralel işler; Claude kareleri görüntü olarak görür, zaman damgalı dökümü okur, yorum ve cevabı kendisi üretir — plugin bir "algı katmanı", yorum katmanı değildir. Ses üç backend'den biriyle işlenir: Gemini API (konuşma + konuşma dışı olaylar), yerel Whisper (whisper.cpp veya Python openai-whisper, modeller ilk kullanımda iner) veya OpenAI Whisper API. YouTube'da yt-dlp indirir; döküm sırası manuel İngilizce altyazı → otomatik altyazı → ses backend'idir ve her sonuç kaynağını (`transcription_source`) etiketler.

## Kullanım alanları
- Hata raporu ekran kaydını Claude içinde inceleme: "ilk saniye", "ekrandaki yazı 1:30'da ne" gibi dar aralık + yüksek çözünürlük soruları
- YouTube ve uzun ders özetleme: düşük fps ile tüm video, önemli dakikaya `video_detail` ile yakınlaştırma
- Eğitim videosunda dil, ortam ve adım doğrulama: "bu tutorial hangi dili kullanıyor, hangi adımda patlıyor"
- Ekrandaki metni/UI durumunu zaman damgasıyla okuma: PNG formatı ekran yazısında kayıpsız kenar verir
- Gizli videoda sesi çevrimdışı işleme: yerel Whisper backend'i (ancak kareler yine Claude modeline gider)
- Farklı istemciye MCP sunucusu olarak bağlama: 6 araç (`video_watch`, `video_analyze`, `video_detail`, `video_info`, `video_configure`, `video_setup`)

## Avantajlar
- Temiz iş bölümü: kare çıkarma ve döküm plugin'de, muhakeme Claude'da; fps/aralık/çözünürlük soruya göre uyarlanır ("özetle" → geniş+düşük fps, "1:30'daki yazı" → dar+yüksek çözünürlük)
- Backend merdiveni maliyet/gizlilik dengesini kullanıcya bırakır: Gemini ücretsiz katman (README'ye göre 1500 istek/gün, konuşma dışı ses olaylarıyla; varsayılan modeli şu an hata veriyor, aşağıya bakın), yerel Whisper ücretsiz ve çevrimdışı, OpenAI ücretli kullanım başına; Whisper modeli `auto` RAM'e göre seçilir
- YouTube yerleşik: yt-dlp yolu, kaynak metadata/altyazı korunumu ve döküm kaynağı etiketi — manuel altyazı otomatik altyazıdan daha güçlü kanıt sayılır
- Kurulum sürtünmesi düşük: `/plugin marketplace add` + install, MCP sunucusu `npx` ile ilk kullanımda iner (build adımı yok); `/setup-video-vision` sihirbazı ffmpeg/yt-dlp/backend'i doğrular
- Token/kalite ayarları elinizde: `~/.claude-video-vision/config.json` içinde çözünürlük (varsayılan 512), format (jpeg/png/webp), fps ve `max_frames` (varsayılan 100); repoda token ölçüm scripti (`measure-tokens.ts`) var
- Gerçek kullanım sinyali: 1.724 yıldız, 218 fork, birkaç harici katkıcı; video düzenleyici üreticisi ChatCut'ın [araç listesinde](https://chatcut.io/blog/claude-video-skills-and-tools) de geçiyor (bağımsız test değil)

## Dezavantajlar
- Tempo yavaşlamış: v1.4.0 6 Ekim 2026'da çıktı, 30 Aralık itibarıyla ~12 haftadır sürüm yok; 11 açık PR ve 7 açık issue birikmiş — `npx ...@latest` her zaman npm'deki son sürümü getirir, o da hâlâ 1.4.0; bekleyen düzeltmeler size ulaşmıyor
- Açık hatalar canlı davranışa dokunuyor: #83 Gemini 3.x modellerinde `thinkingBudget: 0` sabiti 400 hatası veriyor; varsayılan ses modeli `gemini-3-flash-preview` de buna dahil, yani Gemini backend'i ayar değiştirilmeden çalışmıyor (düzeltme PR #84'te bekliyor). #81 Python Whisper çıktısında zaman damgaları 00:00:00'a çöküyor (PR #82 bekliyor), #86 `video_analyze` backend tanımsızken sessizce boş döküm dönüyor (`video_watch` yerel alternatife düşerken tutarsız)
- "İzlemek" örneklemedir: varsayılan 512px ve 100 karedir, ayardan en çok 2048px ve 1000 kareye çıkar ama token maliyeti de artar; hızlı hareket, ince detay ve düşük fps'te kaçan anlar Claude'a hiç ulaşmaz — uzun videoda kapsama ile detay arasında seçim yapmanız gerekir
- Sistem bağımlılıkları fazla: Node ≥24 şart, ffmpeg olmadan çalışmaz, YouTube için yt-dlp, yerel Whisper için whisper-cpp kurulumu; Windows'ta bozuk `npx` "Unknown command" hatası README'de ayrı sorun giderme bölümüyle anlatılıyor
- Tam çevrimdışı sayılmaz: yerel backend sesi yerelde işlese de kareler Claude modeline gider; gizli ekran içeriği maskelenmeden gönderilirse sızıntı riski sürer, Gemini/OpenAI backend'inde ses de bulutadır
- Asıl deneyim Claude Code plugin'idir (`/watch-video`, video-perception skill'i): MCP sunucusu başka istemcide de kaydolabilir ama komut/skill akışı Claude'a yazılmıştır

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.724** · Fork: **218** · Açık issue: **7** · Açık PR: **11** · Son commit: [2026-10-06](https://github.com/jordanrendric/claude-video-vision/commit/4a4f99016f249a24018cd19b66531ebbcd58024b) · Son sürüm: [v1.4.0](https://github.com/jordanrendric/claude-video-vision/releases/tag/v1.4.0) (2026-10-06) · Son push: 2026-10-14 · Arşiv: hayır · [GitHub](https://github.com/jordanrendric/claude-video-vision)
- Değerlendirme (2026-12-30): **bakımda ama yavaşlamış** — v1.4.0 sonrası ~12 hafta sessizlik, CI Ubuntu/macOS'ta Node 24/26 koşuyor; tempo tek baskın geliştiriciye (60 katkı) ve ikinci katkıcıya (29) bağlı görünüyor.

## Best practices
- **Senaryo:** Hata kaydı inceleme → **Nasıl kullanılır:** `/watch-video bug.mov "hata anı 00:12 civarı, ekranda ne oluyor"` ile dar aralık isteyin; ekrandaki yazı kritikse formatı png yapın, sonra `video_detail` ile o anı yakınlaştırın
- **Senaryo:** Uzun YouTube/ders özeti → **Nasıl kullanılır:** URL verin ve soruyu ekleyin; manuel altyazı varsa döküm etiketi `youtube_subtitles` gelir (güçlü kanıt), yoksa backend'e düşülür — uzun videoda düşük fps geniş aralığı seçip kritik dakikaları ayrıca sorun
- **Senaryo:** Gizli içerikli kayıt → **Nasıl kullanılır:** Backend'i local seçip whisper-cpp kurun (model `auto` iner); yine de kareler Claude'a gittiğinden hassas ekranı önce kırpın/maskeyin, tam gizlilik gerekiyorsa bu araçla göndermeyin
- **Senaryo:** Token maliyetini kontrol → **Nasıl kullanılır:** `config.json`da `frame_resolution` ve `max_frames`i sorununza göre ayarlayın (özet için düşük, metin için dar aralıkta yüksek); `measure-tokens` scriptiyle kare başına maliyeti ölçün
- **Senaryo:** Kurulum takıldı (Windows `npx`) → **Nasıl kullanılır:** npm/Node 24+ sürümünü güncelleyip Claude'u yeniden başlatın; olmazsa global kurulum + `claude mcp add` geçici çözümünü kullanın (global kurulum kendini güncellemez)

- **Senaryo:** Gemini backend'ini şimdi kullanmak → **Nasıl kullanılır:** PR #84 yayınlanana kadar `video_configure` ile `audio_model`i Gemini 3 öncesi, `thinkingBudget: 0` kabul eden bir modele çevirip kısa bir videoda deneyin; hata sürerse `local` + `whisper_engine: cpp` seçin

## Alternatifler
- **Scarlet** — videoyu izlemek/analiz etmek değil, kesip yayınlamak istiyorsanız
- **Gemini (native video anlama)** — kare örneklemesi yerine tüm videoyu modele verip tek çağrıda özet/soru istiyorsanız; buluta gönderim ve uzunluk limitleri karşılığında
- **NotebookLM** — YouTube/ders/podcast kaynaklarını soru-cevap arşivine çevirmek istiyorsanız; yerel dosya ve Claude akışı karşılığında bulut bağımlılığı
- **ffmpeg + Whisper'ı kendiniz bağlamak** — plugin istemiyorsanız: kareleri siz çıkarıp dökümü siz üretip modele yollarsınız; esnek ama uyarlama işi size kalır

## Karar özeti
- ✅ **Kullan:** Claude Code içinde videoyu gösterip soru sormak istiyorsanız — hata kaydı, tutorial, YouTube özeti — ve maliyet/gizlilik dengesini backend seçimiyle kendiniz ayarlayacaksanız; bugün en sorunsuz görünen yol yerel whisper.cpp.
- ❌ **Kullanma:** Hızlı hareket/ince detayda eksiksiz "izleme", gerçek zamanlı analiz ya da çok uzun videoda tam kapsama bekliyorsanız; Gemini backend'inin kutudan çıktığı gibi çalışmasını bekliyorsanız (#83 açık); ya da Claude Code dışındaki bir ana akışın bel kemiği olacaksa (plugin/skill Claude'a yazılmış).
