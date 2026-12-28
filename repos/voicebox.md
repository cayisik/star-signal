# voicebox — kendi makinenizde ses klonlama, TTS, dikte, STT ve ajan seslendirmesini birleştiren yerel AI ses stüdyosu

**Repo:** https://github.com/jamiepine/voicebox · **Dil:** Python (%55), TypeScript (%36), Rust (%7); Tauri + FastAPI + React · **Lisans:** MIT (kaynak kod; dağıtılan ikililer GPL-3.0, bazı model ağırlıkları farklı)

## Ne işe yarar?
jamiepine/voicebox, ElevenLabs (ses üretimi) ve WisprFlow (dikte) yerine geçmeyi hedefleyen, tamamen yerelde çalışan bir ses I/O stüdyosudur: birkaç saniyelik kayıttan ses klonluyor, 9 TTS motoruyla (Qwen3-TTS, Qwen CustomVoice/VoiceDesign, LuxTTS, Chatterbox, Chatterbox Turbo, TADA, Kokoro, OmniVoice) 23+ dilde konuşma üretiyor, global kısayolla her uygulamaya dikte yazıyor (Whisper/Parakeet STT), çok katmanlı "Stories" zaman çizelgesinde diyalog/podcast kurguluyor ve sesli kitap (M4B/MP3) olarak dışa aktarıyor. Tauri (Rust) masaüstü uygulaması, FastAPI arka ucu, yerel SQLite ve Qwen3 tabanlı yerel bir LLM ile çalışıyor; REST API, OpenAI uyumlu `/v1/audio/speech` endpoint'i ve MCP sunucusu (`voicebox_speak`, `voicebox_transcribe`, `voicebox_list_captures`, `voicebox_list_profiles`) sayesinde Claude Code, Cursor gibi ajanlara da seçtiğiniz sesle konuşma yeteneği veriyor.

## Kullanım alanları
- ElevenLabs/WisprFlow alternatifi: klonlanmış veya hazır seslerle video, reels, podcast ve reklam seslendirmesi üretmek
- Reels/YouTube/podcast kurgusu: çok sesli bölümler, "Stories" zaman çizelgesi, efekt zincirleri (pitch, reverb, kompresör) ve otomatik parçalama ile uzun metin
- Sesli kitap üretimi: bölümlü M4B veya MP3 dışa aktarma
- Dikte: herhangi bir metin alanına global kısayolla konuşup yazmak, yerel LLM ile "ım/eee" temizliği yapmak (macOS'ta erişilebilirlik onaylı otomatik yapıştırma)
- Ajan sesi: Claude Code/Cursor/Cline gibi MCP uyumlu ajanlara `voicebox_speak` ile görev bildirimi, soru veya sohbet sesi vermek; her ajana ayrı ses bağlamak
- Uygulama entegrasyonu: OpenAI uyumlu TTS endpoint'ini değiştirip mevcut istemcileri yerel ses motoruna bağlamak
- Metinden ses tasarımı: Qwen VoiceDesign veya OmniVoice ile tarif edilen sesi (yaş, ton, aksan) sıfırdan oluşturmak

## Avantajlar
- **Yerel ve özel:** modeller, ses profilleri ve kayıtlar makineden çıkmıyor; bulut hesabı veya API anahtarı gerekmiyor
- **Tek uygulamada sesin iki yönü:** klonlama + 9 TTS motoru + 50'den fazla hazır ses + 23 dil + global dikte + STT + efektler + çok katmanlı editör + sesli kitap
- **Ajan dostu entegrasyon:** gömülü MCP sunucusu (HTTP + stdio shim), REST API, OpenAI uyumlu `/v1/audio/speech`, istemci başına ses bağlama ve ekranda her zaman görünen "konuşuyor" göstergesi
- **Modern yerel performans:** Electron yerine Tauri (Rust); Apple Silicon'da MLX/Metal, NVIDIA'da CUDA, AMD'de ROCm, Linux/Windows'ta uygulama içi ikili indirme; Docker ve CPU desteği var
- **Şeffaf lisans tablosu:** her motorun ağırlık lisansı (Apache-2.0, MIT, CC-BY-NC, Llama 3.2) ve ticari kullanım izni README'de ayrı tabloda; arayüzde rozet olarak gösteriliyor
- **Güçlü topluluk ve sürüm disiplini:** 63,5 bin yıldız, 8 bin fork, 100+ katkıcı, haftalık 0.7.x sürümleri, docs sitesi, Discord, üç platform için CI ve sorun giderme rehberi

## Dezavantajlar
- **Açık issue ve PR yükü çok büyük:** 529 açık kayıt (418 issue + 111 PR). Proje pratikte tek ana geliştiriciye bağlı (jamiepine ~959 katkı; ikinci sıradaki katkıcı 10) — yanıt ve inceleme süreleri uzuyor, hızlı sürümler regresyon riskini artırıyor (0.7.0'dan 0.7.3'e 10 günde 4 yama)
- **Donanım ve disk ihtiyacı yüksek:** birden fazla TTS/STT/LLM modeli indirilince (Qwen 0.6B/1.7B, TADA 3B, Qwen3 4B, Whisper Large vb.) gigabaytlarca disk ve ciddi VRAM/GPU gerekir; CPU'da çalışır ama yavaş. 0.7 son Intel macOS sürümü; Windows/Linux'ta otomatik yapıştırma hâlâ yol haritasında, DirectML/XPU yalnız kaynaktan
- **Lisans yumağı:** kaynak MIT olsa da dağıtılan masaüstü/sunucu ikilileri gömülü GPL-3.0 bileşenler (pedalboard, espeak-ng, phonemizer, pykakasi) nedeniyle GPL-3.0; model ağırlıklarının ayrı lisansları var (OmniVoice CC-BY-NC ticari kullanıma kapalı, TADA Llama 3.2, Parakeet CC-BY-4.0 atıf şartı, bazı MLX dönüşümlerinde lisans beyan edilmemiş). Ticari ürüne gömmeden önce hukuki inceleme şart
- **Güven ve olgunluk sinyalleri:** local API/MCP için DNS-rebinding / Host-header açığı bildirilmiş (#778); macOS'ta kötü amaçlı yazılım uyarıları sürüyor (#369); fonlama kararı olarak Solana üzerinde resmî `$VOICEBOX` token'ı duyurulmuş (#806, topluluk tartışması sonrası açıklanmış) — taklit token riski var. Kaynak kod MIT olsa da uygulama ilk kez kurulurken erişilebilirlik/girdi izleme ve ses klonlama verisi için kullanıcı güveni gerekiyor
- **Ses klonlama etik/hukuki sorumluluğu:** birkaç saniyelik örnekten ses kopyalamak birçok ülkede rızaya tabidir; rızasız veya tanınmış kişi sesi klonlamak yasal ve platform riski taşır; araç buna otomatik koruma koymuyor
- **Geliştirme ortamı ağır:** kaynaktan derlemek için Bun, Rust, Python 3.12, Tauri ön koşulları, macOS'ta Xcode ve `just` gerekiyor; repo ~105 MB; tüm platformlarda eşit kalite/performans yok (Intel Mac, AMD RDNA 1 CPU'ya düşüyor, Intel Arc kaynaktan)

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **63.516** · Fork: **8.083** · Açık issue/PR: **529** (418 issue, 111 PR) · Son commit: **2026-12-16** · Son sürüm: **v0.7.3** (2026-12-11) · Son push: 2026-12-16 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — 25 Ocak 2026'da açıldı; 0.6.1 (27 Kasım), 0.7.0 (1 Aralık), 0.7.1–0.7.3 (2–11 Aralık) ile hızlı sürüm temposu; son commit 2026-12-16. 63 bin yıldıza rağmen katkının çoğu tek geliştiricide ve açık kayıt sayısı yüksek: bakımı zorlayan bir hızda büyüyor.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Resmî sürümden (macOS DMG, Windows MSI, Linux AppImage/deb) veya `docker compose up` ile kur; macOS'ta erişilebilirlik + girdi izleme izinlerini ilk açılış sihirbazından ver. Modelleri tek tek seçip indir; disk/VRAM bütçene göre `VOICEBOX_MODELS_DIR`'ı harici diske yönlendir.
- **Senaryo:** Doğru motoru seçmek → **Nasıl kullanılır:** Çok dilli yüksek kalite için Qwen3-TTS; zayıf GPU/CPU için LuxTTS veya Kokoro (82M); `[laugh]`/`[sigh]` etiketleri için Chatterbox Turbo; tarifle ses tasarımı için Qwen VoiceDesign. Ticari işte OmniVoice'u (CC-BY-NC) hiç kullanma; yayından önce README'deki model lisans tablosunu kontrol et.
- **Senaryo:** Ajan sesini bağlamak → **Nasıl kullanılır:** `claude mcp add --transport http voicebox http://127.0.0.1:17493/mcp --header "X-Voicebox-Client-Id: claude-code"` komutuyla ekle; Settings → MCP'de istemci başına ses profilini seç ve `last_seen_at` ile bağlantıyı doğrula. MCP desteklemeyen istemciler için uygulama içindeki `voicebox-mcp` stdio ikilisini kullan.
- **Senaryo:** Dikte ve temizlik → **Nasıl kullanılır:** Kısayolu push-to-talk veya toggle moduna bağla; LLM refinement'ı (dolgu kelime temizliği) aç. Hatalı transkripti Captures sekmesinde farklı Whisper boyutuyla veya Parakeet ile yeniden çıkar; ses profilini içe/dışa aktarıp yedekle.
- **Senaryo:** Güvenli ve sürdürülebilir kullanım → **Nasıl kullanılır:** API'yi 127.0.0.1'de tut; ters proxy/LAN/Docker port eşlemesi yapacaksan 0.7 güvenlik notunu oku. Yükseltmeden önce açık issue'lara ve changelog'a bak, kritik işlerde önceki sürüm ikilisini sakla; ses klonlarken yalnız kendi sesin veya yazılı izinli sesleri kullan.

## Alternatifler
- **VoiceStudio (debpalash/VoiceStudio)** — aynı yerel ElevenLabs alternatifi iddiası; 20+ TTS/9+ ASR motoru ve dublaj/çeviri öne çıkar, AGPL-3.0 ve Electron. Motorları daha çok denemek veya dublaj istiyorsanız; GPL/AGPL sorun değilse.
- **ElevenLabs** — bulutta en cilalı ses kalitesi ve düşük gecikme; GPU/disk yönetimi istemiyorsanız ve sesi buluta yüklemek sizin için sorun değilse.
- **WisprFlow** — sadece dikte tarafı; çapraz platformda olgun otomatik yapıştırma istiyor, TTS/klonlama istemiyorsanız.
- **Coqui TTS / XTTS** — tek motorlu, kütüphane/CLI odaklı ses klonlama; masaüstü arayüzü, dikte ve MCP istemiyorsanız.
- **Kokoro** — 82M'lik hafif, hızlı CPU TTS; yalnız hazır seslerle hızlı konuşma üretmek istiyorsanız.
- **OpenAI TTS API** — altyapı kurmadan hızlı entegrasyon; gizlilik ve yerel çalışma şart değilse.

## Karar özeti
- ✅ **Kullan:** Sesi makineden çıkarmadan klonlama, TTS, dikte, STT ve sesli kitabı tek uygulamada istiyorsanız; Apple Silicon veya NVIDIA/AMD GPU'lu bir masaüstünüz varsa; Claude Code/Cursor gibi ajanlara ses vermek (MCP) veya OpenAI uyumlu yerel TTS endpoint'i kurmak istiyorsanız; büyük ve hızlı büyüyen ama tek geliştiriciye dayalı bir projeyi ticari olmayan ya da lisansı incelenmiş işlerde kullanabiliyorsanız.
- ❌ **Kullanma:** Kapalı kaynak bir ürüne gömmeyi veya ticari yeniden dağıtımı planlıyorsanız (GPL-3.0 ikililer + model lisansları); düşük donanımlı/Intel Mac veya GPU'suz bir makinede hızlı üretim bekliyorsanız; kurumsal SLA, düşük issue yükü ve çok kişili bakım şartsa; rızasız ses klonlama riskini üstlenmek istemiyorsanız veya kripto token fonlamalı bir projeyi kurumsal ortamda onaylatamıyorsanız.
