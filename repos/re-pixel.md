# re-pixel — Yerel çalışan fotoğraf büyütme ve onarım uygulaması

**Repo:** https://github.com/juansebsol/re-pixel · **Dil:** Rust · **Lisans:** MIT / Apache-2.0

## Ne işe yarar?
RePixel, fotoğrafları kendi bilgisayarında büyüten ve onaran ücretsiz bir uygulamadır. Bulanık fotoğraf, web görseli, çizim ve metin için ayrı modeller sunar; yüz onarma, toz-çizik temizleme ve siyah-beyaz renklendirme de var. Çok sayıda görseli sıraya koyup PNG veya JPEG olarak kaydedebilirsin. Asıl dosyanın üzerine yazmaz.

On bir modelin tek işi görüntüyü büyütmek değildir. Sekizi fotoğraf, web görseli, çizim veya metin için ayrıntı seçer; üçü yüz, sıkıştırma ve eski fotoğraf hasarını ele alır. General modeli yalnız 10 MB, Photo 140 MB, tam Fine detail ise 8,1 GB indirir. Küçük modeli deneyip sonuç yetersizse sonraki seçeneğe geçmek hem zaman hem disk kazandırır.

Fine detail gerçek yüzü geri getirmez; ona benzeyen yeni saç, dantel ve cilt ayrıntısı oluşturur. Bu yüzden arşiv belgesinde "onarılmış" ile "tahmin edilmiş" ayrımını etiketlemek gerekir.

## Kullanım alanları
- Eski aile fotoğraflarını onarmak.
- Düşük çözünürlüklü ürün görsellerini büyütmek.
- Taranmış metin ve ekran görüntüsünü netleştirmek.
- Çizimi baskı boyutuna getirmek.
- Bir klasörü aynı ayarla topluca işlemek.
- Tarama tozunu temizleyip özgün kopyayla birlikte dijital arşivde saklamak.
- Küçük ürün resmini tam ölçü yerine belirli piksel genişliğine getirmek.
- Eski bir belge taramasında yalnız harfleri büyütüp kâğıt dokusunu değiştirmeden bırakmak.

## Avantajlar
- **Yerel ve hesapsız:** fotoğraf buluta gönderilmez.
- **İşe göre model:** fotoğraf, çizim, metin, sıkıştırma ve yüz için ayrı seçenekler var.
- **Karşılaştırma görünümü:** özgün ve işlenmiş kareyi yan yana inceleyebilirsin.
- **Büyük görsel desteği:** parçalara bölerek işler, istediğinde durur.
- **Komut satırı ve hazır ayar** toplu işi kolaylaştırır.
- **Kesin çıktı ölçüsü verilebiliyor:** dört kat gibi genel oran yerine baskı veya site için doğrudan genişlik ya da yükseklik seçebiliyorsun.
- **Fotoğraf bilgisi korunabiliyor:** dışa aktarırken tarih ve EXIF bilgisini bırakma seçeneği var; bu, eski fotoğraf arşivinde önemlidir.
- **Sıradan ayarı saklayabilirsin:** aynı model ve keskinliği hem pencerede hem `repixel-cli` içinde yeniden kullanmak mümkün.
- **Düzeltme öncesi hazırlık var:** kırpma, düzleştirme ve döndürme aynı uygulamada yapıldığı için ek programa daha az geçersin.
- **İki Fine detail boyu var:** 8 GB belleği olan bilgisayar için 4,2 GB'lık hafif seçenek anlatılıyor. Uygulama, yetersiz bellekte ağır seçeneği indirmeden önce uyarı verebiliyor.

## Dezavantajlar
- **Üretilen ayrıntı gerçek değildir:** Fine detail saç, deri ve doku uydurur; yüz onarma kişinin özelliklerini değiştirebilir.
- **Windows'ta kilitlenme riski:** Fine detail sırasında ekran kartı zaman aşımı ve masaüstü donması bildirilmiş ([#71](https://github.com/juansebsol/re-pixel/issues/71)).
- **Büyük yer ister:** tam Fine detail 8,1 GB iner, kurulumda 13 GB boş alan gerekir.
- **Ağırlık lisansları karışık:** GFPGAN ticari olmayan veriyle eğitilmiş ve ağırlık lisansı açıkça belirtilmemiş.
- **Uygulama imzasız:** Mac ve Windows ilk açılışta uyarı verir. Intel Mac paketi yok.
- **Türkçe arayüz yok;** İngilizce ve Basitleştirilmiş Çince var.
- **Renklendirme tarih kaynağı sayılmaz:** kıyafet, bina ve göz rengi tahmindir. Aile hikâyesine eklerken gerçek renk biliniyormuş gibi yazma.
- **Bulanıklık farklı nedenlerden gelir:** hareket veya odak hatasını giderirken model gürültüyü yeni çizgiye dönüştürebilir; büyütme her zaman kurtarma değildir.
- **Modeller ayrı ayrı indirilir:** uygulama küçükken bütün seçenekleri açmak diski hızla doldurabilir; hangi modelin kaldığını elle takip etmelisin.
- **Linux ve ekran kartı seçimi olgunlaşıyor:** iki kartlı bilgisayarda çalıştırılacak kartı seçme isteği hâlâ açık (#50). İşlem beklenenden yavaşsa yanlış kart kullanılıyor olabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.956** · Fork: **139** · Açık issue/PR: **13** · Son commit: [2026-12-30](https://github.com/juansebsol/re-pixel/commit/a74471d2946544307581be76dcbcfbf868cdc96c) · Son sürüm: [v0.7.0](https://github.com/juansebsol/re-pixel/releases/tag/v0.7.0) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/juansebsol/re-pixel)
- Değerlendirme (2026-12-30): **aktif** — 24 Kasım 2026'da açıldı, 0.7.0 yayımlandı. Ekran kartı uyumluluğu üzerine açık katkılar var. Belgeler ve kayıtlar incelendi, görsel işlenmedi.

## Best practices
- **Senaryo:** Aile arşivi → **Nasıl kullanılır:** Önce Photo veya General ile dene, yüz modelini yalnız gerektiğinde aç ve gözleri özgünle karşılaştır.
- **Senaryo:** Baskı → **Nasıl kullanılır:** Bir kareyi baskı boyutunda sına, sonra tüm klasörü işle.
- **Senaryo:** Ticari iş → **Nasıl kullanılır:** Kullandığın her modelin lisansını yaz; belirsizse GFPGAN kullanma.
- **Senaryo:** Ağır model → **Nasıl kullanılır:** Çalışmanı kaydet, tek görselle başla. Windows donuyorsa Fine detail yerine Photo kullan.
- **Senaryo:** Uygun model → **Nasıl kullanılır:** Aynı fotoğrafın kısa bir kırpımını General, Photo ve Fine detail ile üret. Gözden, yazıdan ve kıyafet kenarından bak; bütün kareyi baştan işleme.
- **Senaryo:** Klasör işi → **Nasıl kullanılır:** On örnekle dosya adı, tarih ve EXIF ayarını doğrula. Üstüne yazmasa bile çıktıların aynı adla karışmasını önlemek için ayrı klasör seç.
- **Senaryo:** Aile paylaşımı → **Nasıl kullanılır:** Özgün taramayı, onarılmış sürümü ve uygulanan modelleri birlikte ver. Yüz değişmişse açıklama eklemeden yalnız yeni kopyayı bırakma.
- **Senaryo:** Baskı kontrolü → **Nasıl kullanılır:** Büyütülmüş görüntüyü yalnız ekranda yaklaştırma. Küçük kâğıtta aynı boyda bas, normal uzaklıktan bak ve sahte cilt dokusunun gerçekten fark edilip edilmediğini değerlendir.
- **Senaryo:** Durdurma testi → **Nasıl kullanılır:** Uzun bir işi ortasında durdurup tekrar başlat. Eksik çıktı dosyasını tamamlanmış sanmamak için sonuç klasörünü ayrıca kontrol et.

## Alternatifler
- **Upscayl** — Az seçenekli, basit büyütme yetiyorsa.
- **GIMP** — Hasarı elle ve denetimli onaracaksan.
- **Topaz Photo AI** — Ücretli, destekli bir masaüstü ürünü tercih ediyorsan.
- **Real-ESRGAN** — Tek modeli komut satırında çalıştırmak ve arayüzden kaçınmak istiyorsan.
- **darktable** — Büyütme değil, RAW fotoğrafın renk ve ışık ayarı öncelikliyse.

## Karar özeti
- ✅ **Kullan:** Fotoğrafları buluta göndermeden büyütmek ve farklı onarım modellerini denemek istiyorsan.
- ❌ **Kullanma:** Tarihsel veya hukuki doğruluk gerekiyorsa, disk alanın azsa ya da model lisanslarıyla uğraşmak istemiyorsan.
