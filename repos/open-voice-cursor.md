# open-voice-cursor — Mac’te sesli komutlarla fare ve klavye kontrolü

**Repo:** https://github.com/voice-cursor/open-voice-cursor · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Open Voice Cursor, Mac'ini sesle veya yazıyla kullandıran bir menü çubuğu uygulamasıdır. İsteğini söylerken ekran görüntüsüne bakar; tıklar, yazar, sürükler ve sayfayı kaydırır. Uygulamalara eklenti kurmak gerekmez. Claude Code, Codex ve Orca oturumlarının durumunu sorup onlara yeni iş de verebilirsin. Kendi API anahtarın veya yerel modelinle çalışır.

İlk açılış üç adım ister: model bağla, sesi hangi hizmetin yazıya çevireceğini seç ve ekran kaydı ile erişilebilirlik iznini ver. Sonra sağ üstte Viki adlı küçük bulut görünür. Konuştukça cümlenin anlaşılan ilk bölümü uygulanır; sen konuşmaya devam ederken fare hareket edebilir. Bu hız hissi güzeldir, ancak "dosyayı aç, ama silme" gibi cümlelerde sonradan gelen uyarı geç kalabilir.

0.3.0 sürümüyle kodlama ajanları da eklendi. Codex, Claude Code ve Orca oturumlarının ne yaptığını sesle sorabilir, onlara yeni iş verebilirsin. Yani uygulama yalnız fareyi değil, başka ajanları da yönetebilir.

## Kullanım alanları
- Bir belgede sesle taslak yazdırmak.
- Uzun sayfayı kaydırıp özetletmek.
- Ellerini kullanmadan uygulamalar arasında gezinmek.
- Kodlama ajanlarının ne yaptığını sesle öğrenmek.
- Yemek yaparken tarif sayfasını kaydırtıp sonraki adımı okutmak.
- Birkaç ekranı olan masada pencereler arasında sesle geçmek.
- Aynı isteğin farklı modellerde kaça mal olduğunu ölçmek.

## Avantajlar
- **Her uygulamada dener:** ekran, fare ve klavyeyi doğrudan kullanır.
- **Aracı sunucu yok:** hesap ve telemetri istemez; istek seçtiğin sağlayıcıya gider.
- **İşlem kaydı var:** kullandığı görüntüyü, komutları ve tahmini maliyeti gösterir.
- **Durdurması kolay:** Esc duraklatır, çalışırken sözle düzeltebilirsin; lisans MIT.
- **Yazılım küçük tutulmuş:** Swift ile yazılmış, üçüncü taraf paket kullanmıyor. Ekranını gören bir uygulamada kodu denetlemek, onlarca bağımlılığı incelemekten kolay.
- **Model önce sınanıyor:** seçilen model bir deneme görselini doğru okumadan kullanılmıyor. Görüntü göremeyen bir modeli yanlışlıkla bağlama riski azalıyor.
- **Eksikler etiketli:** hangi sağlayıcının deneysel olduğu tabloda yazıyor; 24 GB'lık Mac'teki yerel modellerin yalnız en basit işleri yaptığı da saklanmıyor.
- **Tek seferde uzun okuma:** sayfayı kendisi kaydırıp not alıyor ve özeti ekranda gösteriyor. Uzun belgeyi parça parça yapıştırman gerekmiyor.

## Dezavantajlar
- **Göndermeden veya silmeden önce sormaz:** onay adımı projeden bilerek çıkarılmış; seçenek olarak geri gelmesi [#15](https://github.com/voice-cursor/open-voice-cursor/issues/15)'te tartışılıyor.
- **Cümle bitmeden başlar:** yanlış anlaşılan ilk kısım geri alınamaz bir işlem olabilir.
- **Çoğu model deneysel:** OpenAI ve Anthropic dışındakilere güvenilmemesi öneriliyor; yerel modeller yalnız basit işleri yapabilmiş.
- **Ekran görüntüsü sağlayıcıya gider;** ses için de seçtiğin hizmeti ayrıca kontrol et.
- **Yalnız Apple silicon ve macOS 14+.** Ses dilleri arasında Türkçe belirtilmiyor.
- **Karşılaştırma videosu yarış sayılmaz:** geliştirici, rakip uygulamanın yavaş bağlantı uyarısı verdiğini kendisi belirtiyor. Görüntüye bakıp hız farkı çıkarmak doğru olmaz.
- **Üç konuşma dili belirtilmiş:** İngilizce, Çince ve İspanyolca. Türkçe komut kullanan biri ses hizmetini kendi cümleleriyle önceden sınamalı.
- **Ajan zinciri hatayı büyütebilir:** yanlış duyulan bir cümle kod ajanına iş olarak gidebilir. Bu durumda yalnız tıklama değil, dosya değişikliği de oluşur.
- **Windows sürümü yok:** yalnız açık istek var (#16); ekip karışık bilgisayar kullanıyorsa ortak araç olmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **523** · Fork: **17** · Açık issue/PR: **8** · Son commit: [2026-12-29](https://github.com/voice-cursor/open-voice-cursor/commit/79c28af33db205e584459e06ebed0f4e22886169) · Son sürüm: [v0.3.0](https://github.com/voice-cursor/open-voice-cursor/releases/tag/v0.3.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/voice-cursor/open-voice-cursor)
- Değerlendirme (2026-12-30): **aktif** — 17 Aralık 2026'da açıldı, 0.3.0 yayımlandı. Belgeler ve kayıtlar incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Boş TextEdit belgesinde tek cümle yazdır ve Esc ile durdurmayı dene.
- **Senaryo:** E-posta → **Nasıl kullanılır:** Uygulamayı açık bırakma; ajan yazsın diye ayrı bir taslak belge kullan, göndermeyi kendin yap.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Tasks ekranındaki tahmini sağlayıcı panelindeki gerçek harcamayla karşılaştır.
- **Senaryo:** İzinleri tanımak → **Nasıl kullanılır:** Kurulumdan sonra Sistem Ayarları'nda hangi iki iznin verildiğini gör. Uygulamayı bırakınca ikisini de kaldır; yalnız simgeyi kapatmak yetkiyi geri almaz.
- **Senaryo:** Komut dili → **Nasıl kullanılır:** İşi parçalara böl: önce "belgeyi aç", ekran doğruysa "ilk paragrafı yaz". Uzun tek cümlede ajan baştaki sözcüklerden harekete geçer.
- **Senaryo:** Riskli pencereler → **Nasıl kullanılır:** Oturumdan önce posta, banka ve bulut depolama pencerelerini kapat. Onay adımı olmadığı için en iyi koruma, tehlikeli düğmenin ekranda bulunmamasıdır.
- **Senaryo:** Kod ajanı → **Nasıl kullanılır:** İlk hafta yalnız durum sor, iş verme. "Hangi oturum ne yapıyor?" yanıtlarını gerçek terminalle karşılaştır ve ancak doğruysa küçük görev başlat.
- **Senaryo:** Kayıt inceleme → **Nasıl kullanılır:** Her denemeden sonra Tasks bölümünde kullanılan resme ve dönen komuta bak. Yanlış tıklamada sorunun sesten mi, görüntüden mi, modelden mi geldiği orada görünür.
- **Senaryo:** Yerel model → **Nasıl kullanılır:** Ollama'yı yalnız "aşağı kaydır" gibi geri alınabilir işte sına. Beş denemede iki hata yapıyorsa günlük işe geçirme.

## Alternatifler
- **benson** — Riskli işlemden önce onay istiyorsan.
- **opensky** — Tam yerel seçenek ve her tıklamada onay arıyorsan.
- **macOS Sesle Denetim** — Yapay zekâsız, öngörülebilir komutlar yetiyorsa.
- **opendive** — Önce planı gösteren Dry run gibi ayrı denetim kipleri istiyorsan.
- **Talon** — Yapay zekâ yerine kendi yazdığın kurallarla bilgisayarı sesle kullanmak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Mac'te hızlı sesli ekran kontrolünü zararsız işlerde, başında durarak denemek istiyorsan.
- ❌ **Kullanma:** E-posta, ödeme veya silme gibi işlerde zorunlu onay bekliyorsan ya da ekran görüntüsü dışarı çıkamıyorsa.
