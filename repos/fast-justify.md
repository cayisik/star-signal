# fast-justify — Web metnini paragrafın tamamını hesaba katarak iki yana yaslayan TypeScript kitaplığı

**Repo:** https://github.com/aidenybai/fast-justify · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
fast-justify, metnin satırlarını gazete veya kitap gibi iki yana yaslarken satır sonlarını hesaplayan TypeScript kitaplığıdır. Her satırı ayrı doldurmak yerine bütün paragrafa bakar. Metni ekrana çizmez; harf genişliklerini sen verirsin, kitaplık nereden bölüneceğini söyler.

Tarayıcı satırları tek tek doldurduğunda ilk satır sıkışık, ikincisi geniş kalabilir. Bu kitaplık bütün kırılma seçeneklerini birlikte değerlendirir. Önce her sözcüğün genişliğini senin verdiğin işlevle ölçer; sonra belirli bir paragraf genişliği için satır, sözcük arası ve harf arasını döndürür. Aynı metin farklı kutu boyunda yeniden hesaplanabilir.

Sonucu HTML veya Canvas'a çizmek sana düşer. README'deki örnek, her satırı ayrı `span` yapıp CSS boşluğu veriyor. Kopyalama, seçim ve ekran okuyucu davranışı da bu parçalama biçimine bağlıdır; görsel güzelliğin yanında onları da kontrol etmelisin.

Son satır bilerek bütün genişliğe yayılmaz. Bir veya iki sözcük kalan satırı zorla açmak, kitaplarda gördüğümüz düzgün paragraf görünümünü bozar. İngilizce için heceleme ayrı bir modülle gelir; başka dilde bölme noktalarını senin vermen gerekir. Satır başındaki tırnağı hafifçe dışarı taşıma seçeneği de bulunur ve kenarın göze daha düz görünmesine yardım eder.

## Kullanım alanları
- Canvas üzerinde düzgün paragraf çizmek.
- PDF veya dergi aracı yapmak.
- Uzun metindeki büyük boşlukları azaltmak.
- Satır bölme yöntemlerini karşılaştırmak.
- Büyük ilk harfin yanında kısalan satırları düzenlemek.
- Mobil ve masaüstü genişliğinde kötü tireleri karşılaştırmak.
- E-kitap sayfasının paragraf rengini, yani boşluk dağılımını incelemek.

## Avantajlar
- **Paragrafın tamamına bakar:** Knuth–Plass yöntemi satır aralarını daha dengeli dağıtmayı amaçlar.
- **Çizim aracından bağımsız:** Canvas, SVG veya başka sistemle kullanılabilir.
- **Heceleme eklenebilir:** İngilizce için hazır modül var.
- **MIT lisanslı** ve küçük bir işi hedefliyor.
- **Hazırlık yeniden kullanılıyor:** sözcük ölçümleri bir kez alınıp farklı genişliklerde satır hesaplanabiliyor. Pencere boyu değişince bütün metni yeniden ölçmek gerekmeyebilir.
- **Ters boşluk sınırı da var:** satır fazla uzunsa harf ve sözcük arası küçük eksi değerle sıkıştırılabiliyor; yalnız geniş boşluk eklemiyor.
- **Büyük ilk harf örneği ayrıntılı:** satır başına farklı genişlik vererek harfin yanına dolanan metin hazırlanabiliyor.
- **Kod küçük bir göreve bağlı:** çizim, sayfa düzeni ve PDF'yi aynı pakette toplamadığı için kendi düzenleyicine eklemek daha kolay.

## Dezavantajlar
- **Türkçe heceleme hazır değil:** kendi heceleme işlevini vermezsen satırlar kaba bölünebilir.
- **Ölçme ve çizme senin işin:** tek satırlık CSS çözümü değildir.
- **Yazı yönü sınırlı:** yalnız soldan sağa metin var; Arapça, İbranice ve CJK için uygun değil.
- **Bitişik harfler kapatılmalı:** `fi` gibi ligatürler ölçü ile çizimi uyuşmaz yapabilir.
- **Çok erken sürüm:** 0.0.7'de arayüz değişebilir; 11 Aralık'tan beri güncelleme yok.
- **Türkçe satır sonu özel ilgi ister:** `İ`, `ı`, kesme işareti ve uzun eklerin hangi hecede bölüneceğini kitaplık bilmez.
- **Seçilen yazı değişince ölçüm eskir:** web fontu sonradan yüklenirse bütün satırları yeniden hazırlamazsan kelime taşabilir.
- **Her satıra boşluk vermek kopyalamayı bozabilir:** kullanıcı metni seçip yapıştırdığında satır sonu veya eksik karakter oluşup oluşmadığını denemelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **170** · Fork: **1** · Açık issue/PR: **0** · Son commit: [2026-12-11](https://github.com/aidenybai/fast-justify/commit/ef16eda0ed3bd560efb8972b6b5d351a301267a9) · Son sürüm: [fast-justify@0.0.7](https://github.com/aidenybai/fast-justify/releases/tag/fast-justify%400.0.7) (2026-12-11) · Son push: 2026-12-11 · Arşiv: hayır · [GitHub](https://github.com/aidenybai/fast-justify)
- Değerlendirme (2026-12-30): **durgun** — son değişiklik 11 Aralık 2026'da. Belgeler incelendi, paragraf veya hız testi yapılmadı.

## Best practices
- **Senaryo:** İlk test → **Nasıl kullanılır:** Aynı yazı tipi ve genişlikte CSS `justify` ile kitaplığın sonucunu yan yana koy.
- **Senaryo:** Türkçe → **Nasıl kullanılır:** Kendi heceleme işlevini ekleyip uzun ve bileşik sözcükleri dene.
- **Senaryo:** Canvas → **Nasıl kullanılır:** Ölçerken ve çizerken aynı yazı tipi, ağırlık ve ligatür ayarını kullan.
- **Senaryo:** Font hazırlığı → **Nasıl kullanılır:** `document.fonts.ready` sonrasında ölç. Yüklenmeyen fontta yedek yazıyla yeni hazırlık yap, aynı ölçüyü zorla kullanma.
- **Senaryo:** Heceleme listesi → **Nasıl kullanılır:** Türkçe hukuk, bilim ve özel adlardan 50 uzun sözcük seç. Tirenin sözcük başında veya tek harfle kalmadığını elle kontrol et.
- **Senaryo:** Erişilebilir metin → **Nasıl kullanılır:** Paragrafın özgün cümlesini ekran okuyucuya tek parça ver. Satır `span`larının sözcükleri ayrı düğme veya cümle gibi okumadığını dene.
- **Senaryo:** Duyarlı sayfa → **Nasıl kullanılır:** 320, 480 ve 768 piksel kutuda karşılaştır. Çok dar sütunda iki yana yaslamak yerine sola hizalama daha okunabilir olabilir.
- **Senaryo:** Hız → **Nasıl kullanılır:** 20 paragrafı bir kez hazırlayıp genişliği yüz kez değiştir. Yalnız ilk demo süresini uzun makalenin performansı sayma.
- **Senaryo:** Yedek görünüm → **Nasıl kullanılır:** JavaScript başarısız olursa normal CSS metni kalsın. Boş sayfa yerine daha az düzgün paragraf okumak her zaman daha iyidir.
- **Senaryo:** Harf birleşmesi → **Nasıl kullanılır:** Örnekteki `font-variant-ligatures: none` ayarını ölçüm yaptığın yazıyla aynı tut. "fi" ölçümde ayrı, ekranda birleşik çizilirse satır genişliği farklı çıkabilir.
- **Senaryo:** İlk karşılaştırma → **Nasıl kullanılır:** Aynı paragrafı normal `text-align: justify` ile yan yana koy. En geniş sözcük boşluğunu ve tire sayısını yaz; yalnız daha şık göründüğünü söylemek yerine farkı ölç.
- **Senaryo:** Düzenlenebilir metin → **Nasıl kullanılır:** Kullanıcı yazarken her tuşta bütün sayfayı hesaplama. Düzenleme bitince veya kısa bir duraklamadan sonra yalnız değişen paragrafı yenile.

## Alternatifler
- **CSS `text-wrap: pretty`** — Normal web sayfasında daha iyi satır sonu yeterliyse.
- **Pretext** — Metin ölçme ve satır düzeni için daha geniş bir yol istiyorsan.
- **Typst** — Amacın doğrudan düzgün PDF belgesi hazırlamaksa.
- **tex-linebreak** — JavaScript'te aynı satır kırma fikrinin başka uygulamasını sınamak istiyorsan.
- **Hyphenopoly** — Asıl ihtiyacın yalnız birçok dilde heceleme eklemekse.

## Karar özeti
- ✅ **Kullan:** Kendi metin çizim sistemini yazıyor ve soldan sağa paragrafı dengeli yaslamak istiyorsan.
- ❌ **Kullanma:** Hazır web sayfası stili, sağdan sola yazı veya kutudan Türkçe heceleme bekliyorsan.
