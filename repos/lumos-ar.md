# lumos-ar — Quest 3’te el hareketleriyle lambalar arasında ışık taşıma demosu

**Repo:** https://github.com/ardov/lumos-ar · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
Lumos AR, Meta Quest 3'te bir lambadan ışığı elinle alıp başka lambaya aktarma hissi veren artırılmış gerçeklik demosudur. Oda görüntüsünün üstüne lamba işaretleri koyar, avuç ve çimdik hareketlerini izler. Pakette üç sanal lamba var ve internetsiz çalışır. Videodaki gerçek lambalar için kendi cihaz bağlantını yazman gerekir.

Dört hareket bir küçük hikâye oluşturur. Lambaya elini uzatırsın, avucunu çevirince ışık parçaları eline akar, yumruk yapıp başka lambaya nişan alırsın ve elini açınca ışık oraya gider. Kapatma komutu daha avuç dönerken gönderilir. Son parçacıkların ele ulaşması, lambanın yanıt verdiğini gösterdiği için gecikme bekleme çubuğu yerine animasyonun içine saklanır.

Örnek lambalar yalnız sanaldır ve 360 milisaniyelik gecikme taklit eder. Gerçek ampul bağlamak için Java tarafındaki sağlayıcı bölümünü yazman gerekir. Konumlar başlıkta saklanır, fakat gerçek ampulün durumu ayrı sistemden okunmalıdır.

## Kullanım alanları
- El hareketiyle ev kontrolü fikri denemek.
- Quest 3'te renk seçme etkileşimini incelemek.
- Mekâna sabitlenen sanal düğme hazırlamak.
- OpenXR el takibi öğrenmek.
- Bir müzede ışığı el ile taşıma deneyimi hazırlamak.
- Yavaş cihaz yanıtını kullanıcıya doğal hissettirme yöntemini incelemek.
- İki elle renk seçme ve oda kontrolünü kullanıcı testine koymak.

## Avantajlar
- **Güçlü tek fikir:** ışığı alma, taşıma ve bırakma kolay anlaşılıyor.
- **Sanal lambalarla hemen denenir;** ev sistemi gerekmiyor.
- **Konumlar başlıkta saklanıyor** ve ana el değiştirilebiliyor.
- **Hata testleri var:** geciken veya kaybolan cihaz yanıtı kapsanıyor; lisans MIT.
- **Kayıp yanıt da düşünülmüş:** kapatma cevabı gelmese bile lamba durumu ayrıca okunup kapalıysa animasyon tamamlanıyor.
- **Ayarlar tek dosyada:** avuç açısı, palet boyu, patlama mesafesi, renkler ve ses `native/config.h` içinden değiştirilebiliyor.
- **Hatalı hareketten çıkış var:** patlatma öncesi çimdiği bırakınca işlem iptal oluyor. Kullanıcıya vazgeçme yolu veriyor.
- **Kod görevlere bölünmüş:** kare döngüsü, el hareketi, palet ve ışık sağlayıcısı ayrı okunabiliyor; gerçek ev bağlantısı bütün çizimi değiştirmiyor.

## Dezavantajlar
- **Gerçek lambayı kutudan yönetmez;** bağlantı sağlayıcısı kodunu sen ekleyeceksin.
- **Yalnız Quest 3 hedefleniyor:** geliştirici modu, USB ve Android derleme araçları gerekir.
- **macOS veya Linux derleme yolu belgelenmiş;** Windows adımları ana belgede yok.
- **Sanal ışık durumu kalıcı değil:** yeniden başlatınca renk ve açık/kapalı bilgisi sıfırlanıyor.
- **Bakım tek günlük:** 14 Aralık'tan beri değişiklik ve sürüm yok.
- **El hareketi gizli kalabilir:** ilk kez kullanan kişi çift çimdik ve avuç çevirmeyi tahmin edemez. Ekranda kısa öğretim veya başka seçenek gerekir.
- **Yanlış lamba riski vardır:** iki gerçek ampul yakınsa nişan alma açısı istemediğin yeri seçebilir. Büyük etki öncesi seçimi göstermek gerekir.
- **Mekân işareti kayabilir:** mobilya, ışık veya başlık konumu değişince saklanan yerin doğruluğunu yeniden kontrol etmelisin.
- **Uygulama debug paketi kuruyor:** hazır mağaza uygulaması gibi güncelleme, yayın imzası ve kullanıcı izni düzeni sunmuyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **323** · Fork: **24** · Açık issue/PR: **0** · Son commit: [2026-12-14](https://github.com/ardov/lumos-ar/commit/bbd3f9a45a24abc51ee496de8cd3170dfba9a055) · Son sürüm: yok · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/ardov/lumos-ar)
- Değerlendirme (2026-12-30): **tamamlanmış demo** — 14 Aralık 2026'da açılıp aynı gün son kez değişti. Belgeler incelendi, başlıkta çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Boş ve aydınlık alanda iki sanal lamba koy, ışığı iki yönde taşı.
- **Senaryo:** Gerçek ev → **Nasıl kullanılır:** Önce tek lambada yalnız durum oku, sonra açma/kapama ekle; bağlantı kopunca eski durumu gösterme.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Hareketin yanında düğme veya ses seçeneği ver, solak kullanıcıyla sına.
- **Senaryo:** Oda hazırlığı → **Nasıl kullanılır:** Zemindeki küçük eşyayı kaldır ve başlığın sınır çizgisi göstermediğini hatırla. İlk denemede yanında ikinci bir kişi bulunsun.
- **Senaryo:** Hareket öğretimi → **Nasıl kullanılır:** Üç kullanıcıya hiçbir açıklama vermeden lambayı buldur. Takıldıkları anı kaydet, sonra yalnız o hareket için kısa ipucu ekle.
- **Senaryo:** Gerçek ampul → **Nasıl kullanılır:** Sağlayıcıya aç, kapat, rengi oku ve yanıt vermedi durumlarını ayrı yaz. Başlangıçta bütün evi kapatan hareketi devre dışı bırak.
- **Senaryo:** Gecikme → **Nasıl kullanılır:** 100, 500 ve 2.000 milisaniyelik cevapları taklit et. Animasyonun gerçek işlem bitmiş gibi davranmadığını kontrol et.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Ev anahtarını APK içine koyma. Yerel köprüde yalnız seçili lambalara izin veren küçük bir hizmet kullan.
- **Senaryo:** Erişim → **Nasıl kullanılır:** Aynı eylemi iri panel düğmesiyle de sun. Bir elini kullanamayan kişinin iki el gerektiren renk patlatmaya mecbur kalmasını önle.

## Alternatifler
- **Home Assistant** — Gerçek lambaları bugün panelden yöneteceksen.
- **Unity XR Interaction Toolkit** — Daha genel el etkileşimi geliştireceksen.
- **Meta XR SDK örnekleri** — Quest için resmî başlangıç arıyorsan.
- **OpenXR SDK örnekleri** — Belirli ışık fikri yerine temel el ve oda izlemeyi öğrenmek istiyorsan.
- **Godot XR Tools** — Aynı etkileşimi daha görsel bir oyun motorunda kurmak yeterliyse.

## Karar özeti
- ✅ **Kullan:** Quest 3'te özgün el hareketi tasarlıyor ve C++ kodunu değiştirebiliyorsan.
- ❌ **Kullanma:** Hazır akıllı ev uygulaması, başka başlık desteği veya kurulumu kolay paket arıyorsan.
