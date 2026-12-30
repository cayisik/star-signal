# InSpatio-R2S2R — Çift kollu robotlarda simülasyondan gerçek masaya aktarım deneyi

**Repo:** https://github.com/inspatio/InSpatio-R2S2R · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
InSpatio-R2S2R, robotu simülasyonda eğitip gerçek masada deneme sürecini paylaşan bir araştırma projesidir. Ekip gerçek çalışma alanını dijital olarak kurmuş, çift kollu PiPER robotuna ürünü alıp sepete koyma görevi vermiştir. Hedef görev için gerçek robot gösterimi kullanılmamış. Üç yöntemin kodu, nesneleri, verisi ve sonuçları birlikte incelenebiliyor.

Çalışma dört aşamalıdır. Önce gerçek masa ölçüm veya telefon fotoğrafından simülasyonda kurulur. Sonra çarpışma ve denge denetlenir. Ardından aynı robot hareketi farklı ışık ve malzemeyle yeniden görüntülenir; hareket etiketi değişmez. Son aşamada eğitilen yöntem gerçek masada, operatör gözetiminde denenir.

Üç yöntem birbirinden farklı düşünür. π0.5 görüntü ve dilden hareket üreten modeldir. INTACT, dünyanın hareketle nasıl değişeceğini de kullanır. Code-as-Policy ise ajanın MuJoCo'da yazdığı Python denetleyicisidir ve bu görev için model eğitimi istemez. Aynı masada üçünü görmek, tek yöntemin tanıtım videosundan daha öğreticidir.

## Kullanım alanları
- Simülasyondan gerçeğe geçişi araştırmak.
- Tutma ve yerleştirme için sentetik veri üretmek.
- Işık veya yeni nesnenin başarıyı nasıl düşürdüğünü görmek.
- MuJoCo'da küçük robot denemesi yapmak.
- Az sayıda gerçek örnek varken yapay veri çeşitliliğinin etkisini incelemek.
- Hazır nesne modellerini başka tutma-yerleştirme deneyinde kullanmak.
- Ajan yazımı denetleyici ile öğrenilmiş modeli karşılaştırmak.

## Avantajlar
- **Başarısızlık da görünür:** normal, ışığı değişmiş ve yeni nesne sonuçları ayrı.
- **Üç farklı yaklaşım** aynı görevde karşılaştırılıyor.
- **1.218 nesne** ve LeRobot biçiminde veri var.
- **Masaüstü örneği:** bütün laboratuvarı kurmadan MuJoCo ile başlanabiliyor; lisans Apache 2.0.
- **Veri düzeni ayrıntılı:** 22 ürün için 4.400 gösterim, üç kamera, 20 Hz kayıt ve 14 boyutlu eklem bilgisi açıklanıyor. Kendi verinle uyumu baştan görebiliyorsun.
- **Çeşitlilik oranı yazılmış:** örneklerin yüzde 30'u gerçek görünüme yakın, yüzde 70'i değişmiş ışık ve malzemeyle hazırlanmış.
- **Deneme sayıları saklanmıyor:** yüzde yanında 81/88 gibi başarı da verildiği için sonuçların ne kadar küçük örneğe dayandığı görülüyor.
- **Model eğitmeden başlanabiliyor:** hazır Python denetleyicisi MuJoCo'da doğrulanıp ölçülebiliyor; pahalı eğitim ilk adım değil.

## Dezavantajlar
- **Genel robot çözümü değil:** gerçek deneyler tek istasyon ve gözetimli görevle sınırlı.
- **Yeni koşulda başarı düşebiliyor:** INTACT değişen ışıkta %43,2'ye, yeni nesnede %50'ye inmiş.
- **Kurulum parçalı:** simülasyon, veri toplama, eğitim ve robot için farklı Python ortamları gerekiyor.
- **Fiziksel güvenlik sende:** acil durdurma ve çalışma alanı kontrolü olmadan robotta çalıştırma.
- **Bakım yeni durmuş:** 14 Aralık'ta açılıp ertesi gün son kez değişmiş, sürüm yok.
- **Gerçek hedef gösterimi yok sözü geniş okunmamalı:** hedef görev için gösterim kullanılmamış olsa da istasyon ölçümü, robot ayarı ve operatör emeği var.
- **Başarı tanımı tek sonuca bakıyor:** ürün sepete girince iş başarılı sayılıyor. Süre, ürüne zarar, zor tutuş ve operatörün yorgunluğu ayrıca değerlendirilmelidir.
- **Donanım ayarı taşınmaz:** başka kol, tutucu, kamera yeri veya masa yüksekliği için yalnız çözünürlüğü değiştirmek yetmez.
- **Yazılım sürümleri ağır:** Isaac Sim, Isaac Lab, ROS 2 ve eğitim ortamı ayrı Python sürümleriyle çalışıyor. Tek bir bilgisayarda hepsini birleştirmeye çalışmak sorun yaratabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **378** · Fork: **5** · Açık issue/PR: **0** · Son commit: [2026-12-15](https://github.com/inspatio/InSpatio-R2S2R/commit/4a076bbc238db27791240d719d78ae33aec5048a) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/inspatio/InSpatio-R2S2R)
- Değerlendirme (2026-12-30): **durgun araştırma sürümü** — Belgeler ve sonuç tabloları incelendi. Simülasyon veya fiziksel robot çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Yalnız MuJoCo hızlı başlangıcını çalıştır, sonra 32 makale nesnesini doğrula.
- **Senaryo:** Sonuç okumak → **Nasıl kullanılır:** %80 gibi oranı deneme sayısıyla yaz; yeni nesne testi yalnız 40 denemedir.
- **Senaryo:** Gerçek robot → **Nasıl kullanılır:** Hızı düşür, boş nesneyle başla ve bir operatörü acil durdurmanın başında tut.
- **Senaryo:** Masaüstü başlangıcı → **Nasıl kullanılır:** Önce README'deki `code-policy validate` adımını çalıştır. Başarılıysa değerlendirme al ve hangi nesnenin neden düştüğünü video ile eşleştir.
- **Senaryo:** Veri kontrolü → **Nasıl kullanılır:** Üç kameranın aynı ana baktığını ve hareket etiketinin doğru kola ait olduğunu rastgele 20 bölümde gözle denetle.
- **Senaryo:** Karşılaştırma → **Nasıl kullanılır:** Yeni yöntemi yalnız bilinen ürünlerde değil, değişen ışık ve hiç görülmemiş ürünlerde de sına. Aynı başlangıç konumlarını bütün yöntemlere ver.
- **Senaryo:** Gerçek istasyon → **Nasıl kullanılır:** İlk gün motor gücünü ve çalışma alanını sınırla, tutucuyu boş çalıştır. İnsan eli bölgeye girince durma yolunu fiziksel olarak test et.
- **Senaryo:** Başarısızlık kaydı → **Nasıl kullanılır:** Göremedi, ulaşamadı, tutamadı, düşürdü ve yanlış ürünü aldı için ayrı etiket kullan. Tek başarı yüzdesi sonraki düzeltmeyi göstermez.
- **Senaryo:** Kaynak planı → **Nasıl kullanılır:** Bütün 1.218 nesneyi indirmeden önce 32 nesnelik makale kümesini kullan. Disk, lisans ve çarpışma modeli kalitesini kontrol edip genişlet.

## Alternatifler
- **robosuite** — Standart robot görevleri ve simülasyon istiyorsan.
- **Isaac Lab** — Büyük paralel robot eğitimi yapacaksan.
- **LeRobot** — Gerçek gösterimlerle küçük robot öğrenmesine başlayacaksan.
- **ManiSkill** — Paralel simülasyonda hazır tutma ve yerleştirme görevlerini kıyaslayacaksan.
- **RoboCasa** — Mutfak gibi daha çeşitli ev görevlerinde robot verisi gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Simülasyondan gerçek robota geçişin sınırlarını sayılarla araştırmak istiyorsan.
- ❌ **Kullanma:** Üretimde gözetimsiz çalışan robot, tek kurulum veya her nesnede yüksek başarı bekliyorsan.
