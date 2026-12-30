# tensorfold-iphone — iPhone’da çevrimdışı sesli ve yazılı sohbet

**Repo:** https://github.com/ThinkOffApp/tensorfold-iphone · **Dil:** Swift · **Lisans:** AGPL-3.0 (uygulama); TensorFold motoru Apache-2.0

## Ne işe yarar?
LocalFrontier, yapay zekâ modelini iPhone'un içinde çalıştıran bir sohbet uygulamasıdır. Yazıyla veya sesle kullanılır; beş model arasından seçim yaparsın. Küçük modeller kısa sorular için, 47 GB'lık Qwen4 ise kod, fotoğraf ve araçlar içindir. Model indikten sonra temel sohbet internetsiz çalışır. Takvim, Gmail, Slack ve web araması gibi bağlantılar isteğe bağlıdır.

## Kullanım alanları
- Uçakta kısa metin veya e-posta taslağı yazmak.
- Fotoğraf hakkında cihazdan çıkmadan soru sormak.
- Telefonda küçük bir web sayfası taslağı hazırlamak.
- Yerel modellerin hız ve kalite farkını görmek.

## Avantajlar
- **Sohbet cihazda:** temel kullanımda sunucu gerekmez.
- **Model seçimi açık:** boyut ve uygun işler kartlarda yazıyor, indirme doğrulanıyor.
- **İşlemde onay:** takvim ve not araçları her değişiklikte senden onay istiyor.
- **Sürümler kayıtlı:** uygulamanın kullandığı motor commit'i depoda sabit.

## Dezavantajlar
- **Çok yer ister:** en küçük model 3,5 GB, en güçlü model yaklaşık 47 GB.
- **Açılış çökmesi bildirilmiş:** iPhone 16 Pro Max ve iOS 27.2.1 kaydı açık ([#26](https://github.com/ThinkOffApp/tensorfold-iphone/issues/26)).
- **Uzun kod yarım kalabilir:** üretimin durduğu bildirilmiş ([#28](https://github.com/ThinkOffApp/tensorfold-iphone/issues/28)).
- **Az cihazda denenmiş;** başka iPhone'larda hız ve kararlılık farklı olabilir.
- **Bağlantı açılınca tam çevrimdışı değildir:** web araması ve Google/Slack verisi dış hizmete gider. Küçük modeller daha çok yanlış yapar.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **470** · Fork: **62** · Açık issue/PR: **9** · Son commit: [2026-12-29](https://github.com/ThinkOffApp/tensorfold-iphone/commit/c6b9cc83bde199a8c08575fa511019703e2ceaea) · Son sürüm: [v0.8](https://github.com/ThinkOffApp/tensorfold-iphone/releases/tag/v0.8) (2026-12-28) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/ThinkOffApp/tensorfold-iphone)
- Değerlendirme (2026-12-30): **aktif beta** — 8 Aralık 2026'da açıldı, 0.8 sürümünde. TestFlight yeni sürümden geride kalabilir. Belgeler ve kayıtlar incelendi, telefona kurulmadı.

## Best practices
- **Senaryo:** Uygun model → **Nasıl kullanılır:** Önce LFM3'ü kur; pil, ısı ve cevap kalitesine baktıktan sonra büyük modeli indir.
- **Senaryo:** Yolculuk → **Nasıl kullanılır:** Modeli Wi-Fi'da indir, uçak modunda aç ve sesli yanıtı evden çıkmadan sına.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Hassas sohbetten önce web araması ile Google ve Slack bağlantılarını kapat.

## Alternatifler
- **PocketPal AI** — Çok sayıda GGUF modeliyle daha sade deneme istiyorsan.
- **MLX Swift** — Yerel modeli kendi uygulamana ekleyeceksen.
- **Bulut sohbet uygulaması** — Depolama azsa ve en iyi yanıt daha önemliyse.

## Karar özeti
- ✅ **Kullan:** Güncel iPhone'unda bol yer varsa ve internetsiz modelleri denemek istiyorsan.
- ❌ **Kullanma:** Eski veya dolu telefon kullanıyorsan, hatasız uzun kod ya da oturmuş App Store uygulaması bekliyorsan.
