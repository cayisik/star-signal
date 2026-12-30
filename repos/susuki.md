# susuki — Piksel çizimlerini katmanlardan oluşturan Rust oyun motoru

**Repo:** https://github.com/Baylel-Games/susuki · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Susuki, piksel sanatını üst üste katmanlarla yarı 3B gösteren Rust oyun motorudur. Kamera dönünce aynı nesnenin başka yüzlerini görürsün. Masaüstünde ve WebGPU destekli tarayıcıda çalışır. Sahne, oyun ve çizimler metin ya da kod olduğu için ajan oyunu çalıştırıp ekran görüntüsüyle sınayabilir. Proje kendisini ön örnek olarak tanımlıyor.

Bir ağaç tek resim değil, alttan üste dizilmiş ince dilimlerden oluşur. Kamera dönünce dilimler de döner ve göz bunu üç boyutlu nesne gibi algılar. Bütün görüntü önce küçük piksel ekranına çizilip tam sayı katıyla büyütülür. Bu yüzden ışık, yağmur ve menüler de aynı piksel ölçüsünde kalır.

Asıl çalışma biçimi komut satırıdır. Bölüm JSON, oyun kuralı Rust, çizimler ise kodla hazırlanır. Ajan belirli tuşları sırayla bastırıp oyunun kazanma ekranına ulaştığını doğrulayabilir. Temel testler işlemcide yürür; ekran görüntüsü için uyumlu ekran kartı gerekir.

## Kullanım alanları
- Dönen kameralı piksel oyun hazırlamak.
- Orman, araç veya kasaba sahnesi denemek.
- Ajanla kazanma ve kaybetme ekranlarını test etmek.
- Oyun içi kısa film ve ses hazırlamak.
- Yağmur, rüzgâr ve gece ışığını aynı küçük haritada denemek.
- Oyunun içinden oynatılan kısa hikâye sahnesi hazırlamak.
- Kod değişikliğinden sonra bölümün hâlâ bitirilebildiğini kontrol etmek.

## Avantajlar
- **Piksel düzeni korunur:** görüntü tam sayı ölçekte büyütülüyor.
- **Otomatik kontrol:** penceresiz ekran görüntüsü, video ve oyun testi var.
- **Hazır parçalar:** hava, ışık, çarpışma, ses ve oyun kumandası destekleniyor.
- **MIT lisanslı** ve dört başlangıç oyunu bulunuyor.
- **Çok sayıda parça hızlı çizilebiliyor:** geliştirici kendi masaüstünde 118 bin dilimi 2 milisaniyede çizdiğini, tekrarlanan bitkilerin katmanlarını paylaştığını bildiriyor.
- **Kendi oyununa alan bırakıyor:** kamera, ışık gölgelendiricisi, çizim adımı ve ekran üstü bilgi değiştirilebiliyor; hazır oyunun kurallarına kilitlenmiyorsun.
- **Ses aracı içeride:** Susuki Foley ile sentez, WAV ve isteğe bağlı yerel ses üretimi karıştırılabiliyor.
- **İnsan da nesneyi işaretleyebiliyor:** yerel yontma sayfasında bir bölgeyi seçip ajana ne değişeceğini söylüyor, seçenekleri görerek karar veriyorsun.

## Dezavantajlar
- **Görsel düzenleyici yok:** sürükle-bırak yerine kod ve JSON kullanacaksın.
- **Tarayıcı demosu her cihazda açılmıyor:** WebGPU bağdaştırıcısı bulunamayan kullanıcı hatası açık ([#6](https://github.com/Baylel-Games/susuki/issues/6)).
- **Az cihazda denenmiş:** tek masaüstü ekran kartı, Windows'ta Chrome ve Edge belirtiliyor.
- **Katmanlı nesne çizmek zaman alır;** dört yönden temiz görünmeli.
- **Arayüz ve biçimler değişebilir:** oturmuş oyun motoru beklememelisin.
- **Rust derlemesini beklemek gerekir:** küçük bir kural bile değişince derleme yapılır. Tasarımcı için görsel düzenleyici kadar hızlı bir döngü olmayabilir.
- **Dilimli nesne her biçime uymaz:** ince ip, büyük boşluklu köprü ve yatay kanat, düşük kamera açısında katman aralarını gösterebilir.
- **Başlangıç kopyası eksik olabilir:** bütün site için ralli varlıkları gerekiyor; yalnız bazı klasörleri indirdiysen web derlemesi durur.
- **Oyun mağazasına hazır paket anlatımı sınırlı:** kayıt, güncelleme, başarım ve farklı kumanda uyumu için kendi işini planlamalısın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **336** · Fork: **30** · Açık issue/PR: **1** · Son commit: [2026-12-29](https://github.com/Baylel-Games/susuki/commit/ef47973df8b06c5e332ddf5a6586df8151fd4334) · Son sürüm: [v0.3.1](https://github.com/Baylel-Games/susuki/releases/tag/v0.3.1) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/Baylel-Games/susuki)
- Değerlendirme (2026-12-30): **aktif ön örnek** — 13 Aralık 2026'da açıldı, 0.3.1 yayımlandı. Belgeler ve açık kayıt incelendi, oyun derlenmedi.

## Best practices
- **Senaryo:** İlk oyun → **Nasıl kullanılır:** Lamplighter örneğinden yalnız süre kuralını değiştir, kazanma ve kaybetmeyi ayrı test et.
- **Senaryo:** Nesne → **Nasıl kullanılır:** Araç veya karakteri dört açıdan ekran görüntüsü alıp siluetini düzelt.
- **Senaryo:** Web → **Nasıl kullanılır:** Asıl hedef telefonda demoyu dene; açılmıyorsa üretime başlamadan başka motor seç.
- **Senaryo:** Kapsam → **Nasıl kullanılır:** İlk oyunda tek alan, tek görev ve iki son kullan. Kamera dönerken oyuncunun yönünü kaybedip kaybetmediğini üç kişiyle dene.
- **Senaryo:** Tekrarlanan oyun testi → **Nasıl kullanılır:** Kazanma, kaybetme, duraklatma ve yeniden başlatma için ayrı komut dosyası yaz. Tek başarı ekranı bütün oyunun doğru olduğunu göstermez.
- **Senaryo:** Çizim → **Nasıl kullanılır:** Nesneyi sekiz açıdan yan yana al. En ince dilimin kaybolduğu veya basamaklandığı açıyı oyundaki kamera sınırıyla karşılaştır.
- **Senaryo:** Web testi → **Nasıl kullanılır:** Chrome'da çalışan örneği hedef oyuncunun eski dizüstünde aç. WebGPU yoksa kullanıcıya boş ekran yerine açıklama ve masaüstü sürümü göster.
- **Senaryo:** Hız → **Nasıl kullanılır:** Boş alan, kalabalık orman ve yağmuru ayrı ölç. 2 milisaniyelik geliştirici sonucunu işlemci, ses ve kendi oyun kuralların dahil kare süresi sanma.
- **Senaryo:** Ajan görevi → **Nasıl kullanılır:** Yalnız bir kural değiştirt ve ekran görüntüsünü oyun ortasında al. Sonraki işi aynı JSON bölümünün eski kopyasıyla kıyasla.

## Alternatifler
- **Godot** — Görsel düzenleyici ve geniş platform desteği istiyorsan.
- **Bevy** — Rust ile daha genel oyun geliştirme yapacaksan.
- **pixelfx** — Yalnız piksel efekti gerekiyorsa.
- **LÖVE** — Lua ile küçük 2B oyun yapmak ve Rust öğrenmemek istiyorsan.
- **GameMaker** — Görsel düzenleyiciyle piksel oyununu daha hızlı kurmak önemliyse.

## Karar özeti
- ✅ **Kullan:** Kodla çalışan ekipte özgün, dönen piksel dünyası ve otomatik oyun testi istiyorsan.
- ❌ **Kullanma:** Mobilde kesin destek, sürükle-bırak düzenleyici veya olgun üretim motoru gerekiyorsa.
