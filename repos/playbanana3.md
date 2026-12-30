# playbanana3 — fotoğraf ve derinlik haritasından tarayıcıda 3B sahne

**Repo:** https://github.com/xikhar/playbanana3 · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
playbanana3, tek fotoğrafı derinlik haritasıyla birleştirip tarayıcıda gezilebilen bir 3B sahneye çevirir. Kamerayı oynatabilir, ışığı değiştirebilir, sahneye top veya boya atabilir ve GLB dosyası alabilirsin. Derinliği kendisi üretmez; Nano Banana 3 gibi bir modelden önceden alman gerekir. Görüntüleme sırasında sunucu veya yapay zekâ çağrısı yoktur.

Program fotoğraftaki her noktaya bir uzaklık verir ve komşu noktaları ince bir yüzeyle birleştirir. Uzaklık birden değişince yüzeyi keser; masa ile arkasındaki duvarın lastik gibi uzamasını böyle önler. Normal haritası varsa yüzeyin baktığı yön de düzeltilir. Sonuç gerçek bir oda modeli değil, tek bakıştan yapılmış kabartma gibidir.

Oyun yönü de var: basketbol topu yüzeylerden sekiyor, boya duvardan akıyor, parlayan top geçtiği yeri aydınlatıyor. Bunlar eğlenceli görünse de derinliğin yanlış olduğu yeri bulmanın hızlı yoludur; top havada duruyorsa harita orada hatalıdır.

## Kullanım alanları
- Oda fotoğrafında ışık yönünü denemek.
- Tek görselden kısa kamera hareketi hazırlamak.
- Blender için kaba bir GLB başlangıcı almak.
- Derinlik ve normal haritalarının işini öğretmek.
- Otel veya ev görselinde sabah ile akşam ışığını karşılaştırmak.
- Bir derinlik modelinin zayıf olduğu kenarları gözle bulmak.
- Sosyal medya için üç saniyelik yavaş kamera hareketi kaydetmek.

## Avantajlar
- **Hemen denenir:** canlı demo ve 12 örnek sahne var.
- **Görüntüleme yerel:** harita hazırsa fotoğraf tekrar sunucuya gitmez.
- **Etkileşimli ışık:** güneş, el feneri ve sekiz renkli ışık kullanılabiliyor.
- **Eksik yüzeyi azaltabilir:** ayrı arka plan ve derinliği verilince boşlukların bir kısmını doldurur; lisans MIT.
- **Dosyaları kendisi yerleştiriyor:** resim ve haritaları sayfaya bırakınca renk, derinlik ve normal bölümlerine ayırmaya çalışıyor. İlk denemede ayar aramıyorsun.
- **Başka derinlik modeliyle çalışır:** gri tonlu haritalar da kabul ediliyor. Ücretsiz bir yerel modelin çıktısını deneyebilir, yalnız kodlama türünü elle seçersin.
- **Yöntem beş adımda anlatılmış:** derinliği çözme, kaymayı düzeltme, normallerle iyileştirme, yüzey kurma ve ışık ayrı yazıldığı için ders malzemesi olarak kullanılabilir.
- **Kaynak kısa ve bölünmüş:** sahne, harita, top ve boya için ayrı dosyalar var. Yalnız ışık kısmını merak eden bütün projeyi okumak zorunda kalmaz.

## Dezavantajlar
- **Fotoğraf tek başına yetmez:** renk ve derinlik haritası zorunlu, normal haritası yararlı.
- **Arka taraf yoktur:** kamera fazla dönünce kenarlar yırtılır.
- **Gerçek ölçü sayma:** modelin derinliği hatalı olabilir.
- **Geniş manzara zayıf:** oda ve koridor daha iyi sonuç veriyor.
- **Bakım yok:** 9 Aralık'tan beri değişmemiş; örnek haritaları üretmek ücretli hizmet isteyebilir.
- **Uzaklık metre gibi görünse de tahmindir:** tek görüntüden gelen ölçek kayabilir. Dolap sığar mı gibi bir karar için şerit metre gerekir.
- **Kalabalık raf ve ince nesne bozulur:** kitaplık, bitki yaprağı ve sandalye ayağı arkadaki yüzeye yapışabilir; boya efekti de bu bölgelerde yayılır.
- **Dışa alınan GLB temiz bir model değildir:** görünmeyen arka yüz, düzgün parça ayrımı ve oyun için az üçgen beklememelisin.
- **Parlak toplar gölge üretmiyor:** ışık denemesinde duvarın arkası da aydınlanabilir. Mimari aydınlatma hesabı olarak yorumlanmamalıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **478** · Fork: **51** · Açık issue/PR: **0** · Son commit: [2026-12-09](https://github.com/xikhar/playbanana3/commit/1a67d7073330ab672b8b3acebbeb9b16fbbd3458) · Son sürüm: yok · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/xikhar/playbanana3)
- Değerlendirme (2026-12-30): **tamamlanmış küçük deneme** — 8 Aralık 2026'da açıldı ve ertesi gün son kez değişti. Belgeler incelendi, kendi fotoğrafımızla denenmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Hazır oda örneğini kullan, kamerayı küçük açıyla oynat ve yırtılmayı gör.
- **Senaryo:** Kendi görselin → **Nasıl kullanılır:** Renk ve derinlik kenarlarını üst üste kontrol et; önce kapalı oda seç.
- **Senaryo:** Blender → **Nasıl kullanılır:** GLB'yi kaba taslak say, delikleri ve ölçeği elle düzelt.
- **Senaryo:** Harita kontrolü → **Nasıl kullanılır:** Renk ile derinliği yarı saydam üst üste koy. Kapı kenarı birkaç piksel kaymışsa sahneye geçmeden haritayı yeniden üret veya boyutunu eşitle.
- **Senaryo:** Kamera sınırı → **Nasıl kullanılır:** Sahneyi yavaşça sağa döndür ve ilk yırtığın açısını not et. Kayıtta bunun yarısını aşma; küçük hareket daha inandırıcı görünür.
- **Senaryo:** Işık denemesi → **Nasıl kullanılır:** Fotoğraftaki asıl gölge yönünü bul. Eklediğin güneş ters taraftan geliyorsa iki gölge birbirini bozar; bulutlu ve yumuşak ışıklı fotoğraf seç.
- **Senaryo:** Boşluk doldurma → **Nasıl kullanılır:** Öndeki nesne çıkarılmış arka planı ve onun derinliğini birlikte ver. Yalnız temiz arka plan resmi, eksik yüzeyin uzaklığını anlatmaz.
- **Senaryo:** Blender'a geçiş → **Nasıl kullanılır:** GLB'yi sadece kamera ve yerleşim rehberi yap. Duvar ve zemini düz yüzeylerle yeniden kur, sonra referansı gizle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Sayfayı `npm run build` ile statik klasöre çevir ve fotoğrafın paylaşım iznini kontrol et. Resim ile haritalar ziyaretçinin bilgisayarına iner.

## Alternatifler
- **blender-anything** — Videodan daha ölçülü ve düzenlenebilir sahne istiyorsan.
- **Meshroom** — Aynı nesnenin çok sayıda fotoğrafı varsa.
- **Blender** — Bütün geometriyi elle kuracaksan.
- **Depth Anything** — Önce kendi bilgisayarında derinlik haritası üretmen gerekiyorsa.
- **Immersity AI** — Harita hazırlamadan fotoğraftan kısa hareketli görüntü almak yeterliyse.

## Karar özeti
- ✅ **Kullan:** Tek fotoğrafla etkileşimli ışık ve küçük kamera hareketi denemek istiyorsan.
- ❌ **Kullanma:** Tam 3B model, gerçek ölçü veya fotoğraftan tek tuşla derinlik bekliyorsan.
