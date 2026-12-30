# blender-anything — Telefon videosundan ölçekli Blender sahnesi kuran ajan becerisi

**Repo:** https://github.com/TiElixir/blender-anything · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
blender-anything, telefonla çektiğin gerçek bir mekânı Blender sahnesine dönüştüren bir ajan becerisidir. Ajan karelerde köşe ve çizgileri işaretler; betikler kameranın yolunu, duvarları ve nesne ölçülerini hesaplar. Bilinen tek bir uzunlukla sahne metreye çevrilir. Sonuçta düzenlenebilir geometri ve her nesnenin ölçülmüş mü yoksa tahmin mi olduğunu gösteren bir liste alırsın.

Çalışma yalnız görüntü üretmek değildir: kamera yolu, duvar, zemin ve nesneler aynı geometri çözümünde birbirine bağlanır. Bir karo, tuğla veya kapı ölçüsü verirsen sonuç metre olur; vermezsen oranlar doğru görünse bile gerçek boyut bilinmez. LiDAR ve robot süpürge haritası ikinci bir kontrol kaynağıdır. Terminal istemeyenler için Halfdesk'in ayrı bir masaüstü uygulaması var, ama bu uygulamayı aynı ekip sürdürmüyor.

Bu nedenle sonucu, estetik bir çizimden çok kontrollü bir ölçüm denemesi gibi okumak gerekir. Hangi yüzeyin gerçekten görüldüğü ve hangi arka yüzün tahmin edildiği teslim listesinde saklı kalmamalıdır.

## Kullanım alanları
- Taşınmadan önce odada mobilya yerleşimi denemek.
- Film çekim yerini önceden modellemek.
- Telefon görüntüsüne sanal nesne eklemek.
- Robot süpürge haritasıyla oda planını karşılaştırmak.
- Dükkân, cephe veya avluyu yaklaşık ölçüyle belgelemek.
- Kiralık evin yerleşimini uzaktaki mimarla paylaşmak.
- Bir eğitimde kamera hareketi, odak ve ışık çözümünü somut göstermek.

## Avantajlar
- **Belirsizliği gösteriyor:** nesneler ölçülen, hesaplanan ve tahmin edilen olarak ayrılıyor.
- **Düzenlenebilir sonuç:** tek parça tarama yüzeyi yerine Blender nesneleri oluşuyor.
- **Işığı da eşliyor:** telefonun değişen pozlaması ve mercek parlaması hesaba katılıyor.
- **Ek kaynak kullanabilir:** LiDAR, RealityScan ve robot süpürge planı kontrol için verilebiliyor.
- **Betikler ajansız da çalışır** ve MIT lisanslı.
- **Robot haritası sınavı ilginç:** örnek odada duvar eğimi iki kaynaktan 19 ve 18 derece çıkmış; tek görüntüye güvenilmiyor.
- **Örnek avlu hazır:** kendi mahrem görüntünü vermeden önce depodaki kliple bütün akışı deneyebiliyorsun.
- **Python ortamı ayrı:** paketler proje içindeki `.venv` klasörüne kuruluyor, bilgisayardaki diğer işler karışmıyor.
- **Tarama karşılaştırması dürüst:** iPad LiDAR'da tipik uzaklık hatası 2,2 cm, ölçümlerin %95'i 5 cm içinde bildiriliyor.
- **Ajan ile hesap betikleri ayrılmış:** tekrar eden geometri çözümü yerel Python programında yürüyor. Ajanın görevi noktayı bulmak ve sonucu gözden geçirmek; bütün uzunluğu sözle uydurmak değil.

## Dezavantajlar
- **Tek tuşluk değil:** ayrıntılı oda bir saatten uzun sürebilir; ajan defalarca işaretleyip düzeltir.
- **Gerçek çekimde hata artar:** kontrollü örneklerde konum hatası 0,8-1,6 cm. Gerçek bir odada ölçüler, elle ayarlanan çözüme yaklaşık %5 yakın.
- **Bazı mekânlar uygun değil:** ayna, cam, su, ağaç ve kalabalık kötü sonuç veriyor.
- **Yanlış referans her şeyi bozar:** kapı veya karo ölçüsü hatalıysa bütün sahne ölçeği kayar.
- **Kareler sağlayıcıya gider:** ajan görüntüleri inceler; betikler yerel olsa da mahremiyet tam yerel değildir.
- **Yalnız Claude Code'da denenmiş;** Blender 5, ffmpeg ve Python 3.10+ gerekiyor.
- **Telefon LiDAR'ı tam denenmemiş:** iPhone ve üçüncü taraf uygulama çıktıları için sonuç verilmiyor; iPad ölçümünü aynen kabul etme.
- **Parlak banyo zor:** RealityScan örneği karelerin yalnız üçte birini yerleştirebilmiş; cam ve ayna fazlaysa farklı çekim gerekir.
- **Harita eşyayı duvar sanabilir:** robotun giremediği dolap kenarı oda sınırı gibi görünür; planı doğrudan gerçek kabul etme.
- **Bozulma düzeltmesi hâlâ bekliyor:** görüntü kenarına yakın ölçümlerde mercek dönüşümünü iyileştiren PR #19 birleşmemiş. Önemli köşeleri karenin tam ucuna yerleştirmemek gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.831** · Fork: **241** · Açık issue/PR: **2** · Son commit: [2026-12-26](https://github.com/TiElixir/blender-anything/commit/04adc9f1490c1af231711d3dea0bd6f707900f00) · Son sürüm: yok · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/TiElixir/blender-anything)
- Değerlendirme (2026-12-30): **genç** — 16 Aralık 2026'da açıldı, son değişiklik 26 Aralık. Kenar bozulması ve PLY okuma düzeltmeleri PR olarak bekliyor. Belgeler incelendi, sahne üretilmedi.

## Best practices
- **Senaryo:** Çekim → **Nasıl kullanılır:** Yerinde dönmek yerine yavaşça yürü, zemini ve ölçüsü bilinen nesneyi göster, başladığın yerde bitir.
- **Senaryo:** Ölçek → **Nasıl kullanılır:** Karo ölçüsüyle kur, sonra kullanmadığın ikinci bir duvarı metreyle kontrol et.
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Repodaki avlu videosuyla başla; gerçek odanın uzun işlemine sonra geç.
- **Senaryo:** Mahremiyet → **Nasıl kullanılır:** Belge, fotoğraf ve insan yüzlerini çekimden önce kaldır.
- **Senaryo:** Çekim hazırlığı → **Nasıl kullanılır:** Aynı ışıkta, otomatik lensi değiştirmeden yürüyerek çek; bulanık ve yansımalı bölümleri baştan yenile.
- **Senaryo:** Mobilya denemesi → **Nasıl kullanılır:** Yerleştirmeden önce kapı açıklığı ve iki uzak duvarı metreyle ölç; modele göre sipariş verip hata payını unutma.
- **Senaryo:** Teslim → **Nasıl kullanılır:** `.blend` yanında ölçüm listesini ve tahmin edilen nesneleri gönder; karşı tarafın bütün yüzeyleri kesin sanmasını önle.
- **Senaryo:** Doğruluk raporu → **Nasıl kullanılır:** Kurulumda kullandığın karo dışında üç bağımsız uzunluk seç. Her birinin metre ve yüzde farkını yaz; yalnız ortalamayı söyleyip en büyük hatayı saklama.
- **Senaryo:** Büyük mekân → **Nasıl kullanılır:** Avluyu kısa bölümlere ayır, her çekimde ortak sabit nesneler bırak ve ilk iki bölüm uyuşmadan geri kalanını işleme.

## Alternatifler
- **RealityScan** — Çok fotoğrafla gerçek yüzey ağı istiyorsan.
- **Gaussian splatting** — Düzenlenebilir geometri yerine gerçekçi gezinme yetiyorsa.
- **Sweet Home 3D** — Planı elle ölçüp hızlıca döşemek istiyorsan.
- **Polycam** — Telefon LiDAR'ıyla hızlı tarama ve paylaşma, betikten daha önemliyse.
- **COLMAP** — Kamera ve nokta bulutunu açık araçla çözmek, Blender nesnelerini kendin yapmak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Oda veya cepheyi düzenlenebilir Blender modeline çevirmek ve ölçü hatasını görmek istiyorsan.
- ❌ **Kullanma:** İmalat ölçüsü, tek tıkla sonuç veya ağaçlı ve yansımalı mekân gerekiyorsa.
