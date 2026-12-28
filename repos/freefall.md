# freefall — Sesle konuşup ekranı izleyen, tuş/fareyle tıklayan açık kaynak masaüstü ajanı (OpenAI Skydive'a alternatif)

**Repo:** https://github.com/walidboulanouar/freefall · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Freefall, macOS'ta (Windows/Linux önizlemede) ses veya yazıyla verdiğiniz görevi ekranı görerek kendi yapan bir masaüstü ajandır: ⌃Space'i basılı tutar ("Talk, it clicks") ya da popover'a yazarsınız, konuşmanız bitmeden planlamaya başlar, ekran görüntüsü + erişilebilirlik metnini seçtiğiniz modele gönderir, her komut satırını güvenlik kapısından geçirip fare/klavye eylemine çevirir. Model kilidi yoktur: OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek ya da Ollama/LM Studio/vLLM gibi kendi makinenizdeki modeller; Mac uygulamasında ChatGPT planıyla (Codex CLI üzerinden, anahtarsız) da çalışır. Ana fikir, hızlı soruları küçük bir "karar modeli"ne verip büyük modeli sadece planlatmaktır.

## Kullanım alanları
- Sesle gündelik masaüstü işleri: "Rehberde Jev'i bul", sekme açma, kaydırma, uygulama/klasör açma, tarayıcıda arama yapma
- Uygulamalar arası tekrarlı tıklama/yazma işleri (form doldurma, liste tarama, hazır şablon yazma)
- Eller-serbest kullanım: fareyi hiç oynatmadan Background modunda siz başka iş yaparken arka planda eylem
- Guide modu: ajan ekranı işaretleyip çizer, hiç tıklamaz — eğitim/destek anlatımı için
- Diğer kodlama ajanlarından MCP üzerinden ekran görevi başlatmak (Claude Code, Codex, Cursor; aynı güvenlik kapısından)
- Önce Dry-run'da risksiz deneme: gerçek ekranda planı gösterir, hiçbir şeye tıklamaz

## Avantajlar
- Model bağımsızlığı: tek `vendor:model` dizesiyle sağlayıcı değişir, vendor SDK'sı yok; yerel modelde her şey makinede kalır, Demo modu anahtarsız/çevrimdışı çalışır
- Hız tasarımı: kısmi transkriptler konuşurken kontrol edilir, komutlar yazıldığı anda güvenlik kapısına girer; "kaydır, sonraki sekme, yakınlaştır" gibi anlık komutlar modelsiz ~ms içinde koşar
- Güvenlik: varsayılan Background modu imleci oynatmaz; gönderme/silme/ödeme/parola girme öncesi onay sorar, parola alanları asla okunmaz, telemetri yok, anahtarlar login Keychain'de
- Kontrol sizde: Esc'ye 1 saniye içinde iki kez basınca her şey durur, fare/klavyeye dokununca Drive/Dry-run'da duraklatır; Private modda sadece seçili uygulama yakalanır, gerisi maskelenir
- Gizlilik şeffaflığı: ilk kareden önce neyin kime gideceğini söyler, menü çubuğu "Screen → OpenAI" gibi akışı gösterir; ses makinede kalsın isterseniz yerel Whisper (127.0.0.1)
- MIT lisanslı, Python beyin + yerel Swift menü çubuğu uygulaması; MCP sunucusu ve `freefall serve` beyin sunucusu

## Dezavantajlar
- Çok yeni ve aşırı hızlı: 15 Aralık 2026'da açıldı, 6 günde 37 bin yıldız; v0.3.0 olgun değil, 2.247 açık issue/PR bakım yükü sinyali
- İmzalı değil: macOS DMG'sinde Apple Developer ID yok (ilk açılışta Gatekeeper'ı aşmanız gerekir), Windows MSI da imzalı değil; Intel Mac desteklenmez (sadece Apple silicon, macOS 14+)
- Windows/Linux önizlemede: gerçek makinelerde daha çok test gerekiyor, "pürüzlü kenarlara hazırlıklı olun" diyor README; Live (tam çift yönlü sesli) mod da önizleme, bazı backend'ler canlıya karşı koşulmamış
- Veri dışarı çıkar (bulut modelse): ekran kareleri, ses ve uygulama metni seçtiğiniz sağlayıcıya gider; gizlilik isterseniz yerel model gerekir ve yerel modelin kalitesi/grounding'i zayıf olabilir
- Ücretsiz olan uygulama, model ücretini siz ödersiniz: planlayıcı + karar modeli + konuşma modeli ayrı ayrı ücretlendirebilir; ChatGPT planı da paylaşılan kullanım kotasına girer
- Kurulum/izin karmaşası: Screen Recording, Accessibility, Microphone izinlerinin Freefall.app'in kendisine verilmesi gerekir (terminaldeki izin işe yaramaz), Screen Recording sonrası Quit & Reopen şart; ekran ajanı özünde kırılgan — piksel hedefi şaşabilir, yanlış uygulamada tıklayabilir; onaylar ayardan kapatılabilir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **38.928** · Fork: **6.547** · Açık issue/PR: **2.362** · Son commit: **2026-12-18** · Son sürüm: **v0.3.0** (2026-12-17) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-18, son push 2026-12-21 ve son sürüm v0.3.0 (2026-12-17); hızlı tempo sürerken 2.362 açık issue/PR birikmiş durumda.

## Best practices
- **Senaryo:** İlk deneme, güven kazanma → **Nasıl kullanılır:** Anahtarsız Demo ya da **See it work first** dry-run ile açın; sonra Dry-run modunda gerçek ekranda tek adımlık, geri alınabilir bir görev ("örnek listede X'i bul") verin, planı izleyin, tıklama görmeden Drive'a geçmeyin
- **Senaryo:** Parmak serbest / iş yaparken çalışsın → **Nasıl kullanılır:** Background modunda tutun (imleç oynamaz), Esc-iki-kez ve "dokununca durur" alışkanlığını öğrenin; gönderme/silme/ödeme onaylarını ayarlardan kapatmayın
- **Senaryo:** Hassas projede gizlilik → **Nasıl kullanılır:** Ollama/LM Studio ile yerel model seçin, ses için "Voice stays on this Mac" (yerel Whisper) açın, Private modda sadece tek uygulamayı paylaşın; neyin gönderildiğini menü çubuğu ve readiness.json'dan kontrol edin
- **Senaryo:** Erişilebilirlik / klavye kısayolu çakışması → **Nasıl kullanılır:** ⌃Space kaynak değiştiriyorsa varsayılan ⌃⇧Space'e bırakın, talk kısayolunu Settings > Shortcuts'tan doğrulayın; izin vermeden önce `make doctor` çıktısını okuyun
- **Senaryo:** Ajanlara ekran işi delege etme → **Nasıl kullanılır:** `freefall mcp` sunucusunu 127.0.0.1 + bearer token ile başlatın (token'ı paylaşmayın — aynı beyne ve ekran görüntülerine erişim verir), görevi dry-run'da başlatıp onaylayın

## Alternatifler
- **OpenAI Skydive** — resmi, imzalı, daha akıcı deneyim istiyorsan ve ChatGPT Pro ($100/ay'dan) bütçen varsa; karşılığında sadece OpenAI modelleri, sadece macOS
- **HeyClicky** — macOS/Windows'ta hazır ürün deneyimi yeterliyse (ücretsiz katman + ücretli planlar, kapalı kaynak, model satıcı seçer)
- **macOS Voice Control + Kısayollar** — model maliyeti/güven riski olmadan sadece sesle kontrol ve hazır otomasyon yeterliyse; doğal dilde planlama yapmaz
- **Yapılandırılmış API/MCP entegrasyonu** — iş yapılacak uygulamanın API'si varsa ekran tıklamasındansa onu seç; tekrarlanabilirlik ve denetlenebilirlik açısından ekran ajanından üstün

## Karar özeti
- ✅ **Kullan:** Skydive'ın Pro ücretine/tek model kilidine takılmadan, kendi modelini (bulut ya da yerel) seçerek Mac'te sesle ekran işi yaptırmak istiyorsan; önce Dry-run/Guide ile risksiz başlayıp Background modda çalıştıracaksan.
- ❌ **Kullanma:** Hassas veriyi bulut modele gönderemiyorsan ve yerel model kalitesine güvenmiyorsan; Intel Mac'in varsa; imzalı/olgun ürün, düşük issue sayısı ve Windows/Linux'ta istikrar şartsa; tek seferlik basit iş için bile izin+onay yükünü istemiyorsan.
