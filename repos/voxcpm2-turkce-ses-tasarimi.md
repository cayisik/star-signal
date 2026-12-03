# voxcpm2-turkce-ses-tasarimi — 4 GB ekran kartında çalışan, tarifle ses tasarlayan Türkçe TTS aracı

**Repo:** https://github.com/alexturkey/voxcpm2-turkce-ses-tasarimi · **Dil:** Python (+ Swift) · **Lisans:** Apache-2.0

## Ne işe yarar?
VoxCPM2 (2B parametreli TTS modeli) üzerine kurulu, Türkçe odaklı bir ses tasarım aracı. İngilizce bir tarifle ("kalın sesli, sıcak tonlu bir belgesel anlatıcısı") ses üretiyorsun, beğendiğin varyantı seçiyorsun ve o sesle Türkçe metin okutuyorsun. Kilit iddiası donanım tarafında: yamalanmış audio.cpp motoruyla model **4 GB'lık bir GTX 1050 Ti**'ye sığıyor. 14 hazır ses (7 Türkçe + İngilizce, Fransızca, Almanca, İspanyolca, Rusça, Çince, Japonca anlatıcı), 30 dilde okuma ve 30 dilde arayüz var. Her şey yerel çalışıyor.

## Kullanım alanları
- Türkçe belgesel, tanıtım, eğitim videosu için anlatıcı sesi üretmek.
- Seslendirme sanatçısı bulmadan prototip/demo sesi hazırlamak.
- Çok dilli içerik: tek projede 8 dilde native anlatıcı sesi.
- Kendi sesini klonlayıp (izinli) video dublajında kullanmak — DubWorld ile entegre.
- Offline çalışma gerektiren ortamlar (buluta ses göndermeden).
- Düşük VRAM'li makinede TTS denemek (4 GB hedefi).

## Avantajlar
- **Somut ve belgelenmiş optimizasyon:** Q8_0 GGUF (2.95 GB) ile bf16 (4.77 GB) arasındaki fark, istek bazlı KV cache (`VOXCPM2_KV_CAPACITY=auto`) ve yamanın hangi env değişkeniyle ne yaptığı tablo halinde `docs/4gb.md`'de yazılı. "4 GB'ta çalışır" iddiası ölçümle desteklenmiş.
- **Türkçe'ye gerçekten eğilmiş:** Türkçe telaffuz sözlüğü, 7 hazır Türkçe ses, Türkçe README ve dokümanlar.
- **Yerel ve gizlilik dostu:** bulut API yok; ses ve metin makineden çıkmıyor.
- **Dürüst mühendislik notları:** modelin ~30 saniye üstünde ritmi kaydırdığı açıkça söyleniyor; çözüm olarak cümle cümle üretim + sabit referans + seed kullanılıyor.
- **İyi dokümantasyon seti:** `4gb.md`, `linux.md`, `mac.md`, `AGENTS.md`, `ETHICS.md`, `CHANGELOG.md` ve 144 hazır tarif (18 rol × 8 dil).
- **Etik guardrail'ler:** klonlama yalnızca kendi sesin veya açık izinle; arayüz onay istiyor; üretilenin AI olduğunun etiketlenmesi şart koşuluyor.
- **Ajan entegrasyonu:** `.claude/skills/ses-tasarimi/SKILL.md` ile Claude Code akışı hazır; Apache-2.0.

## Dezavantajlar
- **Çok yeni ve küçük:** 22 Ekim 2026'da açılmış (~10 gün), 374 yıldız, 43 fork, tek geliştirici. Üretimde kanıtlanmış kullanım yok.
- **Donanım iddiası dardır:** 4 GB hedefi CUDA/NVIDIA için. AMD/Intel'de Vulkan hâlâ deneniyor (issue #6), Apple Silicon'da CUDA yok — macOS tarafı sınırlı.
- **Türkçe-öncelikli asimetri:** 30 dilde okuma var ama hazır ses 8 dilde; Türkçe telaffuz sözlüğü diğer dillere uygulanmıyor, bu dillerde telaffuz daha zayıf olabilir.
- **Modelin kendi lisansı ayrı:** repo Apache-2.0, ama VoxCPM2 ağırlıklarının ve üçüncü taraf bileşenlerin lisansı `THIRD_PARTY.md`'de; ticari kullanımdan önce ayrıca kontrol edilmeli.
- **Kalite sabit ve sınırlı:** 16 step, cfg 2.0 sabit; ayar aralığı dar. Uzun tek nesilde ton kayması bilinen bir kısıt, cümle bazlı üretimde cümleler arası ton farkı oluşabilir.
- **Kurulum Windows-öncelikli:** `baslat.bat` ana yol; Linux/macOS ikincil (Dockerfile ve `baslat.command` var ama daha az test edilmiş).
- **Otomatik kalite ölçümü yok:** 12 test dosyası var, ancak ses kalitesi/doğallık objektif metrikle ölçülmüyor; değerlendirme dinleme testine dayanıyor.
- **Klonlama etiği kullanıcıda:** guardrail'ler var ama kötüye kullanım teknik olarak mümkün; taklit, dolandırıcılık ve yanıltma yasal risk doğurur.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **502** · Fork: **73** · Açık issue/PR: **4** · Son push: 2026-11-27 · Son sürüm: **v0.3.2** (2026-11-08)
- Son commit: **1 Kasım 2026** (`6a9f0da`) · Yıldız: **374** · Fork: 43 · Açık issue: **4** (hepsi tartışma/test başlığı) · Son sürüm: **2 release**
- Oluşturulma: 22 Ekim 2026 · 208 dosya · ~12 MB · Python 190 KB + Swift 99 KB
- Değerlendirme: **aktif ve yeni** — günlük commit, hızlı dokümantasyon; olgunluk ve üretim kanıtı yok

## Best practices
- **Senaryo:** 4 GB kartta çalıştırmak → **Nasıl kullanılır:** Q8_0 GGUF modelini ve `VOXCPM2_KV_CAPACITY=auto` ayarını kullan; tarayıcı/OBS gibi VRAM tüketen uygulamaları kapat, aksi halde OOM alırsın.
- **Senaryo:** Türkçe telaffuz → **Nasıl kullanılır:** Türkçe sözlüğün uygulandığı yolu kullan; yabancı kökenli kelime ve kısaltmaları içeren bir test cümlesi setiyle önce doğrula, sonra uzun metne geç.
- **Senaryo:** Uzun metin → **Nasıl kullanılır:** Metni cümle başına bir satır olacak şekilde böl; aynı referans kaydı ve seed'i sabit tut. Ton kayması görürsen cümleleri daha kısa parçalara ayır.
- **Senaryo:** Ses klonlama → **Nasıl kullanılır:** Yalnızca kendi sesin veya yazılı izin aldığın sesi kullan; arayüzdeki onay adımını atlama, üretilen materyali AI olarak etiketle.
- **Senaryo:** Ticari kullanım → **Nasıl kullanılır:** `THIRD_PARTY.md` ve VoxCPM2 ağırlık lisansını oku; gerekirse hukuk onayı al. Repo lisansı (Apache-2.0) tek başına yeterli değil.
- **Senaryo:** Yayına alma → **Nasıl kullanılır:** Her partiden örnek dinlet, cümleler arası ton tutarlılığını kontrol et; kritik seslendirmede insan (profesyonel) dinleme koy.

## Alternatifler
- **ElevenLabs / Azure TTS** — bulut, ticari, yüksek doğallık; veri dışarı çıkar, ücretli.
- **Coqui XTTS v2** — yerel, çok dilli, klonlama destekli; 4 GB hedefi ve Türkçe özelleştirmesi yok.
- **Piper** — CPU'da çok hızlı, hafif; kalite ve ses tasarımı esnekliği daha düşük.
- **F5-TTS / Fish Speech** — açık kaynak, güçlü klonlama; VRAM ihtiyacı daha yüksek.
- **VoxCPM2 (upstream)** — yamasız sürüm; 4 GB'a sığmaz, ama resmî ve güncel.
- **Kokoro / StyleTTS2** — hafif ve hızlı; Türkçe desteği ve tarifle ses tasarımı yok.

## Karar özeti
- ✅ **Kullan:** Türkçe seslendirme üretiyorsan, elinde 4 GB civarı NVIDIA kart varsa, yerel/offline çalışmak istiyorsan ve "tarifle ses tasarlama" akışı işine yarıyorsa.
- ❌ **Kullanma:** Üretim SLA'sı ve uzun vadeli destek gerekiyorsa (10 günlük, tek kişilik proje); Apple Silicon/AMD'de çalıştırmayı planlıyorsan; ticari kullanım lisansını netleştirmediysen; ses klonlamayı izinsiz kullanacaksan.
