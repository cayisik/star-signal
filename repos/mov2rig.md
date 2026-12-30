# mov2rig — Videodaki hareketleri karakter iskeletine aktarma

**Repo:** https://github.com/dextune/mov2rig · **Dil:** Python · **Lisans:** MIT (çekirdek); Blender bağdaştırıcısı GPL-3.0-or-later

## Ne işe yarar?
MOV2RIG, videodaki insan hareketini 3B karakterin iskeletine aktaran araçtır. Kişi başına 33 vücut noktasını izler, seçilen hareketi robota veya insansı modele uygular ve sonucu asıl videoyla yan yana gösterir. Ajan şüpheli bölümleri işaretleyebilir. Çıktı MP4 veya internetsiz açılan HTML oynatıcı olarak alınabilir.

Video doğrudan kemik hareketine dönüşmez. Araç önce her kişinin 33 vücut noktasını bulur, soldan sağa bir kimlik verir ve bu noktaları kareler boyunca izler. Sonra karakterin kol ve bacak uzunluğuna uygun dönüşleri hesaplar. Kaynak dansçı uzun, hedef robot kısaysa noktaları aynen kopyalamak yerine yönü ve teması korumaya çalışır.

Son aşama gözle incelemedir. Asıl video ile karakter yan yana gelir; `qa.json` belirsiz bölgeyi, ayak kaymasını ve ani dönüşü yazar. "Review" durumundaki örneğin iki uyarıyla paylaşılması, aracın ürettiği her hareketi bitmiş saymadığını gösterir.

## Kullanım alanları
- Dans videosunu oyun karakterinde denemek.
- İki kişinin hareketini ayrı izlemek.
- Elle canlandırmadan önce referans hazırlamak.
- Robot hareketi için insan videosunu incelemek.
- Sahne oyuncusundan alınan selamı oyundaki karaktere aktarmak.
- Aynı kişinin iki denemesini ayrı ayrı alıp daha temiz bölümünü seçmek.
- Animatöre bütün klibi değil, yalnız bozulan kareleri göstermek.

## Avantajlar
- **Hata bölümünü ayırır:** belirsiz takip bütün klibi baştan yaptırmadan yeniden denenebiliyor.
- **Ayak ve gövde kontrolü:** kayma, ani dönüş ve kolun gövdeye girmesi ölçülüyor.
- **Başarısız örnekler de var:** kolay klipler yanında zor geçişler gösteriliyor.
- **Karakter ve kaynak yan yana** çevrimdışı oynatılabiliyor.
- **Zor bölüm yeniden deneniyor:** belirsiz eklem için kaydırılmış ve ayna görüntüsü kullanılıyor. Eski onaylı hareketten kötü sonuç çıkarsa geri dönülebiliyor.
- **Ayak düzeltmesi sayıyla gösterilmiş:** örnek klipte ortalama taban kayması 9,13 milimetreden 3,56'ya inmiş; öncesi ve sonrası aynı belgede.
- **Kalabalık yerleşimi korunabiliyor:** `--formation` kişilerin birbirine göre yerini ve havada kaldığı anı tahmin ederek ortak sahne hazırlıyor.
- **Sonuç bağlantısız paylaşılabiliyor:** HTML oynatıcı internet istemeden kaynak ile karakteri göstererek yönetmenden not almayı kolaylaştırıyor.

## Dezavantajlar
- **Kişiler karışabilir:** örtüşen dansçılarda takip numarasını gözle düzeltmelisin.
- **Tek kamera derinliği tahmindir;** gerçek ölçü veya yaralanma analizi yapmaz.
- **El ve parmak ayrıntısı sınırlı:** 33 noktayla ince hareketi tamamen yakalamaz.
- **Lisanslar parçalı:** Blender bölümü GPL; örnek müzik, model ve videonun koşulları ayrı.
- **Sürüm yok ve bakım durmuş:** son değişiklik 21 Aralık; Python kurulumunu sabitlemelisin.
- **Kamera kesmesi takibi böler:** kişi aynı görünse de yeni açıdaki kimliği değişebilir. Montajlı klip yerine tek kesintisiz çekim kullanmak daha güvenlidir.
- **Bol giysi eklem yerini saklar:** geniş pantolon ve uzun kol, diz ile dirsek noktasını olduğundan başka yere taşıyabilir.
- **Müzik de ayrı eserdir:** örneklerdeki yapay ses MIT altında değildir; oyunda kullanmak için koşulunu ayrıca incelemelisin.
- **Fiziksel robota doğrudan gönderilmez:** gerçek eklem hızı, denge ve çarpışma sınırı, görüntüde güzel duran hareketten farklıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **227** · Fork: **26** · Açık issue/PR: **1** · Son commit: [2026-12-21](https://github.com/dextune/mov2rig/commit/281a6af68d2d57ccc6634e59f1d495ce6e43113b) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/dextune/mov2rig)
- Değerlendirme (2026-12-30): **durgun, kullanılabilir** — 13 Aralık 2026'da açıldı. Lisans isteği kaydı açık olsa da depoda MIT bilgisi bulunuyor. Belgeler incelendi, hareket aktarılmadı.

## Best practices
- **Senaryo:** İlk video → **Nasıl kullanılır:** Tek kişi, bütün vücut, sabit kamera ve düz arka planla 5 saniyelik klip kullan.
- **Senaryo:** Kontrol → **Nasıl kullanılır:** `take/qa.json` işaretlerini, ayak temasını ve geçiş anındaki kişi numarasını izle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Videodaki kişiden izin al, model ve müziğin ayrı lisansını proje klasörüne ekle.
- **Senaryo:** Çekim → **Nasıl kullanılır:** Başın üstünde ve ayağın altında boşluk bırak, 50 veya 60 kare kaydet. Kişi sahneye girmeden bir saniye boş görüntü al ki zemin belli olsun.
- **Senaryo:** Kişi seçimi → **Nasıl kullanılır:** İlk temiz karede numarayı kontrol et. Dansçılar çapraz geçince her kesişmeden hemen sonraki beş kareyi elle incele.
- **Senaryo:** Hedef karakter → **Nasıl kullanılır:** Kemik adlarını ve başlangıç duruşunu önce boş bir hareketle test et. Kol ters dönüyorsa videoyu yeniden işleme, iskelet eşlemesini düzelt.
- **Senaryo:** Ayak teması → **Nasıl kullanılır:** `contact_mm` değerinin düşmesine ek olarak dizin titremediğini izle. Ayağı zemine kilitlemek üst bedenin doğal ağırlığını bozabilir.
- **Senaryo:** Son düzenleme → **Nasıl kullanılır:** Bütün hareketi elle baştan yapma. Uyarılı aralığı Blender'da ayır, iki ucundaki pozu koruyup yalnız ortayı temizle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Dansın koreografisi için de izin düşün. Kişinin yüzü görünmese bile özgün hareketin ayrı sahibi olabilir.

## Alternatifler
- **MediaPipe Pose** — Yalnız vücut noktalarını alıp kendi aracını yazacaksan.
- **Mixamo** — Videoya gerek olmadan hazır hareket yetiyorsa.
- **Blender** — Son düzeltmeyi elle yapacaksan.
- **Rokoko Video** — Tarayıcıdan video yükleyip hazır hareket yakalama hizmeti kullanmak yeterliyse.
- **FreeMoCap** — Birden fazla kamerayla araştırma amaçlı daha güçlü üç boyutlu kayıt kuracaksan.

## Karar özeti
- ✅ **Kullan:** Kısa ve net performansı karaktere aktarıp sorunlu kareleri gözle düzeltmek istiyorsan.
- ❌ **Kullanma:** Kalabalık sahnede hatasız takip, sağlık ölçümü veya otomatik üretim onayı gerekiyorsa.
