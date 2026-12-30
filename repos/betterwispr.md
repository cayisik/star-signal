# betterwispr — macOS için yerel dikte ve toplantı notları, 0.2 sürümü ücretli

**Repo:** https://github.com/opennookorg/betterwispr · **Dil:** Markdown (güncel depo) · **Lisans:** 0.2 ticari, kaynak yayımlanmıyor

## Ne işe yarar?
BetterWispr ile Mac’te ⌥ Space tuşlarını basılı tutup konuşursunuz. Tuşları bıraktığınızda metin imlecin bulunduğu alana eklenir. Ses tanıma varsayılan olarak cihazda gerçekleşir. Bulut sağlayıcısı seçerseniz ses o sağlayıcıya gider. 0.2 sürümü Mac başına tek seferlik 9 dolar ve varsa vergi karşılığında satılıyor. İlk açılışta lisans anahtarı gerekiyor.

## Kullanım alanları
- Her uygulamaya hızlı dikte: e-posta, Slack, notlar, doküman yazımı (⌥ Space bas-tut-konuş-bırak)
- Claude Code, Codex, Cursor gibi AI kodlama ajanlarına sesle prompt yazma
- Toplantı notu alma: canlı transkript + yerel model (Apple Intelligence veya Ollama) ile özet, aksiyon maddeleri; yeni sürümde konuşmacı ayrıştırma (Speaker 1/2...)
- Ses/dosya ve video linki transkripti: dosya sürükle veya link yapıştır (yt-dlp), zaman damgalı metin/Markdown çıktısı
- Jargonlu ekipler için sözlük: isim ve terimleri bir kez düzelt, uygulama öğrensin; "comma", "new line", "scratch that" gibi sesli komutlar
- Yerel dikte denemesi — kurum politikalarını ve geçmiş saklama ayarlarını deneme verisiyle kontrol edin.

## Avantajlar
- Abonelik gerekmiyor. 0.2 lisansının süresi dolmuyor. Önceki sürümün ayar, geçmiş ve model klasörleri korunuyor.
- Yerel çalışma: kurulum sonrası internet gerekmez, ses buluta gitmez (bulut bağlantısı isteğe bağlı ve kullanıcı seçimi)
- Model çeşitliliği: Whisper large-v3 turbo, Parakeet v2/v3/Ultra, Apple on-device; aralarında hızlı geçiş
- Özellik seti zengin: toplantı notları, konuşmacı ayrıştırma, dosya/link transkripti, sözlük, düzeltme öğrenme, uygulama bazlı yazım stili
- Şeffaf benchmark: sürüm notlarında WER (hata oranı) ve doğruluk testleri sayılarla paylaşılıyor — nadir bir dürüstlük
- Yeni sürümde fn tuşuna iki kez dokunarak dikteyi başlatabilir, kendi kısayol komutlarınızı oluşturabilirsiniz.

## Dezavantajlar
- 0.2 için deneme sürümü yok. Ücretsiz 0.1.6 ve önceki sürümler çalışmaya devam ediyor ancak artık güncelleme ve destek almıyor.
- Sadece macOS 14+ ve pratikte Apple Silicon öneriliyor; Intel build var ama yavaş, Windows/Linux yok
- Yoğun rekabet: Handy (MIT, ~33 bin yıldız, 3 platform), VoiceInk, OpenWhispr ve superwhisper gibi olgun alternatifler var
- Accessibility (Erişilebilirlik) izni gerektiriyor; güncelleme sonrası yapıştırma bozulabiliyor ve izni yeniden eklemek gerekebiliyor
- İsimlendirme riski: "Wispr" adı marka tesciline takılabilir (Hacker News'te de dile getirildi)
- Gizlilik notu: ayar/geçmiş dosyası (`workspace.json`) şifresiz; bulut bağlantı kullanılırsa ses o sağlayıcıya gider
- Toplantı özeti için Apple Intelligence ya da ayrıca Ollama kurulumu gerekiyor; model indirmeleri büyük

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **574** · Fork: **70** · Açık issue/PR: **23** · Son commit: **2026-12-21** · Son sürüm: **v0.1.6** (2026-11-13) · Son push: 2026-12-21 · Arşiv: hayır
- **30 Aralık 2026 güncellemesi.** Yukarıdaki sayılar eski deponun tarihsel kaydıdır. [Güncel README](https://github.com/opennookorg/betterwispr#readme) artık kaynak kodu sunmuyor. Aşağıdaki 0.1 serisine ait kullanım notları eski kurulumlar içindir. Yeni sürümde aynı seçeneklerin bulunduğunu satın almadan önce kontrol edin.

## Best practices
- **Senaryo:** AI ajanlarına sesle prompt yazmak (Claude Code, Codex) → **Nasıl kullanılır:** Ayarlardan terminal/IDE için ayrı yazım modu tanımlayın; teknik terimleri ve proje adlarını sözlüğe ekleyin; bulut modeli yerine Parakeet Ultra ile yerel kalın.
- **Senaryo:** Gizliliğin kritik olduğu ortam → **Nasıl kullanılır:** Yalnızca yerleşik yerel modelleri kullanın, "Bring your own model" bulut bağlantılarını hiç eklemeyin, History'i kapatın.
- **Senaryo:** Toplantı notu çıkarma → **Nasıl kullanılır:** Toplantı modunu açın, özet modeli olarak Apple Intelligence yerine Ollama + llama3.1:8b kurun; özet için ayrıca bir bulut aboneliğine ihtiyaç kalmaz.
- **Senaryo:** Video/podcast transkripti → **Nasıl kullanılır:** Linki yapıştırın; yt-dlp'yi uygulama içinden tek tıkla kurun, çıktıyı Markdown olarak dışa aktarın.
- **Senaryo:** Sürekli yanlış yazılan isim/terimler → **Nasıl kullanılır:** İlk yanlıştan sonra History'den veya yapıştırma sonrası metni düzeltin; uygulama bir sonraki sefer doğrusunu yazar (düzeltme öğrenme).
- **Senaryo:** 0.2’ye geçiş → **Nasıl kullanılır:** Eski sürümün güncelleme ekranı 0.2’yi sunmuyor. Ayarlarınızı ve geçmişinizi yedekleyin. Lisans aldıktan sonra Intel veya Apple Silicon için doğru DMG dosyasını seçin, çalışan uygulamayı kapatın ve yeni kopyayı Uygulamalar klasörüne taşıyın. İlk denemeyi boş bir belgede yapın. “Send it” komutu yapıştırmanın ardından Return tuşuna da basabildiği için bir sohbet penceresinde istemeden mesaj gönderebilirsiniz.

**Uygulama örneği.** Önce sürüm numaranızı kontrol edin. Eski ücretsiz kurulumu korumakla 0.2’ye geçmek farklı kararlardır. Güncel depoda yalnız README bulunduğu için yeni sürümün uygulama kodunu buradan denetleyemezsiniz.

## Alternatifler
- **Handy** (MIT, ~33 bin yıldız, macOS+Windows+Linux) — Windows/Linux da gerekiyorsa veya en olgun açık kaynak dikte aracı isteniyorsa
- **VoiceInk** (GPL-3.0, macOS, kaynak ücretsiz / derlenmiş $25) — daha cilalı hazır uygulama, uygulama başına modlar istiyorsanız
- **superwhisper** ($8.49/ay veya $249.99 ömür boyu) — iPhone/Windows desteği, hazır ve ticari destekli deneyim isteniyorsa
- **Wispr Flow** (bulut, abonelik) — mobil + masaüstü tek hesap, MCP entegrasyonu ve ticari destek gerekiyorsa
- **MacWhisper** — dikte değil, öncelikle dosya/medya transkripti ve toplantı arşivi için

## Karar özeti
- ✅ **Kullan:** Mac’te yerel dikte ve toplantı notu istiyorsanız ve cihaz başına tek seferlik ücreti kabul ediyorsanız.
- ❌ **Kullanma:** Güncel kaynak kodu incelemek, desteklenen ücretsiz sürüm kullanmak veya Windows ve Linux’ta çalışmak istiyorsanız.
