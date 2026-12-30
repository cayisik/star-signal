# foil — üçgen ağlardan otomatik UV doku atlası üreten Rust aracı

**Repo:** https://github.com/codepawl/foil · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
foil, 3B modelin yüzeyini doku çizilebilecek düz parçalara açan UV aracıdır. Dikiş yerlerini seçer, parçaları düzleştirir ve tek kare dokuya yerleştirir. Blender eklentisi, komut satırı, Rust kütüphanesi ve Three.js/WebAssembly paketi vardır. İstersen dikişleri kendin belirleyebilir veya var olan UV'yi yalnız yeniden paketleyebilirsin.

Doku, üç boyutlu nesneye giydirilen düz bir kumaş gibidir. Kumaşın nereden kesileceğini dikişler belirler. Az kesersen parça sayısı düşer ama yüzey gerilir; çok kesersen desen düzgün kalır, fakat boyarken dikişler görünür. foil bu dengeyi dört hazır ayarla sunar: genel kullanım için `balanced`, az parça için `fewer-islands`, düzgün desen için `low-stretch` ve sıkı yerleşim için `compact`.

Aracın her zaman UV'yi baştan açması gerekmez. Var olan parçaların yerini değiştirebilir, dış sınırı bozmadan alan dağılımını düzeltebilir veya küçük parçaları birleştirebilirsin. Hangi işlemi seçtiğini bilmek, eldeki boyanmış dokuyu korumak açısından önemlidir.

## Kullanım alanları
- Oyun nesnesinin dokusuna otomatik UV hazırlamak.
- Tarayıcıda üretilen modeli kaplamak.
- Mevcut UV parçalarını daha düzenli yerleştirmek.
- Gerilen veya üst üste binen yüzeyleri bulmak.
- Birkaç küçük oyun nesnesini tek ortak dokuya yerleştirmek.
- Karakterin sağ ve sol yarısını yan yana ve simetrik tutmak.
- Kod ile üretilen modelin UV hatasını otomatik testte yakalamak.

## Avantajlar
- **Dikişi saklamaya çalışır:** kıvrım ve az görünen yüzeyleri tercih ediyor.
- **Elle denetim korunur:** zorunlu dikiş ve korunacak kenar verilebiliyor.
- **Kontrol araçları:** ters, çakışan ve gerilmiş yüzeyi gösterebiliyor.
- **Farklı ortamlarda aynı çekirdek;** lisans MIT.
- **Bozuk ağdan başlayabiliyor:** kopuk üçgenleri ve aynı noktada ayrılmış köşeleri birleştirerek açmayı deniyor. Her yüzü ayrı dışa aktarılmış model yüzlerce küçük parçaya bölünmek zorunda kalmıyor.
- **Görünür yönü söyleyebiliyorsun:** `front` değeriyle izleyiciye bakan tarafı belirtince dikişi oraya koymak daha pahalı oluyor.
- **Üretim ölçüsü destekleniyor:** metre başına piksel yoğunluğu ve birden fazla UDIM karesi verilebiliyor; yalnız tek karelik hobi modeliyle sınırlı değil.
- **Sorunlu yüz seçilebiliyor:** Blender'da çakışan, ters dönen ve gerilen yüzler ayrı seçiliyor. Uzun listedeki sayıdan daha hızlı düzeltme sağlıyor.

## Dezavantajlar
- **Paketleme bütün hatayı düzeltmez:** aynı parçanın kendi üstüne binmesi kalabilir.
- **Az parça ile az gerilme ödünleşir;** her modele tek ayar uymaz.
- **Dörtgen korumak için ek bilgi ister:** üçgenlere aynı poligon numarasını vermelisin.
- **Sabit doku yoğunluğu sığmayabilir:** alan yetmezse işlem durur.
- **12 model testi sınırlı:** karmaşık karakterin yüzünü gözle kontrol etmelisin.
- **Simetri model hazırlığı ister:** ortadan geçen çokgenleri önce bölmen gerekir. İki yarının ağ çizgisi farklıysa eşleme beklendiği gibi olmaz.
- **Yeni UV eski boyayı kaydırır:** açma işlemi parçaların yerini değiştirir. Boyanmış modelin eski dokusu artık doğru yüzeye düşmeyebilir.
- **Sıfır alanlı üçgen işi durdurabilir:** paketleme ve iyileştirme, UV'si çizgiye dönüşmüş yüzeyi kabul etmiyor; önce temizlik gerekir.
- **Az görünürlük oyuna göre değişir:** aracın alt taraf sandığı yer, oyuncunun sürekli baktığı silah veya eşya olabilir. Yönü elle vermek gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **338** · Fork: **36** · Açık issue/PR: **1** · Son commit: [2026-12-25](https://github.com/codepawl/foil/commit/c4185b1353ae920685c4a483a28529b784417b46) · Son sürüm: [v0.2.0](https://github.com/codepawl/foil/releases/tag/v0.2.0) (2026-12-20) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/codepawl/foil)
- Değerlendirme (2026-12-30): **aktif** — 7 Aralık 2026'da açıldı, 0.2.0 yayımlandı, son değişiklik 25 Aralık. Belgeler incelendi, model açılmadı.

## Best practices
- **Senaryo:** İlk model → **Nasıl kullanılır:** `balanced` ayarıyla aç, kareli doku koy ve yüzle el gibi yakın bölgelere bak.
- **Senaryo:** Boyama → **Nasıl kullanılır:** Dikiş az olsun diye `fewer-islands` seç, sonra gerilme haritasını karşılaştır.
- **Senaryo:** Hazır UV → **Nasıl kullanılır:** Biçimi korumak istiyorsan yeniden açma; yalnız `pack` işlemini kullan.
- **Senaryo:** Yedek → **Nasıl kullanılır:** Dosyayı kopyala ve UV katmanına yeni ad ver. İki haritayı yan yana tutarsan eski boyanın hangi sürüme ait olduğunu kaybetmezsin.
- **Senaryo:** Dört ayar → **Nasıl kullanılır:** Aynı modeli dört hazır seçenekle aç. Ada sayısı, en büyük gerilme ve boş alanı yaz; en az adayı otomatik olarak en iyi sayma.
- **Senaryo:** Kare desen → **Nasıl kullanılır:** Yakından görünen yüz, el, logo ve düz kenara damalı doku koy. Kareler uzuyorsa boyamaya geçmeden dikiş ekle.
- **Senaryo:** Three.js kullanımı → **Nasıl kullanılır:** Büyük modeli arayüzü dondurmamak için Web Worker'da dene. En yavaş telefonda WebAssembly dosyasının açılış süresini de ölç.
- **Senaryo:** Ortak atlas → **Nasıl kullanılır:** Nesneleri aynı piksel yoğunluğuna getir. Küçük bir vidanın büyük duvar kadar doku alanı kullanmasını önle.
- **Senaryo:** Kabul testi → **Nasıl kullanılır:** `diagnose` sonucunu ve küçük önizleme görüntüsünü sakla. Model değişince yalnız "işlem bitti" yerine çakışan yüz sayısının artıp artmadığını denetle.

## Alternatifler
- **xatlas** — C++ projesinde yaygın bir atlas kitaplığı istiyorsan.
- **Blender UV Editor** — Önemli karakterde dikişleri elle yöneteceksen.
- **RizomUV** — Ücretli, ayrıntılı bir üretim aracı arıyorsan.
- **UVPackmaster** — Blender'da açılmış parçaları hızlı ve yoğun yerleştirmek asıl ihtiyacınsa.
- **Ministry of Flat** — Sert yüzeyli modellerde başka bir otomatik açma yöntemini karşılaştıracaksan.

## Karar özeti
- ✅ **Kullan:** Blender, Rust veya tarayıcı akışına otomatik ama düzeltilebilir UV hazırlama ekleyeceksen.
- ❌ **Kullanma:** Karakter dikişlerini hiç kontrol etmeyecek veya yalnız paketlemeyle bozuk UV'nin düzelmesini bekleyeceksen.
