# OpenUltron — Windows ve Android için sesli asistan ve ekran kontrolü

**Repo:** https://github.com/codeWithNitish01/OpenUltron · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
OpenUltron, Windows bilgisayarını veya Android telefonunu sesle kullanmanı sağlayan ücretsiz bir asistandır. Hava durumu, hatırlatıcı ve takvim gibi soruları yanıtlar. Pilot kipi açıldığında fareyi veya dokunmatik ekranı kendisi kullanır. Telefon ile bilgisayar QR kodla bağlanıp aynı sohbeti paylaşabilir. Windows'ta Ollama, Android'de Gemma ile internetsiz konuşma seçeneği de var.

## Kullanım alanları
- Eller doluyken hatırlatıcı, alarm ve müzik yönetmek.
- Telefonda bildirimi sesli okutup onayla yanıtlamak.
- Kamerayı menüye tutup çeviri istemek.
- Hesap makinesi gibi basit uygulamalarda ekran kontrolünü denemek.
- Evdeki bilgisayarın takvimine telefondan sormak.

## Avantajlar
- **Riskli adımda sorar:** paylaşma, gönderme, satın alma ve silmeden önce onay bekler.
- **Telefonda sıkı sınırlar:** banka, ödeme ve parola uygulamalarını reddeder, parola alanına yazmaz.
- **Anlık komutlar yapay zekâ istemez:** saat, ses, medya ve uygulama açma yaklaşık 0,1 saniyede yapılır.
- **Ses tanıma bilgisayarda:** uyanma sözcüğü ve ses kimliği cihazda kalır.
- **Apache 2.0 lisanslı** ve üyeliksiz.

## Dezavantajlar
- **Windows kurulumu teknik:** uv, Node.js 22.22+, depo klonlama ve ücretsiz model yönlendiricisi gerekiyor.
- **Android sürümü deneme aşamasında:** Play Store'da yok, APK elle kurulur; iPhone sürümü bulunmuyor.
- **Türkçe listede yok:** İngilizce, Hintçe, Brezilya Portekizcesi; telefonda ayrıca İspanyolca ve İtalyanca.
- **Pilot varsayılan olarak bulut modeli kullanır:** ekrandaki düğme adları, bazen de görüntü sağlayıcıya gider.
- **Ücretsiz anahtarın bedeli olabilir:** Google ücretsiz katmanda gönderilenleri ürün geliştirmede kullanabilir.
- **Bulut bağlantısı yanlış "kapalı" görünebilir:** OmniRoute çalışırken yerel kipe düştüğü bildirilmiş ([#541](https://github.com/codeWithNitish01/OpenUltron/issues/541)).

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **6.249** · Fork: **1.032** · Açık issue/PR: **154** · Son commit: [2026-12-30](https://github.com/codeWithNitish01/OpenUltron/commit/881ddba9c5fd29bb017a0e80c9a455c2aa47b849) · Son sürüm: [ultron-v1.1.0](https://github.com/codeWithNitish01/OpenUltron/releases/tag/ultron-v1.1.0) (2026-12-13) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/codeWithNitish01/OpenUltron)
- Değerlendirme (2026-12-30): **çok aktif** — 28 Kasım 2026'da açıldı; çok sayıda özellik PR olarak bekliyor. İndirme sayıları projenin kendi beyanı. Belgeler incelendi, cihazda denenmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Hesap makinesinde 12 ile 30'u toplat; Esc'e iki kez basarak durdurmayı öğren.
- **Senaryo:** Gizli çalışma → **Nasıl kullanılır:** Yerel modeli kur, interneti kapat ve aynı soruyu yinele. Pilot'un tıklama planı için ayrıca model istediğini unutma.
- **Senaryo:** Android kurulumu → **Nasıl kullanılır:** APK'yı yalnız resmî sürüm sayfasından al ve erişilebilirlik iznini kullanmadığında kapat.
- **Senaryo:** Mesajlaşma → **Nasıl kullanılır:** Önce kendine mesaj göndert, alıcı ve metin onayının göründüğünü doğrula.

## Alternatifler
- **opensky** — Windows veya Mac'te hazır, imzalı kurulum istiyorsan.
- **Windows Voice Access** — Yapay zekâ olmadan masaüstü komutları yetiyorsa.
- **Android Voice Access** — Telefonda öngörülebilir sesli gezinme gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Windows ve Android'de aynı ücretsiz sesli asistanı denemek, ekran kontrolünü de gözetim altında kullanmak istiyorsan.
- ❌ **Kullanma:** Türkçe komut, Mac/iPhone desteği veya teknik bilgi istemeyen kurulum arıyorsan.
