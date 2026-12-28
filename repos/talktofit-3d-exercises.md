# talktofit-3d-exercises — Erkek ve kadın bedeninde video olmadan canlı çizilen 680 egzersiz ve web/iPhone/Android oynatıcıları

**Repo:** https://github.com/cihataykas/talktofit-3d-exercises · **Dil:** Python · **Lisans:** MIT (oynatıcılar, egzersizler ve beden modelleri; gym3d ekipmanlarının lisans metni birlikte taşınmalı, TalktoFit adı/logosu lisans dışı)

## Ne işe yarar?
TalktoFit 3D Exercises, erkek ve kadın beden modelleri üzerinde 680 egzersizi videolar yerine küçük hareket dosyalarıyla (~160 KB) canlı çizen bir kütüphane ve üç oynatıcıdır (web'de three.js, iPhone'da RealityKit, Android'de OpenGL ES). Bedeni döndürebilir, yavaşlatabilir, tek kası vurgulabilir ve doğru form ile sık yapılan hatalar arasında geçiş yapabilirsiniz. Hareketler koddan yazılır (motion capture — gerçek kişiyi çekme yok); TalktoFit iPhone uygulamasının altyapısıdır.

## Kullanım alanları
- Antrenman uygulamasında egzersiz gösterme: web'de `ExercisePlayer`, iOS'ta Swift paketi, Android'de AAR (Android arşiv dosyası, hazır kütüphane) ile aynı katalog
- Form öğretme: `compare({id:'flare', region:'elbows'})` ile hatayı doğru formla aynı açıdan karşılaştırma
- Kas vurgulama: `select(1)` ile yalnızca çalışan kası boyama, `load(exercise, 'female', [paylar])` ile cinsiyet ve kas paylarıyla yükleme
- Kendi uygulamanda kısmi kargo: klip başına kendi dosyası, rig'i (iskelet eklemleri), derisi ve ekipmanı; tamamını göndermek zorunda değilsin
- Web sitesine gömme: `web/src/player` klasörünü kopyalayıp `three` kurarak ve `data` klasörünü sunucuya koyarak
- Kaynak inceleme ve katkı: `motions/` altında her hareketin kodunu, `docs/FORMAT.md`'de dosya biçimini okuma

## Avantajlar
- Video yerine hareket dosyası: her egzersiz ~160 KB, canlı çizilir; döndürme, yavaşlatma, kare kare ilerleme ve hata karşılaştırması videoda imkânsız esneklik verir
- Üç platform tek katalogdan: web (three.js), iOS 18+ Swift paketi (yalnız RealityKit) ve Android 12+ (OpenGL ES 3, 3D kütüphanesi gerekmez, Jetpack Compose); sürüm numaraları üçünde aynı
- Kapsamlı ve testli: 680 egzersiz, erkek ve kadın beden; testler her egzersizi ve her hatayı iki bedende de oynatır, CI'da (sürekli entegrasyon) her 20 egzersizden biri koşulur
- Açık lisans ve köken şeffaflığı: MIT ile ticari üründe de kullanım serbest; `PROVENANCE.md` her parçanın kaynağını söyler, gym3d ekipmanlarının MIT metni de birlikte gider
- Hafif çalışma yükü: grafik kartı bedeni taşır, işlemci az yorulur; Android bilinçli olarak 3D motoru taşımaz
- Sürüm disiplini: ana dala (main) birleşen her pull request kendi sürümü olur, GitHub Pages web oynatıcıyı günceller

## Dezavantajlar
- Çok yeni ve v2 kırılması: 23 Aralık 2026'da açıldı, bugün v2.0.2; v2 ile tarih sıfırlandı, önceki sürümler kaldırıldı — erken benimseyen API kırılmasına hazırlıklı olmalı
- Boyut ve ortam şartları: dosyalar ~300 MB; web geliştirme Node.js 22+ ister, iOS 18 gerekir, Android 12 ve OpenGL ES 3 gerekir — eski cihazda çalışmaz
- Hareket kalitesi sınırı: hareketler kaydedilmez, ana pozlardan hesaplanır; hızlı kaldırmalar yumuşak, burpee/get-up geçişleri biraz mekanik görünür, bazı bedenler zemine birkaç santim gömülebilir
- Hata/ölçüm değil görselleştirme: ayaklarda ayak parmağı eklemi yok; kas renkleri hangi kasın kabaca ne kadar çalıştığını gösterir, ölçüm değildir (README tıbbi tavsiye olmadığını da belirtir)
- Performans kanıtı sınırlı: hız bugüne dek yalnızca emülatörde ölçülmüş, gerçek telefonda değil; Android tarafı Compose projesine bağımlıdır
- Lisans istisnaları: gym makinelerinin (gym3d) lisans metninin ürününüzde taşınması gerekir; "TalktoFit" adı ve logosu MIT kapsamında değildir, kendi ürün markanıza dikkat edin

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **1175** · Fork: **184** · Açık issue: **3** · Son commit: [2026-12-27](https://github.com/cihataykas/talktofit-3d-exercises/commit/bb23e63eb1ffb52d192842584e12abadb783ffe4) · Son sürüm: [v2.0.2](https://github.com/cihataykas/talktofit-3d-exercises/releases/tag/v2.0.2) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/cihataykas/talktofit-3d-exercises)
- Değerlendirme (2026-12-27): **aktif** — 23 Aralık'ta açıldı, 27 Aralık’ta v2.0.2 yayımlandı ve 1.175 yıldız/184 fork'a ulaştı; ancak tarih sıfırlanması ve emülatör-ölçümü olgunluk sınırını gösterir.

## Best practices
- **Senaryo:** Web'e ilk gömme → **Nasıl kullanılır:** `web/src/player` klasörünü kopyalayın, `three` kurun, `data` klasörünü sunucuya koyun; `load('barbell-bench-press', 'female', [1, 0.4, 0.4])` ile kas paylarını katalogdaki gibi verin
- **Senaryo:** Hata-doğru karşılaştırması → **Nasıl kullanılır:** Aynı görünümde `compare(mistake)` ile hatayı, `compare(mistake, false)` ile doğru formu geçişli gösterin; kullanıcı tek bakışta farkı görsün
- **Senaryo:** iPhone uygulamasına ekleme → **Nasıl kullanılır:** Swift paketini v2.0.0'dan ekleyin (iOS 18+), `data` klasörünü klasör yapısını koruyarak uygulamaya ekleyin; `ExerciseLibrary` ile arka planda okuyun
- **Senaryo:** Android uygulamasına ekleme → **Nasıl kullanılır:** Son sürümden `exercise-player.aar`'ı `libs`'e alın, Jetpack Compose projenizde `data` klasörünü `src/main/assets` altına koyun; listeyi ana iş parçacığında okumayın
- **Senaryo:** Kendi ürününde kullanırken → **Nasıl kullanılır:** gym3d ekipmanlarını kullanıyorsanız lisans metnini lisans sayfanıza ekleyin, "TalktoFit" adını/logoı kendi markanız gibi kullanmayın; katalogdan yalnızca gereken klipleri kargolayın

## Alternatifler
- **Video egzersiz kütüphaneleri (hazır stok videolar)** — çekilmiş gerçek insan hareketi ve çekim kalitesi istiyorsan; döndürme, kas vurgulama ve hata geçişi videoda yok, dosya boyutu da kat kat büyük
- **Hazır 3D avatar SDK'ları (ör. ticari karakter sistemleri)** — kendi avatarınız ve altında hazır motor istiyorsan; 680 hazır egzersiz kataloğu ve hata varyantları burada hazır gelir
- **Motion capture (hareket yakalama) ile kendi çekimin** — bire bir gerçekçi hareket ve kendi koçunuz şartsa; kodla yazılmış ana poz sistemi burada çok daha hızlı ve ucuz
- **ExerciseDB gibi 2D/GIF katalogları** — yalnızca görsel referans ve hafif ağırlık yeterliyse; 3D döndürme ve kas boyama yetenekleri burada yok

## Karar özeti
- ✅ **Kullan:** Antrenman uygulamanızda video çekmek yerine 680 hazır egzersizi üç platformda canlı, döndürülebilir ve hatayla karşılaştırmalı göstermek istiyorsanız; v2.0.x'in gençliğini ve 300 MB veri boyutunu kabul ediyorsanız.
- ❌ **Kullanma:** iOS 18 öncesi ya da Android 12/OpenGL ES 3 altı cihazları desteklemek zorundaysanız; ölçülebilir kas verisi ya da tıbbi doğruluk bekliyorsanız; TalktoFit markasını kendi ürününüzde kullanacaksanız; ya da emülatör dışı perfomans kanıtı olmadan kritik ürüne gömecekseniz.
