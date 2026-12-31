# OpenUltron — Windows ve Android için sesli asistan ve ekran kontrolü

**Repo:** https://github.com/codeWithNitish01/OpenUltron · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
OpenUltron, Windows bilgisayarını veya Android telefonunu sesle kullanmanı sağlayan ücretsiz bir asistandır. Hava durumu, hatırlatıcı ve takvim gibi soruları yanıtlar. Pilot kipi açıldığında fareyi veya dokunmatik ekranı kendisi kullanır. Telefon ile bilgisayar QR kodla bağlanıp aynı sohbeti paylaşabilir. Windows'ta Ollama, Android'de Gemma ile internetsiz konuşma seçeneği de var.

İki sürümün gücü farklıdır. Bilgisayar tarafı uyanma sözcüğünü çevrimdışı dinler, yalnız senin sesine cevap verebilir ve Gmail'de taslak hazırlar ama göndermez. Telefon tarafı alarm, fener ve ses düzeyi gibi işleri yapay zekâ olmadan yapar; kamera ile menü çevirir ve "film zamanı" gibi tek cümleye birkaç işi bağlar. Telefonda düşünme işini bilgisayara, ücretsiz bir bulut anahtarına veya 2,5 GB'lık Gemma modeline bırakabilirsin.

## Kullanım alanları
- Eller doluyken hatırlatıcı, alarm ve müzik yönetmek.
- Telefonda bildirimi sesli okutup onayla yanıtlamak.
- Kamerayı menüye tutup çeviri istemek.
- Hesap makinesi gibi basit uygulamalarda ekran kontrolünü denemek.
- Evdeki bilgisayarın takvimine telefondan sormak.
- Bilgisayardaki ekranı yerel modele açıklatmak.
- Sabah hava, haber ve takvim özetini tek komutla dinlemek.
- Telegram'dan sesli not gönderip evdeki bilgisayardan cevap almak.

## Avantajlar
- **Riskli adımda sorar:** paylaşma, gönderme, satın alma ve silmeden önce onay bekler.
- **Telefonda sıkı sınırlar:** banka, ödeme ve parola uygulamalarını reddeder, parola alanına yazmaz.
- **Anlık komutlar yapay zekâ istemez:** saat, ses, medya ve uygulama açma yaklaşık 0,1 saniyede yapılır.
- **Ses tanıma bilgisayarda:** uyanma sözcüğü ve ses kimliği cihazda kalır.
- **Apache 2.0 lisanslı** ve üyeliksiz.
- **Durdurmak kolay:** bilgisayarda Esc'e iki kez basmak veya fareyi oynatmak, telefonda ise üstte kalan STOP düğmesi yetiyor.
- **Sürpriz faturaya karşı önlem var:** ücretli Claude ve OpenAI anahtarı maliyet uyarısı kabul edilmeden kullanılmıyor.
- **Anahtar korunuyor:** telefonda Android Keystore ile şifreleniyor ve yedeğe konmuyor.
- **Yalnız telefonla kullanılabilir:** hava, hatırlatıcı, kamera ve bellek özellikleri için bilgisayar bağlantısı zorunlu değil.
- **Ekran açıklaması yerel olabilir:** bilgisayardaki görüntüyü açıklama işinde ekran resmi cihazda kalıyor.

## Dezavantajlar
- **Windows kurulumu teknik:** uv, Node.js 22.22+, depo klonlama ve ücretsiz model yönlendiricisi gerekiyor.
- **Android sürümü deneme aşamasında:** Play Store'da yok, APK elle kurulur; iPhone sürümü bulunmuyor.
- **Türkçe listede yok:** İngilizce, Hintçe, Brezilya Portekizcesi; telefonda ayrıca İspanyolca ve İtalyanca.
- **Pilot varsayılan olarak bulut modeli kullanır:** ekrandaki düğme adları, bazen de görüntü sağlayıcıya gider.
- **Ücretsiz anahtarın bedeli olabilir:** Google ücretsiz katmanda gönderilenleri ürün geliştirmede kullanabilir.
- **Bulut bağlantısı yanlış "kapalı" görünebilir:** OmniRoute çalışırken yerel kipe düştüğü bildirilmiş ([#541](https://github.com/codeWithNitish01/OpenUltron/issues/541)).
- **Pilot başarısı garanti değil:** README sonucu uygulamaya ve seçilen modele bağlıyor; vitrindeki kayıtların biri örnek sayfada çekilmiş.
- **Android 11 gerekir:** Pilot daha eski telefonda çalışmıyor, dağıtılan APK da ARM64 için.
- **Uyanma sözcüğü sınırlı:** telefonda yalnız uygulama açıkken dinliyor.
- **Geniş kişisel erişim ister:** bildirim, kamera, mikrofon ve erişilebilirlik izinlerini birlikte açmak riskli olabilir.
- **Yaygınlık sayısı kullanım demek değil:** 68 bin bilgisayar bilgisi GitHub'ın kopyalama sayacına dayanıyor; bunların kaçının uygulamayı gerçekten çalıştırdığı bilinmiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **6.249** · Fork: **1.032** · Açık issue/PR: **154** · Son commit: [2026-12-30](https://github.com/codeWithNitish01/OpenUltron/commit/881ddba9c5fd29bb017a0e80c9a455c2aa47b849) · Son sürüm: [ultron-v1.1.0](https://github.com/codeWithNitish01/OpenUltron/releases/tag/ultron-v1.1.0) (2026-12-13) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/codeWithNitish01/OpenUltron)
- Değerlendirme (2026-12-30): **çok aktif** — 28 Kasım 2026'da açıldı; çok sayıda özellik PR olarak bekliyor. İndirme sayıları projenin kendi beyanı. Belgeler incelendi, cihazda denenmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Hesap makinesinde 12 ile 30'u toplat; Esc'e iki kez basarak durdurmayı öğren.
- **Senaryo:** Gizli çalışma → **Nasıl kullanılır:** Yerel modeli kur, interneti kapat ve aynı soruyu yinele. Pilot'un tıklama planı için ayrıca model istediğini unutma.
- **Senaryo:** Android kurulumu → **Nasıl kullanılır:** APK'yı yalnız resmî sürüm sayfasından al ve erişilebilirlik iznini kullanmadığında kapat.
- **Senaryo:** Mesajlaşma → **Nasıl kullanılır:** Önce kendine mesaj göndert, alıcı ve metin onayının göründüğünü doğrula.
- **Senaryo:** Ses kimliği → **Nasıl kullanılır:** Kaydı sessiz ortamda yap, sonra televizyon açıkken ve başka biri konuşurken yanlış uyanma sayısını say.
- **Senaryo:** Rutin → **Nasıl kullanılır:** "Film zamanı" gibi bir cümleye önce ses ve ışık gibi geri alınabilir işler bağla.
- **Senaryo:** Kamera → **Nasıl kullanılır:** Kalori veya sağlık tahminini yaklaşık kabul et; ilaç ve teşhis kararında kullanma.
- **Senaryo:** Bilgisayar bağlantısı → **Nasıl kullanılır:** QR eşleşmesini güvendiğin evde yap, telefonu değiştirince eski bağlantıyı kaldır ve takvim erişimini yeniden kontrol et.
- **Senaryo:** Uzun iş → **Nasıl kullanılır:** Pilot'a bütün işi vermek yerine önce doğru uygulamayı açmasını, sonra tek bir işlemi yapmasını iste.
- **Senaryo:** Ücretsiz sağlayıcı → **Nasıl kullanılır:** Bağlamadan önce saklama ve eğitim koşullarını oku, takvimindeki gerçek kişiler yerine uydurma kayıtlarla dene.

## Alternatifler

- **[echo](https://star-signal.winternai.workers.dev/repos/echo/)** — Windows uygulamalarını sesli veya yazılı komutlarla yöneten masaüstü ajanı.
- **[TerpPilot](https://star-signal.winternai.workers.dev/repos/TerpPilot/)** — Windows uygulamalarını sesle yöneten masaüstü asistanı.
- **[wingmode](https://star-signal.winternai.workers.dev/repos/wingmode/)** — Windows masaüstünde sesli komutları ekran görüntüsüyle birlikte yorumlayan ve kalıcı işlemlerde kullanıcı onayı bekleyen bir asistan arıyorsanız.

## Karar özeti
- ✅ **Kullan:** Windows ve Android'de aynı ücretsiz sesli asistanı denemek, ekran kontrolünü de gözetim altında kullanmak istiyorsan.
- ❌ **Kullanma:** Türkçe komut, Mac/iPhone desteği veya teknik bilgi istemeyen kurulum arıyorsan.
