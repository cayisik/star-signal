# tensorfold-iphone — iPhone’da çevrimdışı sesli ve yazılı sohbet

**Repo:** https://github.com/ThinkOffApp/tensorfold-iphone · **Dil:** Swift · **Lisans:** AGPL-3.0 (uygulama); TensorFold motoru Apache-2.0

## Ne işe yarar?
LocalFrontier, yapay zekâ modelini iPhone'un içinde çalıştıran bir sohbet uygulamasıdır. Yazıyla veya sesle kullanılır; beş model arasından seçim yaparsın. Küçük modeller kısa sorular için, 47 GB'lık Qwen4 ise kod, fotoğraf ve araçlar içindir. Model indikten sonra temel sohbet internetsiz çalışır. Takvim, Gmail, Slack ve web araması gibi bağlantılar isteğe bağlıdır.

Sohbetin üstündeki model adına dokununca beş seçenek görünür. Her kart indirme boyutunu ve hangi işe uygun olduğunu söyler. LFM3 kısa soru, MiniCPM5 günlük yazı, Qwen4 ise kod ve fotoğraf içindir. Fotoğraf, küçük web sayfası hazırlayan Canvas ve takvim gibi araçlar yalnız Qwen4 ile çalışır; küçük model seçtiğinde aynı düğmelerden aynı işi beklememelisin.

0.8 sürümü sesle telefon kullanma özelliği de ekliyor, ancak bunun için "pendant" adlı küçük Bluetooth kartı gerekir. Köprü adı verilen Google ve Slack bağlantıları da isteğe bağlıdır. Temel sohbet cihazda kalsa bile bu bağlantıları açınca verinin yolu değişir.

## Kullanım alanları
- Uçakta kısa metin veya e-posta taslağı yazmak.
- Fotoğraf hakkında cihazdan çıkmadan soru sormak.
- Telefonda küçük bir web sayfası taslağı hazırlamak.
- Yerel modellerin hız ve kalite farkını görmek.
- Bağlantısız yerde yabancı dilde kısa cümle hazırlamak.
- Yerel modelin takvime olay eklemeden önce nasıl onay istediğini görmek.
- Aynı ağdaki uygulamaya telefondaki modeli API gibi kullandırmak.

## Avantajlar
- **Sohbet cihazda:** temel kullanımda sunucu gerekmez.
- **Model seçimi açık:** boyut ve uygun işler kartlarda yazıyor, indirme doğrulanıyor.
- **İşlemde onay:** takvim ve not araçları her değişiklikte senden onay istiyor.
- **Sürümler kayıtlı:** uygulamanın kullandığı motor commit'i depoda sabit.
- **Deneme cihazları yazılı:** hangi iPhone'larda sınandığı ve yeni motorun telefonda henüz ölçülmediği açıkça belirtiliyor. Mac'teki yüzde 4-12 kazanç telefona aitmiş gibi sunulmuyor.
- **Uzun sohbet seçeneği var:** 12 GB bellekli telefonda Extended context açılınca Qwen4 yaklaşık dört kat fazla konuşma hatırlayabiliyor.
- **Mesaj göndermede sınır var:** Slack iletisi yalnız sen Send düğmesine dokununca gidiyor; modelin taslağı hazırlaması göndermesi anlamına gelmiyor.
- **Ses de yerelde seçilebilir:** Apple sesleri yanında 1,4 GB'lık Caramel 2 var. İngilizce yanıtı daha doğal dinlemek için ayrıca indirebilirsin.

## Dezavantajlar
- **Çok yer ister:** en küçük model 3,5 GB, en güçlü model yaklaşık 47 GB.
- **Açılış çökmesi bildirilmiş:** iPhone 16 Pro Max ve iOS 27.2.1 kaydı açık ([#26](https://github.com/ThinkOffApp/tensorfold-iphone/issues/26)).
- **Uzun kod yarım kalabilir:** üretimin durduğu bildirilmiş ([#28](https://github.com/ThinkOffApp/tensorfold-iphone/issues/28)).
- **Az cihazda denenmiş;** başka iPhone'larda hız ve kararlılık farklı olabilir.
- **Bağlantı açılınca tam çevrimdışı değildir:** web araması ve Google/Slack verisi dış hizmete gider. Küçük modeller daha çok yanlış yapar.
- **47 GB yalnız indirme sayısı değildir:** güncelleme ve geçici alan için de boş yer gerekir. 128 GB telefonda fotoğraf arşivinle birlikte sıkışabilir.
- **Isı ve pil sonucu değişir:** telefon uzun yanıtta ısınıp yavaşlayabilir. Kısa demonun hızı yarım saatlik sohbetin hızı değildir.
- **Lisans uygulama yapanı etkiler:** ekran ve ses bölümü AGPL-3.0, motor Apache-2.0. Kodu kendi kapalı uygulamana almadan önce iki parçayı ayırmalısın.
- **Kaynak derlemesinde köprü ayrı iş:** Google ve Slack için kendi uygulama kimliğini oluşturman gerekir; yalnız depoyu derlemek bağlantıları hazır getirmez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **470** · Fork: **62** · Açık issue/PR: **9** · Son commit: [2026-12-29](https://github.com/ThinkOffApp/tensorfold-iphone/commit/c6b9cc83bde199a8c08575fa511019703e2ceaea) · Son sürüm: [v0.8](https://github.com/ThinkOffApp/tensorfold-iphone/releases/tag/v0.8) (2026-12-28) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/ThinkOffApp/tensorfold-iphone)
- Değerlendirme (2026-12-30): **aktif beta** — 8 Aralık 2026'da açıldı, 0.8 sürümünde. TestFlight yeni sürümden geride kalabilir. Belgeler ve kayıtlar incelendi, telefona kurulmadı.

## Best practices
- **Senaryo:** Uygun model → **Nasıl kullanılır:** Önce LFM3'ü kur; pil, ısı ve cevap kalitesine baktıktan sonra büyük modeli indir.
- **Senaryo:** Yolculuk → **Nasıl kullanılır:** Modeli Wi-Fi'da indir, uçak modunda aç ve sesli yanıtı evden çıkmadan sına.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Hassas sohbetten önce web araması ile Google ve Slack bağlantılarını kapat.
- **Senaryo:** Boş alan → **Nasıl kullanılır:** Büyük modelden önce en az indirme boyutu kadar ek yer bırak. İndirme tamamlanmadan uygulamayı silmek veya güncellemek yerine doğrulamanın bitmesini bekle.
- **Senaryo:** Türkçe deneme → **Nasıl kullanılır:** Aynı on kısa Türkçe soruyu üç modelle sor. Dil akıcı olsa da tarih, sayı ve kişi adını ayrı bir kaynaktan kontrol et.
- **Senaryo:** Uçuş hazırlığı → **Nasıl kullanılır:** Uçak modunda uygulamayı tamamen kapatıp yeniden aç. Yalnız açık kalmış sohbetin devam etmesi, modelin internetsiz yüklenebildiğini kanıtlamaz.
- **Senaryo:** Kod isteği → **Nasıl kullanılır:** Açık kayıtta yaklaşık 40 satırdan sonra durma bildirilmiş. Uzun sayfayı küçük bölümler hâlinde iste ve her parçayı Canvas'ta çalıştır.
- **Senaryo:** Köprüler → **Nasıl kullanılır:** Önce boş bir test takvimi bağla. Eklenen olayı ve onay penceresini gördükten sonra gerçek hesabı düşün; kullanmadığında erişimi Google tarafından da kaldır.
- **Senaryo:** Çökme → **Nasıl kullanılır:** Sorun yaşarsan model adı, telefon, iOS sürümü ve boş alanı yaz. Özel sohbet ekranını hata kaydına koyma; aynı davranışı uydurma soruyla yeniden üret.

## Alternatifler
- **PocketPal AI** — Çok sayıda GGUF modeliyle daha sade deneme istiyorsan.
- **MLX Swift** — Yerel modeli kendi uygulamana ekleyeceksen.
- **Bulut sohbet uygulaması** — Depolama azsa ve en iyi yanıt daha önemliyse.
- **Locally AI** — Hazır App Store uygulamasıyla küçük modelleri denemek yeterliyse.
- **LLM Farm** — Birçok GGUF ayarını elle değiştirmek ve karşılaştırmak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Güncel iPhone'unda bol yer varsa ve internetsiz modelleri denemek istiyorsan.
- ❌ **Kullanma:** Eski veya dolu telefon kullanıyorsan, hatasız uzun kod ya da oturmuş App Store uygulaması bekliyorsan.
