# direct-screen-sharing — İki Mac arasında Thunderbolt üzerinden ekran paylaşımı

**Repo:** https://github.com/jaytel0/direct-screen-sharing · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Direct Screen Sharing, iki Mac'i Thunderbolt kablosuyla bağlayıp ikinci Mac'in masaüstünü birincide 5K alan olarak açar. Ekran, klavye ve fare yalnız ana Mac'e bağlı kalır. Mission Control'de kaydırarak veya Dock simgesine basarak iki bilgisayar arasında geçersin.

İki Mac farklı görev alır. Main Mac, asıl ekran, klavye ve fareyi taşır. Secondary Mac ise masaüstünü gönderir. Bu ayrımı yanlış yaparsan bağlantı kurulsa bile hangi bilgisayarın ekranı yöneteceği karışır. Thunderbolt kablosu doğrudan iki Mac arasındadır; monitörün arkasındaki yalnız şarj veya USB portu aynı işi görmez.

Bağlantıda iki pano kasıtlı olarak ayrı tutulur. Odak Secondary Mac'teyken Command-C orada kopyalamalı, Main Mac'tekini karıştırmamalıdır. Açık kayıtta bu davranışın bazı durumda bozulduğu bildiriliyor. Kısa yazıyla deneyip hangi ekranın odakta olduğunu görmek, önemli metni kaybetmekten daha iyidir.

View only seçeneğiyle ikinci ekranı yalnız izleyebilirsin. Uzun işin ilerlemesine bakarken yanlış tıklamayı azaltır. Bağlantıyı geçici durdurmak için Pause, eşleşmeyi bitirmek için Forget Mac vardır. İkisi aynı şey değildir: ilki ertesi gün devam etmeni kolaylaştırır, ikincisi yeniden kurulum gerektirir. İşi bitmiş veya başkasına verilecek Mac'te eşleşmeyi kaldırmak daha doğrudur.

## Kullanım alanları
- Mac mini'yi MacBook ekranından kullanmak.
- Uzun derlemeyi ikinci Mac'te yürütmek.
- Uygulamayı iki Mac'te sınamak.
- Tek klavye ve ekranla iki Mac yönetmek.
- Çok yüksek sesli derleme bilgisayarını dolapta tutup masadan kullanmak.
- Bir Mac'te tasarım, diğerinde uzun video işini aynı monitörde izlemek.
- Ekransız çalışacak Mac'i ilk kurulumdan sonra Dock üzerinden açmak.

## Avantajlar
- **Ağa bağlı değil:** görüntü doğrudan kabloyla taşınıyor.
- **Mac'in içine yerleşiyor:** ikinci masaüstü Mission Control'de duruyor.
- **Yeniden bağlanıyor:** iki Mac oturum açınca eşleşmenin sürmesi hedeflenmiş.
- **Kurulum kısa:** ana ve ikinci Mac seçilip bir kez onay veriliyor.
- **Bağlantı kısa kopmada yer tutuyor:** uzaktaki masaüstünün alanı iki dakikaya kadar korunuyor; kısa kablo hareketinde bütün çalışma düzenin hemen dağılmıyor.
- **Ara verme yolu bulunuyor:** pencereyi gizlemek, paylaşımı duraklatmak ve uygulamayı bütünüyle kapatmak farklı işler. Çalışan ikinci bilgisayarı durdurmadan ekranı bırakabiliyorsun.
- **Dock geçişi anlaşılır:** diğer Mac'in simgesine dokunup eski uygulamaya geri dönebiliyorsun; yalnız Mission Control hareketini öğrenmek zorunda değilsin.
- **Sistem imzası ve yayın yolu ayrı:** depodaki yayın betiği uygulama imzası ile güncelleme kaydını denetleyen dosyalar içeriyor.

## Dezavantajlar
- **Kopyala ve yapıştır hatası açık:** ikinci Mac'in kendi uygulamaları arasında ana Mac'in panosu yapıştırılabiliyor ([#6](https://github.com/jaytel0/direct-screen-sharing/issues/6)).
- **Panodaki özel veri karışabilir:** ikinci Mac'te yapıştırmadan önce içeriği kontrol et.
- **Kablo doğrudan takılmalı:** monitör, hub veya dock üzerinden kurulum önerilmiyor.
- **Yalnız Apple silicon:** Intel Mac ve macOS 14 öncesi dışarıda.
- **Geniş izin ister:** ekran kaydı ve giriş denetimi verilen uygulama hassas içeriği görebilir.
- **İki Mac'te aynı eski sürüm şarttır:** Dock'tan geri dönüş gibi yeni davranış, her iki tarafta 0.7.0 veya yeni sürüm bekliyor.
- **Tek kablo tek bağlantı noktasıdır:** masada kablo gevşerse ikinci bilgisayar çalışır, fakat ekranı görünmez olabilir.
- **Kayıt izni küçümsenmemeli:** ekran kaydı ve erişilebilirlik verilen uygulama, uzak masaüstündeki parola ve konuşmayı görecek konumdadır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **143** · Fork: **8** · Açık issue/PR: **1** · Son commit: [2026-12-29](https://github.com/jaytel0/direct-screen-sharing/commit/2944722baf8a5d168a7445d7630ffa150cb4a223) · Son sürüm: [v0.7.0](https://github.com/jaytel0/direct-screen-sharing/releases/tag/v0.7.0) (2026-12-14) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/jaytel0/direct-screen-sharing)
- Değerlendirme (2026-12-30): **etkin** — v0.7.0 yayımlanmış, son değişiklik 29 Aralık 2026'da. Belgeler ve kayıt incelendi, iki Mac arasında kurulmadı.

## Best practices
- **Senaryo:** Bağlantı → **Nasıl kullanılır:** Thunderbolt kablosunu iki Mac'e doğrudan tak, sonra ana cihazı seç.
- **Senaryo:** Pano testi → **Nasıl kullanılır:** Her Mac'te farklı bir sözcük kopyala ve iki yönde yapıştırmayı dene.
- **Senaryo:** Günlük kullanım → **Nasıl kullanılır:** Uzaktan erişim için macOS Ekran Paylaşımı'nı yedek yol olarak açık tut.
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** İki Mac'e aynı paketi koy ve kabloyu ekrana değil doğrudan aralarına tak. Yanlış seçtiğin Main/Secondary rolünü değiştirmeden çok sayıda izin verme.
- **Senaryo:** Başsız Mac → **Nasıl kullanılır:** İlk eşleşmede geçici ekran veya Apple Ekran Paylaşımı kullan. Her iki tarafta giriş ve paylaşma onayı görüldükten sonra monitörü ayır.
- **Senaryo:** Pano denetimi → **Nasıl kullanılır:** Main'de "bir", Secondary'de "iki" kopyala. Aynı Mac içindeki yapıştırma yanlış sonuç verirse metin sürükleme veya ayrı çalışma düzeni kullan.
- **Senaryo:** Kablo testi → **Nasıl kullanılır:** Yük taşıma sırasında kabloyu çıkarma. Önce boş ekranda çıkar, iki dakika içinde yeniden tak ve alanın geri döndüğünü gör.
- **Senaryo:** Uyku → **Nasıl kullanılır:** Secondary Mac'in otomatik uyumasını iş süresinde kapat. Geri dönüşte eski uygulamanın açık olup olmadığını, ekranın gerçekten canlı veri gösterdiğini kontrol et.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** İki bilgisayarı da güvenilir kullanıcıya bırak. Paylaşım bittiğinde Pause ile durdur, artık kullanmayacaksan ekran izni ve eşleşmeyi kaldır.
- **Senaryo:** Kablo seçimi → **Nasıl kullanılır:** Kutudan çıkan USB-C şarj kablosunu yeterli sanma. Thunderbolt desteğini kablonun üstündeki işaretten ve satıcının bilgisinden kontrol et.
- **Senaryo:** Sunum → **Nasıl kullanılır:** Müşteriye gösterim yapacaksan View only aç, bildirimleri kapat ve önce ikinci Mac'in masaüstünde kişisel dosya kalmadığını gör.

## Alternatifler
- **macOS Ekran Paylaşımı** — Aynı ağdan ek uygulama kurmadan bağlanacaksan.
- **Universal Control** — İki Mac'in de kendi ekranı varsa ve klavye paylaşmak yeterliyse.
- **Jump Desktop** — İnternet üzerinden veya farklı sistemlerden bağlanacaksan.
- **BetterDisplay** — İkinci Mac değil, bağlı monitörün ölçü ve düzenini ayarlamak istiyorsan.
- **Parsec** — Uzaktan oyun veya ağ üzerinden bilgisayara erişmek istiyorsan.

## Karar özeti
- ✅ **Kullan:** Yan yana duran iki Apple silicon Mac'i tek ekran ve doğrudan kabloyla kullanacaksan.
- ❌ **Kullanma:** Uzak erişim, Intel desteği veya sorunsuz pano senin için şartsa.
