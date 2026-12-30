# atlas — Claude Code içinde kodun ve değişikliklerin etkileşimli haritası

**Repo:** https://github.com/papapitufo/atlas · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Atlas, bir kod tabanını açılıp kapanan kutular hâlinde gösteren Claude Code eklentisidir. `/atlas` çalışınca Claude dosyaları yaptıkları işe göre gruplar; araç gerçek içe aktarmaları, veritabanı tablolarını ve Git geçmişini ekler. Zaman çizelgesinden bir commit veya Claude turu seçip değişen bölümleri görebilirsin. `/flow` komutu ise tek bir isteğin kod içindeki yolunu adım adım çizer.

İki temel komut farklı soru sorar. `/atlas` "bu proje hangi parçalardan oluşuyor?" sorusunu haritalar. `/flow` ise "gerçek bir ödeme isteği baştan sona ne yapıyor?" diye tek yolu izler. Her kutu yalnız klasör adı değil, yaptığı işle açıklanmaya çalışılır. İstersen kutudan dosyaya, oradan değişen satıra kadar inebilirsin.

Zaman çizgisinde iki tür kayıt vardır: normal Git commit'leri ve Claude ile yapılan turlar. İkincisi henüz commit olmadığı için geleneksel tarih görünümünde kaybolabilecek işi de gösterir. Bu bilgi özel depoda kalır, ama yayımlanmış sayfanın içine kod parçaları girebilir.

## Kullanım alanları
- Yeni bir projenin yapısını hızlı kavramak.
- Ödeme isteğinin veritabanına nasıl ulaştığını izlemek.
- Claude'un son turda değiştirdiği bölümleri incelemek.
- Bir tablonun hangi dosyalarda kullanıldığını bulmak.
- Yeni ekip üyesine ana iş akışını anlatmak.
- Kod gözden geçirirken "bu tabloyu kim değiştiriyor?" sorusunu yanıtlamak.
- Yeni ekip üyesine giriş, ödeme ve hata yolunu sırayla göstermek.
- Yeni dış servis bağlantısının hangi değişiklikle geldiğini bulmak.

## Avantajlar
- **Yerinde açılır:** sayfa değiştirmeden uygulamadan dosyaya inersin.
- **Anlam ve olgu birlikte:** Claude grupları adlandırır, bağlantılar koddan çıkarılır.
- **Değişiklik zaman çizelgesi:** henüz commit edilmemiş Claude işleri de görünür.
- **Veritabanı desteği:** SQL, Prisma, Drizzle, JPA ve başka şemaları okuyabilir.
- **Yerel kip var** ve MIT lisanslı.
- **Veritabanı yalnız isim değil:** kolon, anahtar ve hangi kodun tabloyu kullandığı gösterilebiliyor. Bir göçün etkisini ararken salt klasör haritasından daha değerli.
- **Eski ile yeni aynı zaman çizgisinde:** birkaç commit seçerek eklenen ve kalkan bağları görebiliyorsun; tek son fotoğrafa mahkûm değilsin.
- **Soru sınırlandırılmış:** kutunun altındaki kodun yaklaşık 60 KB'lık bölümü inceleniyor, bilinen gizli değerler maskeleniyor. Bütün depo her soruda modele gitmiyor.
- **Yerel sayfa canlı yenileniyor:** `/atlas live` dosya veya Claude turu değişince haritayı kendi bilgisayarında yeniden kuruyor.
- **Çizim yerin korunuyor:** kutuları sürükleyip kendi düzenini kurabiliyorsun. Harita yenilense de aynı görünümü geri getirmesi, büyük projede her seferinde yeniden yön bulmayı azaltıyor.

## Dezavantajlar
- **Varsayılan sayfa yerel değildir:** `/atlas`, özel Claude artifact'i yayımlar. Bu kopyada kod parçaları, farklar ve istemlerin bulunur.
- **Paylaşım genişletir:** sayfayı açabilen herkes gömülü kodu okuyabilir; yalnız `--no-source` bunu dışarıda bırakır.
- **Dinamik bağlantılar kaçabilir:** çalışma anında kurulan SQL veya çağrılar oklarda görünmeyebilir.
- **Gruplama yorumdur:** Claude'un verdiği ad ve sınırlar gerçek ekip mimarisinden farklı olabilir.
- **PHP desteği eksik:** `use` bağlantıları için istek açık ([#41](https://github.com/papapitufo/atlas/issues/41)).
- **Claude Code'a bağlı;** ilk büyük harita token harcar.
- **Maskelenmiş değer yüzde yüz güven değildir:** özel müşteri adı veya iş mantığı kod parçasında kalabilir. Yayın kopyasını açmadan "güvenli" sayma.
- **Dinamik isimlerde yanlış bağ kurulabilir:** çalışma anında seçilen tablo ve servis, statik okumada başka yerden geliyormuş gibi görünür.
- **Bakımı yazan kişiye bağlı kalabilir:** gruplama yanlışsa elle düzeltmek gerekir; hızla değişen projede eski harita, hiç harita olmamasından daha yanıltıcı olabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.027** · Fork: **81** · Açık issue/PR: **1** · Son commit: [2026-12-29](https://github.com/papapitufo/atlas/commit/1ce5a93397afa7cbc0e16fb5a76f91fa5e780019) · Son sürüm: [v0.9.1](https://github.com/papapitufo/atlas/releases/tag/v0.9.1) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/papapitufo/atlas)
- Değerlendirme (2026-12-30): **aktif** — 7 Aralık 2026'da açıldı, 0.9.1'e geldi ve tek açık kaydı var. Belgeler incelendi, harita üretilmedi.

## Best practices
- **Senaryo:** Özel depo → **Nasıl kullanılır:** İlk komut olarak `/atlas local` kullan veya `.atlas/model.json` içinde `"publish": false` ayarla.
- **Senaryo:** Paylaşım → **Nasıl kullanılır:** `--no-source` ile üret, sayfada istem ve fark kalıp kalmadığını açıp kontrol et.
- **Senaryo:** Kod inceleme → **Nasıl kullanılır:** Değişen kutudan başla, sonra gerçek farkı ve testi oku; oku tek başına kanıt sayma.
- **Senaryo:** Akış anlatmak → **Nasıl kullanılır:** `/flow` için gerçek kişisel veri yerine test örneği ver.
- **Senaryo:** İlk harita → **Nasıl kullanılır:** Kod tabanını ortak ekipte yayımlamadan önce `/atlas local` çalıştır. Kişisel klasör, müşteri verisi ve gizli iş akışının görünüp görünmediğini kontrol et.
- **Senaryo:** Yeni özellik → **Nasıl kullanılır:** Koda dokunmadan `/flow` ile bir başarılı ve bir reddedilen isteği çiz. Hangi testlerin iki yolu kapsadığını haritanın yanına yaz.
- **Senaryo:** PR incelemesi → **Nasıl kullanılır:** Haritada değişen kutuyu seç, sonra gerçek farkı ve veritabanı göçünü aç. Bir okun var olması isteğin çalıştığını kanıtlamaz.
- **Senaryo:** Paylaşım hazırlığı → **Nasıl kullanılır:** `--no-source` ile üretilmiş kopyada da istem ve değişiklik satırlarını ara. Sayfayı başka hesaptan açıp gerçekten görünenleri kontrol et.
- **Senaryo:** Yenileme düzeni → **Nasıl kullanılır:** Büyük birleştirme sonrası haritayı yeniden üret. İki hafta eski modele yeni ekip kararı bağlama; sayfanın hangi commit'e ait olduğunu not et.
- **Senaryo:** İnceleme sorusu → **Nasıl kullanılır:** Kutuya yalnız "bunu açıkla" deme. "Bu akışta ödeme başarısız olursa hangi kayıt geri alınır?" gibi yanıtı test edilebilecek bir soru sor.

## Alternatifler
- **owlr-ai** — Ajanı editörde canlı izlemek ve farklı ajan kullanmak istiyorsan.
- **Mermaid** — Küçük ve elle bakımı yapılan bir şema yetiyorsa.
- **OpenTelemetry** — Üretimde gerçekten hangi çağrıların yapıldığını ölçmek istiyorsan.
- **Sourcegraph** — Claude'a bağlı olmadan büyük depoda sembol ve çağrı aramak istiyorsan.
- **dependency-cruiser** — JavaScript bağımlılıklarını kural ve grafikle otomatik denetleyeceksen.

## Karar özeti
- ✅ **Kullan:** Claude Code kullanıyor, büyük projeyi ve son değişikliklerini haritada incelemek istiyorsan.
- ❌ **Kullanma:** Kodun hiçbir bölümünün yayımlanan sayfaya girmemesi gerekiyor ama yerel ayarı zorunlu tutamıyorsan.
