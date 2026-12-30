# Dub Studio — Videoları yerelde çeviren, seslendiren ve ekrandaki yazıları uyarlayan dublaj editörü

**Repo:** https://github.com/timoncool/dub-studio · **Dil:** Rust · **Lisans:** MIT (uygulama kodu, modellerin koşulları ayrı)

## Ne işe yarar?
Dub Studio, bir videodaki konuşmaları yazıya döker, kimin ne zaman konuştuğunu belirler ve çevrilmiş metni seçtiğiniz seslerle yeniden okur. İlk taslak çıktıktan sonra yanlış tanınan kelimeleri, konuşmacıları, altyazıları ve görüntüye gömülü başlıkları aynı editörde düzeltebilirsiniz. Örneğin İngilizce bir ürün eğitimini Türkçeye aktarırken anlatıcının sesini değiştirebilir, arka plan sesini koruyabilir ve videonun başındaki İngilizce başlığın üzerine Türkçesini yerleştirebilirsiniz.

Beş çalışma biçimi var. Dub konuşmayı yeni sesle değiştirir. Voice-over özgün konuşmayı kısıp çeviriyi üzerine okur. Subtitles özgün sesi koruyarak kaynak dilde altyazı ekler. Transcript konuşmacılara ayrılmış metni takip etmeye ve SRT veya TXT olarak almaya yarar. Funny remix ise seçtiğiniz temaya göre metni yeniden yazar. Bir röportajı aslına sadık çevirmek istiyorsanız son seçeneği kullanmayın. Ses ve altyazı ayarlarını ayrı seçerek özgün sesin yanına çevrilmiş altyazı da koyabilirsiniz.

İşlem birkaç model arasında bölünür. Mel-Band Roformer konuşmayı arka plandan ayırır. Nemotron 3 konuşmacı geçişlerini, Parakeet veya CrisperWhisper söylenenleri belirler. Gemma 4 metni çevirir. Seslendirme motoru replikleri okur, FFmpeg çıktıyı birleştirir. Yanlış çevrilmiş bir cümleyi düzeltirken önce kaynak metne bakın. İlk aşamada kaybolan bir olumsuzluğu farklı bir ses seçerek geri getiremezsiniz.

## Kullanım alanları
- Kendi eğitim videolarınızı Türkçe ses ve İngilizce altyazıyla ikinci bir izleyici kitlesine hazırlamak.
- İki kişilik bir söyleşide her konuşmacıya ayrı ses atamak ve üst üste konuşulan yerleri elle düzeltmek.
- Ekran kaydındaki başlıkları ve açıklama kutularını başka bir dile uyarlamak.
- Bir seminerden zaman kodlu altyazı ve konuşmacılara göre ayrılmış bir okuma metni çıkarmak.
- Onaylanmış altyazısı bulunan bir videoyu baştan yazıya dökmeden yeniden seslendirmek.

## Avantajlar
- **Türkçe seslendirme için somut bir seçenek var.** [İçerik dilleri](https://github.com/timoncool/dub-studio/blob/v4.6.1/frontend/src/lib/i18n.ts) arasında Türkçe bulunuyor. [Supertonic 3 kodunda](https://github.com/timoncool/dub-studio/blob/v4.6.1/crates/dub-server/src/supertonic.rs) da Türkçe açıkça listelenmiş. Bu motor on hazır ses sunuyor. Kendi sesinizi kaydetmeden ilk Türkçe taslağı deneyebilirsiniz.
- **Zaman kodlarını koruyabilirsiniz.** SRT veya ASS dosyasını kaynak olarak verdiğinizde metinle zamanlama dosyadan alınır. Konuşmacı ataması otomatik yapılmaya devam eder.
- **Düzeltme maliyetini düşürebilir.** Editör değişen parçaları yeniden üretip diğer kayıtları önbellekten kullanacak şekilde tasarlanmış. Uzun bir anlatımda yanlış okunan tek bir ürün adını düzeltmek için kullanışlı.
- **Görüntü içindeki yazıları da ele alıyor.** PP-OCR görüntüdeki yazıyı buluyor. Uygulama eski yazıyı bulanıklaştırıp yerine yeni başlık yerleştiriyor. Kutunun konumunu ve görünümünü önizlemede değiştirebilirsiniz.
- **Aynı düzeni birden çok dilde kullanabilirsiniz.** Çoklu dışa aktarım, altyazı yerleşimini ve bulanıklaştırma alanlarını koruyor. Tekrar eden eğitim serilerinde her dil için aynı alanları yeniden çizmekten kurtarabilir.

## Dezavantajlar
- **İlk kurulum büyük.** Windows kurulum dosyası yaklaşık 43 MB olsa da varsayılan modeller, motorlar ve yardımcı bileşenler yaklaşık 15 GB indiriyor. Projeler ve alternatif modeller için ayrıca alan gerekiyor.
- **Donanım desteği aşamaya göre değişiyor.** Windows 10/11 x64 için geliştirici en az 8 GB ekran kartı belleğine sahip NVIDIA öneriyor. Bazı işlemler CPU’da çalışabiliyor. Windows rehberinde altyazıyı görüntüye gömme işlemi NVENC gerektiriyor.
- **Mac sürümünde farklar var.** v4.6.1 içinde Apple silicon için DMG yayımlanmış. [Kurulum kodu](https://github.com/timoncool/dub-studio/blob/v4.6.1/crates/dub-server/src/setup.rs) Intel Mac derlemesini engelliyor ve CUDA gerektiren Drama 3 motorunu Mac’e sunmuyor. Linux paketleri deneysel.
- **Yerel işleme sırasında da ağ trafiği olabilir.** [README’ye göre](https://github.com/timoncool/dub-studio/blob/v4.6.1/README.md#anonymous-statistics-and-news) anonim kullanım istatistikleri başlangıçta açık. Kurulum kimliği, donanım sınıfı, model kullanımı ve hata özetleri gönderilebiliyor. İstatistikleri kapatsanız bile uygulama haberleri ayrıca sorguluyor. Bulut sağlayıcısı seçerseniz ilgili aşamanın girdileri de cihazdan çıkabilir.
- **Lisansı bileşen bazında incelemek gerekiyor.** [MIT lisansı](https://github.com/timoncool/dub-studio/blob/master/LICENSE) uygulama kodunu kapsıyor. Projenin [lisans tablosu](https://github.com/timoncool/dub-studio/blob/v4.6.1/README.md#license) CrisperWhisper 2.0 turbo ve Fish Audio Drama 3 için ticari olmayan araştırma kısıtı bildiriyor. Müşteri işinde seçtiğiniz tüm modellerin güncel koşullarını kontrol edin.
- **Türkçe arayüz yok.** Altı arayüz dili arasında Türkçe bulunmuyor. Kaynak konuşmayı tanıma ve Türkçe ses üretme farklı motorların işi. Türkçeyi hedef olarak seçebilmek her motorun Türkçe kaydı çözebildiğini göstermiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **378** · Fork: **65** · Açık issue/PR: **24** · Son commit: [2026-12-30](https://github.com/timoncool/dub-studio/commit/172ed99c2656cf702a3281190aa5615097c0e234) · Son sürüm: [v4.6.1](https://github.com/timoncool/dub-studio/releases/tag/v4.6.1) (2026-11-19) · Son push: 2026-12-30 · Arşiv: hayır
- Değerlendirme (2026-12-30): **Aktif.** Son commit yıldız grafiğini güncelliyor. Son kararlı sürüm, ilk kurulumdaki ONNX Runtime indirme sorununu farklı bir indirme adresiyle çözen bakım sürümü.
- [#81](https://github.com/timoncool/dub-studio/issues/81) düzeltilmiş SRT içe aktarıldığında yeniden seslendirmenin durabildiğini, [#86](https://github.com/timoncool/dub-studio/issues/86) tek replik değiştirildiğinde başka repliklerin de farklı duyulabildiğini bildiriyor. Bunlar kullanıcı bildirimleri. İnceleme kaynak kodu, belgeler ve açık kayıtlar üzerinden yapıldı. Uygulamayı çalıştırıp Türkçe ses kalitesini ölçmedim.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** İşletim sisteminize uygun paketi sürüm sayfasından alın. Windows’ta taşınabilir ZIP’i yeterli boş alanı olan bir klasöre çıkarın. İlk açılışta istatistik tercihinizi belirleyip Download all ile gerekli bileşenleri indirin.
- **Senaryo:** Türkçe eğitim → **Nasıl kullanılır:** Önce 30 saniyelik bir bölüm seçin. İçinde tarih, ürün adı ve kısaltma olsun. Supertonic ile hazır bir ses deneyin. Telaffuzu ve altyazıdaki Türkçe karakterleri ayrı kontrol edin.
- **Senaryo:** Yarım kalan analiz → **Nasıl kullanılır:** Yeniden açtığınız projede hedef dili doğrulayın. [#89](https://github.com/timoncool/dub-studio/pull/89) tamamlanmayan analizde başlangıç değeri olan Rusçanın kalabildiğini açıklıyor. Önerilen düzeltme henüz birleştirilmemiş.
- **Senaryo:** Uzun röportaj → **Nasıl kullanılır:** Düzeltilmiş altyazıyı önce proje kopyasına alın. Tek repliği değiştirdikten sonra komşu replikleri ve daha önce onayladığınız uzak bir bölümü de dinleyin. Konuşmacının izni olmadan sesini klonlamayın.
- **Senaryo:** Hassas kayıt → **Nasıl kullanılır:** Bulut seçeneklerini kapatın. İstatistikler için `STUDIO_TELEMETRY=0` kullanın. Model indirmeleri bittikten sonra örnek bir videoyu ağ bağlantısı kesikken baştan sona dışa aktarın.

## Alternatifler
- **Subtitle Edit** — Önceliğiniz altyazı zamanlamasını, satır sonlarını ve okuma hızını elle düzeltmekse.
- **WhisperX** — Konuşmacı ayrımı ve kelime zamanlarını kendi Python uygulamanızda işleyecekseniz.
- **DaVinci Resolve** — Sesleri ayrı kanallarda karıştırmak ve görüntüyü kare kare düzenlemek istiyorsanız.

## Karar özeti
- ✅ **Kullan:** Kendi videolarını yerelde Türkçeye uyarlamak, sesleri ve altyazıları aynı yerde düzeltmek istiyorsan ve donanımın uygunsa.
- ❌ **Kullanma:** Türkçe arayüz, Intel Mac desteği veya tüm modeller için tek bir ticari lisans gerekiyorsa.
