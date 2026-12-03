# betterwispr — macOS için ücretsiz, açık kaynak, tamamen yerel (offline) sesli dikte uygulaması

**Repo:** https://github.com/opennookorg/betterwispr · **Dil:** Swift · **Lisans:** Apache-2.0

## Ne işe yarar?
BetterWispr, Mac'te herhangi bir uygulamada kısayola basılı tutup konuşmanızı ve bıraktığınızda yazıya çevrilmiş metnin imlecinizin olduğu yere yapıştırılmasını sağlar. Ses tanıma tamamen cihazda çalışır (Whisper, NVIDIA Parakeet veya Apple'ın yerleşik konuşma tanıması); sesiniz siz açıkça bulut bağlantısı eklemedikçe Mac'ten çıkmaz. Ücretli ve bulut tabanlı Wispr Flow'a ücretsiz, gizlilik odaklı bir alternatif olarak konumlanıyor.

## Kullanım alanları
- Her uygulamaya hızlı dikte: e-posta, Slack, notlar, doküman yazımı (⌥ Space bas-tut-konuş-bırak)
- Claude Code, Codex, Cursor gibi AI kodlama ajanlarına sesle prompt yazma
- Toplantı notu alma: canlı transkript + yerel model (Apple Intelligence veya Ollama) ile özet, aksiyon maddeleri; yeni sürümde konuşmacı ayrıştırma (Speaker 1/2...)
- Ses/dosya ve video linki transkripti: dosya sürükle veya link yapıştır (yt-dlp), zaman damgalı metin/Markdown çıktısı
- Jargonlu ekipler için sözlük: isim ve terimleri bir kez düzelt, uygulama öğrensin; "comma", "new line", "scratch that" gibi sesli komutlar
- Gizliliğin kritik olduğu işler: hukuk, sağlık, savunma — kayıtlar cihazda kalır, buluta zorunlu yükleme yok

## Avantajlar
- Tamamen ücretsiz ve Apache-2.0 açık kaynak; hesap, abonelik veya API anahtarı zorunlu değil
- Yerel çalışma: kurulum sonrası internet gerekmez, ses buluta gitmez (bulut bağlantısı isteğe bağlı ve kullanıcı seçimi)
- Model çeşitliliği: Whisper large-v3 turbo, Parakeet v2/v3/Ultra, Apple on-device; aralarında hızlı geçiş
- Özellik seti zengin: toplantı notları, konuşmacı ayrıştırma, dosya/link transkripti, sözlük, düzeltme öğrenme, uygulama bazlı yazım stili
- Şeffaf benchmark: sürüm notlarında WER (hata oranı) ve doğruluk testleri sayılarla paylaşılıyor — nadir bir dürüstlük
- Çok hızlı gelişiyor: ilk sürümden (7 Ekim 2026) bu yana 1 haftada 245 commit, 5 sürüm, 333 yıldız

## Dezavantajlar
- Çok genç proje (~1 haftalık): uzun vadeli bakım garantisi yok, API'ler ve ayarlar sık değişiyor
- Sadece macOS 14+ ve pratikte Apple Silicon öneriliyor; Intel build var ama yavaş, Windows/Linux yok
- Yoğun rekabet: Handy (MIT, ~33 bin yıldız, 3 platform), VoiceInk, OpenWhispr ve superwhisper gibi olgun alternatifler var
- Accessibility (Erişilebilirlik) izni gerektiriyor; güncelleme sonrası yapıştırma bozulabiliyor ve izni yeniden eklemek gerekebiliyor
- İsimlendirme riski: "Wispr" adı marka tesciline takılabilir (Hacker News'te de dile getirildi)
- Gizlilik notu: ayar/geçmiş dosyası (`workspace.json`) şifresiz; bulut bağlantı kullanılırsa ses o sağlayıcıya gider
- Toplantı özeti için Apple Intelligence ya da ayrıca Ollama kurulumu gerekiyor; model indirmeleri büyük

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **549** · Fork: **60** · Açık issue/PR: **25** · Son push: 2026-11-14 · Son sürüm: **v0.1.6** (2026-11-13)
- İlk sürüm: 7 Ekim 2026 · Son commit: 15 Ekim 2026 · Yıldız: 333 · Fork: 22 · Açık issue: 13 · Son sürüm: v0.1.5 (12 Ekim 2026)
- Değerlendirme: aktif — haftalık hayatı olan bir proje için olağanüstü yoğun katkı; ancak henüz "kanıtlanmış" sayılamaz

## Best practices
- **Senaryo:** AI ajanlarına sesle prompt yazmak (Claude Code, Codex) → **Nasıl kullanılır:** Ayarlardan terminal/IDE için ayrı yazım modu tanımlayın; tekni̇k terimleri ve proje adlarını sözlüğe ekleyin; bulut modeli yerine Parakeet Ultra ile yerel kalın.
- **Senaryo:** Gizliliğin kritik olduğu ortam → **Nasıl kullanılır:** Yalnızca yerleşik yerel modelleri kullanın, "Bring your own model" bulut bağlantılarını hiç eklemeyin, History'i kapatın.
- **Senaryo:** Toplantı notu çıkarma → **Nasıl kullanılır:** Toplantı modunu açın, özet modeli olarak Apple Intelligence yerine Ollama + llama3.1:8b kurun; hem ücretsiz hem tamamen yerel kalır.
- **Senaryo:** Video/podcast transkripti → **Nasıl kullanılır:** Linki yapıştırın; yt-dlp'yi uygulama içinden tek tıkla kurun, çıktıyı Markdown olarak dışa aktarın.
- **Senaryo:** Sürekli yanlış yazılan isim/terimler → **Nasıl kullanılır:** İlk yanlıştan sonra History'den veya yapıştırma sonrası metni düzeltin; uygulama bir sonraki sefer doğrusunu yazar (düzeltme öğrenme).
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Homebrew ile kurmayın, GitHub Releases'ten DMG alın; Sparkle imza doğrulamalı güncelleme akışını koruyun; ilk kullanımdan önce Accessibility iznini verin.

## Alternatifler
- **Handy** (MIT, ~33 bin yıldız, macOS+Windows+Linux) — Windows/Linux da gerekiyorsa veya en olgun açık kaynak dikte aracı isteniyorsa
- **VoiceInk** (GPL-3.0, macOS, kaynak ücretsiz / derlenmiş $25) — daha cilalı hazır uygulama, uygulama başına modlar istiyorsanız
- **superwhisper** ($8.49/ay veya $249.99 ömr boyu) — iPhone/Windows desteği, hazır ve ticari destekli deneyim isteniyorsa
- **Wispr Flow** (bulut, abonelik) — mobil + masaüstü tek hesap, MCP entegrasyonu ve ticari destek gerekiyorsa
- **MacWhisper** — dikte değil, öncelikle dosya/medya transkripti ve toplantı arşivi için

## Karar özeti
- ✅ **Kullan:** Mac'te (Apple Silicon) ücretsiz, gizlilik odaklı dikte + toplantı notu istiyorsanız; haftalık güncellenen bir projeyi takip etmek ve ara sıra pürüzü göze almak size uygunsa.
- ❌ **Kullanma:** Windows/Linux veya mobil desteği şartsa, kurumsal destek/SLA gerekiyorsa, ya da "kur ve unut" kararlılığında bir araç istiyorsanız — o durumda Handy, VoiceInk veya superwhisper'a bakın.
