# scarlet — sohbetle kurgu yapıp her değişikliği orijinaliyle karşılaştırmanı sağlayan açık kaynak AI video editörü

**Repo:** https://github.com/Forward-Future/scarlet · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Scarlet, macOS/Windows/Ubuntu için Tauri 2 tabanlı (Rust kabuk + Node/SQLite motoru + FFmpeg) bir AI video editörüdür: ham görüntüyü bırakır, istediğiniz kesimi yazıyla/dikteyle anlatırsınız (veya `/` ile bir kurgu becerisi seçersiniz), ajan yanlış başlangıçları, tekrar çekimleri, dolgu sesleri ve ölü sessizlikleri keser. Her değişikliği kırmızı "review bar"da orijinaliyle karşılaştırıp Keep/Revise/Reject dersiniz; sonunda MP4, altyazı (SRT/VTT) veya DaVinci/FCP/Premiere'e zaman çizelgesi devri çıkarırsınız. Örnek akış: ~52 dakikalık ham kayıt `/matt-talking-head` ile 23 dk 43 sn'lik kurguya iner; editörde ajan kurguyu önerir, Scarlet renderlar, yaratıcı kararı siz verirsiniz.

## Kullanım alanları
- Konuşan kafa, podcast ve ders kurgusu: `/dialogue-pass` ile tekrar çekim, yanlış başlangıç, dolgu ve ölü hava kesimi
- Transkriptte arama ve tek kelimeye müdahale: cümleyi arayıp çekimleri karşılaştırma, pasajı işaretleyip sadece o sözlere değişiklik isteme
- PiP/B-roll ve grafik otomatik yerleştirme: konuşmacıyı köşeden yukarı taşıma, logo çakışmasını review'a işaretleme, başlık/motion graphic üretimi
- Hazır iş akışları: `/tutorial`, `/podcast`, `/product-demo`, `/vlog`, `/short` (dikey Short), `/clips` (15–90 sn klipler), renk dönüşümü (S-Log/Apple Log/HLG)
- NLE'ye devir: FCPXML (Resolve/FCP), Premiere XML/OTIO handoff klasörü, işlenmiş sesi WAV ayrı dosyalarla
- Paralel ve uzak çalışma: aynı anda birden çok revizyon, linked computers (Tailscale) ile başka makineden proje açma, headless sunucu/CLI ile otomasyon

## Avantajlar
- İnceleme merkezli tasarım: kesilen 8,1 saniye kırmızı bantta görünür, `\` ile Before/After geçişi, Keep/Revise/Reject; "Needs review" yargı çağrılarını toplar, nihai kontrol kırık/tekrar kelime ve kadraj sıçramasını arar, doğrulayamıyorsa bunu söyler — kör ajan kesimini engelleyen güçlü bir dürüstlük katmanı
- Orijinal kayıtlara dokunulmaz: değişiklikler geri alınabilir, her kesinin kendi sohbeti var, bağlantılı değişiklikler (grafik+ kamera hareketi) birlikte tutulur/reddedilir, undo hem kesiye hem review kararına işler
- Beceri sistemi Markdown'da: `/talking-head` gibi hazır kurgu tarifleri birleştirilebilir, "learnings" kuralları ancak onaylarsanız beceriyi değiştirir, tercihler `.scarlet-kit` ile paylaşılır — tarzınız ajanlara taşınabilir kurala dönüşür
- Model esnekliği: kendi Claude Code/Codex/Gemini planınızla giriş, ya da OpenCode'u Claude'suz çalıştırma; Ollama/LM Studio ile yerel, OpenRouter/özel Anthropic uçlarıyla da — işiten/gören/imaj üreten yardımcı modeller ayrı atanabilir
- Uçtan uca pipeline: çok kamera senkronu (lip-sync), yerel Whisper dökümü (kelime zamanlaması EN/ES), ses temizleme, konuşma altında müziği kısma, altyazı, 16:9/1:1/4:5/9:16 mix'ler, Apple silicon'da yeniden kodlamadan H.264 kopyalama, YouTube'a Private varsayılanıyla bölümlü yükleme
- Olgun mühendislik çevresi: ~3.400 dosyalık repo, SECURITY/CONTRIBUTING/evals belgeleri, günlük sürümler (v0.1.1687), 2.237 yıldız/259 fork; MCP sunucusu (`scarlet-engine mcp`) ve headless motor harici istemcilere de açık

## Dezavantajlar
- Erken ve hızlı: 13 Kasım 2026'da açıldı (~7 hafta), README kendini "active early development" diye tanımlar; günde birden çok build numaralı sürüm (yalnız 29 Aralık'ta 1682→1687) arayüzde sürpriz değişiklik ve hata riski taşır
- Tempo tek kişiye bağlı: katkıların ezici kısmı tek geliştiricide (mberman84, 5.033 katkı; ikinci kişi 183) — Forward Future kanalı sahibi Matthew Berman'ın projesi, otobüs faktörü yüksek
- Maliyet ajanı çalıştırmaktan gelir: kurguyu yapan model sizindir — Claude/Codex/Gemini plan limiti ya da API ücretleri, görsel üretim ve seslendirmede ElevenLabs kredisi; token/görev tahmini API fiyatlarıyla gösterilir ama plan kotası gerçektir
- Telemetri varsayılan açık: paketli sürümler anonim kullanım, review kararları ve görev/export sonuçları PostHog'a gider (medya/döküm/prompt yok denir) — kapatmak için Settings → About'tan telemetriyi silme ya da `SCARLET_TELEMETRY_ENABLED=false` gerekir, hassas görüntüde unutulmamalı
- Gizlilik seçime bağlı: bağladığınız model sağlayıcıları iş için gereken bağlamı alır (prompt, senaryo, döküm alıntıları, ses, görüntü, referans kare); Google Drive seçtiğiniz dosyaları okur/indirir; linked computer onayı projeleri açma/düzenleme yetkisi verir
- Kurulum ve ölçek yükü: kaynaktan derleme Node 22/24 + sabitlenmiş pnpm 12.16.1 + Rust/Tauri/Chrome/ffmpeg/whisper derlemeleri ister (paketli indirme kolaylaştırır); FFmpeg render varsayılanı ve 4K export boyutları (örnekte 23:43 için ~1,7 GB tahmini) disk/zaman ister
- Dil ve olgunluk sınırları: yerel Whisper kelime zamanlaması yalnız İngilizce ve İspanyolca için iyileştirilir; README Türkçe için bir şey söylemiyor, bu yüzden Türkçe kayıtta kesim noktalarını önce kısa bir bölümde deneyin; proje sekmeleri ve "videodan öğrenme" alpha etiketlidir, "Checking with you" ayarı Less ise doğrulanmış görsellerin rutin kontrolü size sorulmaz (kaynağı veya hakkı belirsiz olanlar yine işaretlenir)

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.237** · Fork: **259** · Açık issue: **4** · Açık PR: **3** · Son commit: [2026-12-29](https://github.com/Forward-Future/scarlet/commit/ad4c09c7b4b3483d0478605eba91e735ec194cbd) · Son sürüm: [v0.1.1687](https://github.com/Forward-Future/scarlet/releases/tag/v0.1.1687) (2026-12-29, 8 asset) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/Forward-Future/scarlet)
- Değerlendirme (2026-12-30): **aktif, çok hızlı ama erken** — 13 Kasım'da açıldı, 7 haftada 1.687 build sürümüne ulaştı; 29 Aralık'ta altı sürüm birden çıktı, geliştirme tek baskın geliştiricinin temposuna bağlı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Önce "Try a sample project" ile oturum açmadan 44 saniyelik NASA örneğinde dört kesimi karşılaştırın; hazır olduğunuzda kendi ham kaydınızla `/dialogue-pass` çalıştırıp review bar'da her kesiyi Before/After ile yoklayın
- **Senaryo:** Yargı çağrılarını dengede tutma → **Nasıl kullanılır:** Settings → General → Checking with you'yu dengeli kullanın; rutin temizlikte Less'e alıp sadece işaretli kesileri gözden geçirin, kritik yayın işinde More ile her grafik/kaynak kontrolünü açın
- **Senaryo:** Model ve maliyet → **Nasıl kullanılır:** Kendi Claude/Codex/Gemini planınızla giriş yapın; gören/işiten yardımcıları uygun modele atayın, hassas görüntüde Ollama/LM Studio'yu önce kısa bir klibde deneyip kalitesini ölçün, telemetriyi Settings → About'tan kapatın
- **Senaryo:** Kendi tarzınızı öğretme → **Nasıl kullanılır:** İstediğiniz iş için bir beceriyi seçin (örn. `/talking-head`; Matthew Berman'ın kendi akışı `/matt-talking-head` ise varsayılan olarak kapalıdır, Settings → Skills'ten açın), keep/reject kararlarınızdan öğrenilen kuralları onaylamadan becerinin değişmediğini bilin; seti `.scarlet-kit` dosyasıyla başka makineye taşıyın
- **Senaryo:** Yayına/devre hazırlık → **Nasıl kullanılır:** Export'ta önce boyut tahminini görün, YouTube yüklemesini Private bırakın; renk/final dokunuş profesyonel NLE'de yapılacaksa FCPXML/OTIO + işlenmiş WAV klasörünü devredin

## Alternatifler
- **DaVinci Resolve / Final Cut / Premiere** — renk, efekt ve ince kurgu ana işinizse tam kontrol istiyorsanız; Scarlet timeline'ı bunlara devreder, render/kurgu aracı olarak kalır
- **Descript** — metni silerek kesen bulut tabanlı klasik akışı istiyorsanız (doğrudan transkriptle düzenleme Scarlet'te feature request #1787); dosyanız bulutta, yerel kontrol karşılığında
- **CapCut** — şablon/altyazı odaklı hızlı dikey içerik ve kolay bulut iş akışı istiyorsanız; ajanlı kurgu-onay döngüsü karşılığında
- **claude-video-vision** — kesmek değil izleyip soru sormak istiyorsanız (analiz, soru-cevap)

## Karar özeti
- ✅ **Kullan:** Konuşan kafa/podcast/ders ham görüntülerinizde sohbetle retake-dolgu-ölü hava kesimi yaptırmak, her kesiyi orijinaliyle karşılaştırıp onaylamak ve kendi model planınızı kullanmak istiyorsanız.
- ❌ **Kullanma:** Sinematik kurgu/renk ana işinizse (NLE'ye devredin), model/API hesabınız yoksa ve Ollama/LM Studio ile yerel model kurmayacaksanız (buluta veri göndermemenin yolu da budur), Türkçe ağırlıklı içerikte kelime zamanlamasına güvenecekseniz, ya da erken sürümün günlük değişim hızını kaldıramayacaksanız.
