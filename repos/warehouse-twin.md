# Warehouse Twin — Depo kayıtlarını üç boyutlu oynatan simülasyon altyapısı

**Repo:** https://github.com/crateosai/warehouse-twin · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
warehouse-twin, depodaki ürün ve araç hareketlerini 3B planda yeniden oynatan web uygulamasıdır. CSV, XLSX veya EPCIS kayıtlarını okur. Geçmişte ne olduğunu göstermeye yarar; canlı takip için ayrıca sürekli veri bağlantısı kurman gerekir.

Bir depo kaydı çoğu zaman yalnız "12.04'te B-07 gözünden iki ürün alındı" der. Çalışanın hangi yoldan geldiğini söylemez. Warehouse Twin bunu saklamadan gösterir: ölçülen toplama noktası ile tahmin edilen yürüyüş çizgisi ayrı etiket alır. Canlandırmanın akıcı olması, arada görünmeyen hareketin ölçüldüğü anlamına gelmez.

Dört örnek farklı iş düzenini anlatır. Birinde kamyon ve sevkiyat, başkasında robot yardımıyla toplama, diğerinde raf mekiği izlenir. Kendi depon için kat planı, bir vardiyalık olay ve mümkünse göz ile ürün listesini hazırlarsın. Ajan sorular sorup kullanıma hazır üç dosya oluşturabilir.

Yeni depo oluşturma ekranı PDF, PNG veya JPG kat planından başlayabilir; elinde yalnız hareket dökümü varsa oradan da ilerlenir. Rehberdeki "Show me" adımı ekranda yerini gösterir, "Copy for my agent" ise aynı işi ajana verilecek metne çevirir. Böylece yazılım bilmeyen depo sorumlusu ile dosyaları hazırlayan kişi aynı adımlardan konuşabilir.

## Kullanım alanları
- Depodaki yoğun geçişleri görmek.
- Ürünün hangi noktalardan geçtiğini incelemek.
- Raf düzeni değişikliğini tartışmak.
- Örnek veriyle dijital ikiz sunumu yapmak.
- Yeni çalışana sipariş toplama yolunu güvenli bir ekranda anlatmak.
- Robot ve arabalı toplama düzenini aynı sentetik siparişte kıyaslamak.
- Kayıtlardaki eksik saat veya olanaksız stok hareketini bulmak.

## Avantajlar
- **Tanıdık dosyalar:** CSV ve Excel ile başlanabiliyor.
- **Tahmin gizlenmiyor:** kaydı olmayan güzergâh ayrı etiketleniyor.
- **EPCIS desteği:** tedarik zincirinde kullanılan olay kayıtları okunuyor.
- **Açık lisans:** Apache-2.0 ticari uyarlamaya da izin veriyor.
- **Örnek veriyi elle sınayabiliyorsun:** dört toplama hareketinin stok sonucu yazılı. B-07'den iki ürün alınca 16 kalması beklenen kontrol noktası.
- **Yardım eksik kaynağı soruyor:** ajan becerisi dosyaları tek tek isteyip varsayım yerine boş alanı belirtmeye yöneltiyor.
- **Depo görüntüsü tarayıcıda kalabiliyor:** eklenen tekrarlar aynı bilgisayarda saklanıyor; istenirse ZIP olarak alınıyor.
- **İndirme doğrulanıyor:** iki hazır paketin yanında SHA-256 dosyası bulunuyor. Yanlış veya yarım arşiv daha erken ayrılabilir.

## Dezavantajlar
- **Geliştirici ön izlemesi:** canlı depo operasyonuna hazır ürün gibi sunulmuyor.
- **Bütün demo verisi yapay:** gerçek depoda kazanç gösteren bir örnek yok.
- **Tahmini yol kanıt değildir:** çalışanın veya aracın gerçekten nereden geçtiğini kanıtlamaz.
- **Canlı takip bağlantısı hazır değil:** okuyucu, araç veya depo sisteminden akışı sen sağlarsın.
- **Ekran kartı gerekir:** WebGL 2 bulunmayan eski cihazda çalışmaz.
- **Canlı gibi görünen demo da sentetik olabilir:** robotun rahat dönmesi ve taşımanın hızlı olması gerçek depoda aynı kapasiteyi göstermez.
- **Dosya gizliliği kolay unutulur:** SKU, çalışan, saat ve kat planı birleşince müşterinin iş düzeni ortaya çıkabilir. Paylaşılan ZIP bütün seçili dosyaları taşır.
- **Kat planı ölçekli olmayabilir:** çizim ile gerçek raf arasında bir metre fark, güzel canlandırmada fark edilmeden yanlış yol hesabına yol açar.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **161** · Fork: **37** · Açık issue/PR: **1** · Son commit: [2026-12-18](https://github.com/crateosai/warehouse-twin/commit/a1ead1f3d9bf1d86a2775005a76aabee40bd2d85) · Son sürüm: [v0.1.3](https://github.com/crateosai/warehouse-twin/releases/tag/v0.1.3) (2026-12-16) · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/crateosai/warehouse-twin)
- Değerlendirme (2026-12-30): **etkin** — v0.1.3 yayımlanmış, son değişiklik 18 Aralık 2026'da. Belgeler incelendi, gerçek veriyle çalıştırılmadı.

## Best practices
- **Senaryo:** Veri denemesi → **Nasıl kullanılır:** Bir günlük, kişisel bilgisi silinmiş CSV ile saat ve konumları karşılaştır.
- **Senaryo:** Yoğunluk → **Nasıl kullanılır:** Yalnız kayıtlı geçişleri say; tahmini yolları ayrı tut.
- **Senaryo:** Düzen kararı → **Nasıl kullanılır:** 3B görüntüyü sahadaki ölçüm ve çalışan görüşüyle doğrula.
- **Senaryo:** Örnek denetim → **Nasıl kullanılır:** Önce README'deki dört kaydı içeri al. B-07 stokunun 16 kaldığını görmeden kendi dosyana geçme.
- **Senaryo:** Tek vardiya → **Nasıl kullanılır:** Bir günün 50 hareketini seç, zaman dilimini yaz ve isimleri rastgele numarayla değiştir. Aynı saatte iki olanaksız konum varsa kaydı ayır.
- **Senaryo:** Yol karşılaştırma → **Nasıl kullanılır:** Gerçek bir çalışanla iki rotayı sahada yürü. Sistemdeki tahmini mesafeyi metreyle karşılaştır, yalnız ekran renklerine göre raf taşıma.
- **Senaryo:** Kaynak ayrımı → **Nasıl kullanılır:** Raporda "ölçüldü", "kayıttan geldi" ve "tahmin" için ayrı sütun kullan. Müşteriye canlandırmayı kanıt gibi gösterme.
- **Senaryo:** Canlı bağlantı → **Nasıl kullanılır:** Eski kayıtta doğru çalışmadan yeni veri akışı ekleme. Bağlantı durunca son bilinen saati görünür yaz, eski konumu canlı sanma.
- **Senaryo:** ZIP paylaşma → **Nasıl kullanılır:** Ajana vermeden önce içindeki dosya listesini oku. Çalışan adı, müşteri siparişi ve özel fotoğrafı ayrı klasöre taşı.
- **Senaryo:** Yerel açılış → **Nasıl kullanılır:** Klasörü `python3 -m http.server 8080 --bind 127.0.0.1` ile aç. `127.0.0.1` kısmını çıkarma; aynı ağdaki başka bilgisayarın depo ekranına ulaşmasını istemeyebilirsin.
- **Senaryo:** Geliştirme → **Nasıl kullanılır:** Kodu değiştireceksen Node.js 22.18 veya yenisi ile Python 3.11 hazırla. Yalnız hazır örneği izlemek için önce bütün geliştirme araçlarını kurmaya çalışma.
- **Senaryo:** Yedek → **Nasıl kullanılır:** Tarayıcıda saklanan tekrarı yalnız orada bırakma. Tarayıcı verisini temizlemeden önce ZIP al ve başka profilde açıldığını kontrol et.

## Alternatifler
- **FlexSim** — Gelecekteki yerleşim ve iş yükünü simüle edeceksen.
- **Grafana** — 3B plan olmadan canlı ölçü ve uyarı yeterliyse.
- **Excel ısı haritası** — Küçük depoda tek seferlik yoğunluk analizi yapacaksan.
- **AnyLogic** — Trafik, robot ve sipariş yoğunluğunu gelecekteki senaryoda modellemek istiyorsan.
- **ThingsBoard** — 3B oynatma yerine canlı depo aygıtlarını panelde görmek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Hareket kayıtların var ve geçmiş akışı 3B plan üzerinde açıklamak istiyorsan.
- ❌ **Kullanma:** Hazır canlı takip, kanıtlanmış verim artışı veya kritik depo kontrolü gerekiyorsa.
