# Papero Engine — taranmış sayfaları tarayıcıda düzelten TypeScript kütüphanesi

**Repo:** https://github.com/joshpuckett/papero-engine · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Papero Engine bir sayfa fotoğrafını veya taramasını okuyup eğimi, kenar boşluklarını ve gölgeleri düzeltir. Sonucu yeni bir Canvas yüzeyine çizer ve özgün görüntüyü korur.

Ton dosyasında mürekkep profili ve son işlem, temizleme dosyasında fotoğraf ve tarama yolları görülüyor. Telefon fotoğrafıyla düz yataklı tarayıcı çıktısında aynı kusur dağılımını beklemeyin. Test grubunda iki kaynağı ayrı etiketleyin. İlgili dosyalar — [src/tone.ts](https://github.com/joshpuckett/papero-engine/blob/1092297f351e31c83bda948208a4d1546ea53ea7/src/tone.ts) ve [src/clean.ts](https://github.com/joshpuckett/papero-engine/blob/1092297f351e31c83bda948208a4d1546ea53ea7/src/clean.ts).

**Depo yapısı.** [İncelenen sürümde](https://github.com/joshpuckett/papero-engine/tree/1092297f351e31c83bda948208a4d1546ea53ea7) GitHub tarafından listelenen 23 dosyanın 5 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (14) ve `examples/` (4). `src/` altında en sık görülen uzantıların dağılımı 14 `.ts`.

Yerel denemede index.html dosyasını doğrudan açtığınızda gömülü iki örneğin sonucu önceden kaydedilmiş görüntülerden gelebilir. Tarayıcı komşu dosyalara erişimi sınırladığı için bu yol seçilmiş. Motorun sizin cihazınızda ne kadar sürede çalıştığını görmek istiyorsanız Open image ile kendi test sayfanızı seçin. Sayfayı çevrimdışı açarak da deneyebilirsiniz. Uygulama içine alırken restorePage işlevine okunabilir, opak bir iki boyutlu tuval verin. İşlev yeni bir tuval döndürdüğü için özgün görüntüyü karşılaştırma amacıyla saklayabilirsiniz. Ton ayarlarında kontrast ile sararmayı azaltma ayrı denetleniyor. Elle açı girildiğinde birim derece, yatay kaydırmada ise sayfa genişliğinin yüzdesi kullanılıyor. Pozitif açı saat yönüne, pozitif kaydırma sağa karşılık geliyor. Bir kitapta önce analyzePage ile her sayfanın ölçüsünü alın. Ardından register ile benzer sayfaları gruplandırın. Başlık sayfasını yoğun metinle aynı kenar boşluğuna zorlamak yerine bu yerleşim bilgisini son düzeltme adımına taşıyabilirsiniz.

Eğimi elle düzelttiğiniz iki sayfadan sonra otomatik ayara geri dönün. Kullanıcının düzeltmesini bütün sayfalara taşımak, kitabın karşı tarafındaki sayfada eğriliği artırabilir.

## Kullanım alanları
- Eğik kitap taramalarını düzeltmek.
- Bir bölüm boyunca kenar boşluklarını eşitlemek.
- Eski sayfalardaki sararmayı azaltmak.
- Tarayıcıda önce ve sonra görünümü sunmak.

## Avantajlar
- Ağ çağrısı yapmadan çalışır.
- Çalışma zamanı bağımlılığı veya model indirmesi yoktur.
- Varsayılan ayarlar kâğıdın rengini korur.
- Açı ve yatay konum elle düzeltilebilir.

## Dezavantajlar
- Girdi okunabilir, opak bir 2B Canvas olmalıdır.
- PDF sayfalarını önce görüntüye dönüştürmek gerekir.
- PDF dışa aktarımı ve işlerin arka planda dağıtımı kapsam dışıdır.
- Diskten açılan demodaki hazır örnekler kayıtlı sonuçları gösterir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **162** · Fork: **13** · Açık issue/PR: **2** · Son commit: [2026-12-21](https://github.com/joshpuckett/papero-engine/commit/1092297f351e31c83bda948208a4d1546ea53ea7) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/joshpuckett/papero-engine)
- Değerlendirme (2026-12-27): aktif. Sürüm yayımlanmamış, kaynak ve tarayıcı betiği mevcut.

**Geliştirme geçmişi.** [İncelenen dal](https://github.com/joshpuckett/papero-engine/commit/1092297f351e31c83bda948208a4d1546ea53ea7) yalnızca 2026-12-21 tarihli ilk yayını gösteriyor. Kaynak ağacı incelenebilir ancak aynı örneğin iki sürüm arasında nasıl değiştiğine dair bir geçmiş yok. Bir düzeltmeye bağımlı olacaksanız bunu üstlenebilecek birini belirleyin.

## Best practices

**Dosya alışverişinde kayıp kontrolü**

Papero için basılı sayfa numarası ve ince dipnot taşıyan, kenarı hafif gölgeli bir kitap taraması kullanın. Deneme dosyasını oluşturduktan sonra bir kopyasına hiç dokunmayın. İkinci kopyada yalnızca tek bir öğeyi değiştirin ve yeni adla kaydedin. Önizlemeyi kapatın, çıktıyı yeniden açın ve değişiklik yapılmayan bölümlerin de korunduğunu doğrulayın. Aynı araçla açıldığında doğru görünen bir dosya başka bir okuyucuda eksik görünebilir. Teslimi alacak kişinin kullanacağı yazılımı ikinci kontrol olarak seçmek bu farkı erken gösterir.

Çok sayfalı bir defterde tek ve çift sayfaları ayrı gruplar olarak inceleyin. Cilt gölgesi bir yüzün sağındayken öbür yüzün soluna geçer. Kenarı fazla kesmek satır başındaki sayfa numarasını veya kenar notlarını kaybettirebilir. Her gruptan en dar ve en geniş yazı alanına sahip örnekleri seçerek başlayın. Varsayılan ayar bu uç örneklerin ikisinde de okunabilirliği koruyorsa kalan sayfaların küçük önizlemelerine geçin.

- **Senaryo:** Yerel test → **Nasıl kullanılır:** `index.html` dosyasını açıp Open image ile kendi taramanızı seçin.
- **Senaryo:** Kitap → **Nasıl kullanılır:** `analyzePage` ile sayfaları ölçüp `register` ile benzer düzenleri gruplandırın.
- **Senaryo:** Renk → **Nasıl kullanılır:** `restorePage` sonucunu varsayılan ayarlarda inceleyip sararma için `deyellow` değerini kademeli artırın.

**Uygulama örneği.** Soluk kurşun kalem notu, ince tablo çizgisi ve koyu cilt gölgesi taşıyan bir sayfa seçin. Temizlenmiş sayfanın daha beyaz görünmesi notun da silindiği anlamına gelebilir. Önce üç bölgenin küçük kırpımlarını saklayın. Aynı ayarı arka yüzü görünen ikinci sayfada deneyin. Bir sayfada paraziti gideren eşik diğerinde ince karakterleri yok ediyorsa tüm kitabı tek geçişte işlemeyin.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/joshpuckett/papero-engine/blob/1092297f351e31c83bda948208a4d1546ea53ea7/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
OCRmyPDF ile aranabilir metin katmanı oluşturmak temizleme sonrasında yapılabilecek ayrı bir iştir. ScanTailor Advanced ile etkileşimli kırpma daha uygun olabilir. Papero tercihinin güçlü yanı sayfa işlemini mevcut tarayıcı uygulamanıza dahil edebilmenizdir. Müşteri dosyalarını kullanmadan önce temsili taramalarla belleği ve gecikmeyi ölçün.

- **ScanTailor Advanced** — masaüstünde etkileşimli toplu düzenleme için.
- **OCRmyPDF** — aranabilir metin katmanı olan PDF üretmek için.

## Karar özeti
- ✅ **Kullan:** Web uygulamana yerel sayfa düzeltme eklemek istiyorsan.
- ❌ **Kullanma:** Tek başına PDF okuyan, metin tanıyan ve PDF yazan bir çözüm gerekiyorsa.
