# Notype — Mac’te konuşmayı düzenleyip etkin metin alanına yazan dikte uygulaması

**Repo:** https://github.com/nishant-Tiwari24/notype · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Mac’te Fn tuşunu basılı tutup konuşun. Notype kaydı seçtiğiniz sağlayıcıya iletir, dolgu sözcüklerini temizleyip noktalama ekler ve tuşu bıraktığınızda metni uygulamaya aktarır.

Windows ses kodunda bağlı aygıtların bulunması ve tercih edilen giriş ayrı işlevlerde. Akış dosyasında görsel katmanın boyutlandırılması ve yazılması yer alıyor. Mikrofon değiştirildiğinde ekranda hareket görmek doğru aygıtın seçildiğini tek başına göstermez. İlgili dosyalar — [Windows/flow.py](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/Windows/flow.py) ve [Windows/audio.py](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/Windows/audio.py).

**Depo yapısı.** [İncelenen sürümde](https://github.com/nishant-Tiwari24/notype/tree/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88) GitHub tarafından listelenen 313 dosyanın 10 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `Windows/` (95), `Sources/` (74) ve `linux/` (46). `Windows/` altında en sık görülen uzantıların dağılımı 86 `.py`, 4 `.md` ve 2 `.ps1`. Test adlandırmasına uyan 87 kaynak dosyası arasında [Tests/TestMain.swift](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/Tests/TestMain.swift) ve [Windows/test_flow.py](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/Windows/test_flow.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 5 iş akışı tanımı var. [.github/workflows/check.yml](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/.github/workflows/check.yml) ve [.github/workflows/labeler.yml](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/.github/workflows/labeler.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Fn tuşuna basıldığı anla ilk hecenin kayda geçtiği anı denetleyin. İlk sözcüğün sürekli eksilmesi sözlük hatası sanılabilir. Aynı adı cümle ortasında tekrarlayarak bu olasılığı ayırabilirsiniz.

Ses tanımanın yazdığı sayıyla düzeltme sonrasındaki biçimi karşılaştırın. Bir sürüm numarasındaki noktaların ondalık ayırıcı gibi yorumlanması, doğru anlaşılan kodu kullanılamaz hâle getirebilir.

## Kullanım alanları
- Editörden ayrılmadan kod inceleme yorumu yazmak.
- Toplantı sonrasında akılda kalanları not etmek.
- Uzun bir e-posta yanıtını taslak olarak hazırlamak.

## Avantajlar
- Kendi API anahtarınızı kullanır ve Mac’te Anahtar Zinciri’nde saklar.
- Groq dışında OpenAI uyumlu sunucuları da seçebilirsiniz.
- İsteğe bağlı ayar, metni dikteye başladığınız alana geri gönderir.

## Dezavantajlar
- Varsayılan Groq yapılandırmasında ses cihazdan çıkar.
- Sağlayıcı ücretleri ve kotaları geçerli olabilir.
- Wayland’da bazı alanlara elle yapıştırmanız gerekir.
- Otomatik düzeltme özel adları ve kod terimlerini değiştirebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **401** · Fork: **47** · Açık issue/PR: **3** · Son commit: [2026-12-24](https://github.com/nishant-Tiwari24/notype/commit/5ac90ef458c105434fc095495639dadf677d42d1) · Son sürüm: yok · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/nishant-Tiwari24/notype)
- Değerlendirme (2026-12-27): aktif. Windows paketi ön sürüm aşamasında.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/nishant-Tiwari24/notype/commits/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/) 2026-12-23 ile 2026-12-29 arasındaki 4 ayrı güne dağılıyor. Bunların 19 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-29 · 927ba92](https://github.com/nishant-Tiwari24/notype/commit/927ba92e5eaeeb14d90fcb627e80621f1fdf3c2b) — 1 dosyada 2 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `Windows/test_transport_integration.py`.

- [2026-12-29 · 07820d1](https://github.com/nishant-Tiwari24/notype/commit/07820d1e3d37fe5cf2c235b27a9898cf80da4c12) — 2 dosyada 21 satır eklenmiş, 3 satır silinmiş. Değişen dosyalar — `Windows/test_theme.py` ve `Windows/theme.py`.

- [2026-12-25 · 64ce15c](https://github.com/nishant-Tiwari24/notype/commit/64ce15c39fcd9d5267f41b869ed14f3818c43945) — 5 dosyada 78 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `Tests/PostProcessingServiceTests.swift` ve `Sources/LLMAPITransport.swift`.

## Best practices

**Konuşma ile sonuç arasındaki fark**

Notype ile yazılım sürümünü ve bir ekip arkadaşınızın ismini aynı kısa dikte içinde karşılaştırabilirsiniz. Deneme metnini üç parçaya bölün. İlk parçada gündelik bir cümle, ikincisinde proje adıyla bir numara, üçüncüsünde anlamı değiştiren bir olumsuzluk olsun. Her parçayı normal hızınızda söyleyin. Daha sonra aynı cümleleri araya kısa duraklamalar koyarak yineleyin. Uzun duraklamanın cümle sonu sayılması, devamındaki düzeltmenin önceki ifadeye bağlanmasını engelleyebilir. Bu yüzden yalnız kelime sayısını tutturmaya bakmak eksik bir ölçü verir.

Bir e-posta yanıtıyla terminale yapıştırılacak metni aynı otomatik düzeltme kurallarıyla hazırlamak risklidir. Doğal dilde yararlı olan büyük harfle başlatma veya nokta ekleme davranışı dosya yolunu bozabilir. Klasör adı, tire, eğik çizgi ve uzantı içeren kısa bir örneği önce düz metin düzenleyicisinde deneyin. Sonuna satır sonu eklenip eklenmediğini özellikle kontrol edin. Terminalde çalıştırılabilecek içeriği sesle doğrudan göndermek yerine düzenleme alanında okuyup elle onaylayın.

- **Senaryo:** Alan değiştirme → **Nasıl kullanılır:** Insert into the original field ayarını açıp iki boş taslakla deneyin.
- **Senaryo:** Gizli notlar → **Nasıl kullanılır:** Ses tanıma ve metin düzenleme için yerel hizmetleri doğrulayıp ağ kapalıyken örnek deneyin.
- **Senaryo:** Teknik yorum → **Nasıl kullanılır:** Göndermeden önce değişken adlarını kaynak kodla karşılaştırın.

**Uygulama örneği.** Bir hata raporunda dosya adını, sürüm numarasını ve olumsuzluk içeren tek bir cümleyi seslendirin. Örneğin güncellemenin sorunu çözmediğini söyleyin. Akıcı bir düzenleme sırasında olumsuzluk kaybolursa rapor ters anlam kazanır. Fn tuşunu bırakmadan önce başka pencereye geçip metnin nereye gittiğini de gözleyin. Windows klasöründeki kodu incelerken Mac kısayolunun orada da geçerli olduğunu varsaymayın.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/CHANGELOG.md) ve [CONTRIBUTING.md](https://github.com/nishant-Tiwari24/notype/blob/234cc5c4ae2fe78ba1b13cc97df4c16553cc6a88/CONTRIBUTING.md).

## Alternatifler

- **[betterwispr](https://star-signal.winternai.workers.dev/repos/betterwispr/)** — macOS için yerel dikte ve toplantı notları, 0.2 sürümü ücretli.
- **[openhoot](https://star-signal.winternai.workers.dev/repos/openhoot/)** — Mac’te İngilizce ve Çince çevrimdışı dikte.
- **[Psyflow](https://star-signal.winternai.workers.dev/repos/Psyflow/)** — Mac'te cihaz üstünde (~130 ms) çalışan, sesiniz Mac'inizden ayrılmayan bulut kalitesinde sıfır güven (zero trust) dikte uygulaması.

## Karar özeti
- ✅ **Kullan:** Mac’te farklı uygulamalara dikte etmek ve sağlayıcıyı seçmek istiyorsan.
- ❌ **Kullanma:** Kurulumdan itibaren çevrimdışı çalışma veya kelimesi kelimesine kayıt gerekiyorsa.
