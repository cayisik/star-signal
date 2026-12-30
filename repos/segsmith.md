# segsmith — Fotoğraf klasörlerini metinle yerel olarak etiketleyen araç

**Repo:** https://github.com/savefimvasil/segsmith · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
segsmith, fotoğraf klasöründeki nesneleri yazıyla tarif ederek etiketler. "Koltuk, halı, lamba" dersin; SAM 3 bunların sınırını bulur, OneFormer uygun sınıflarda sonucu ikinci kez kontrol eder. PNG, COCO, YOLO ve Label Studio dosyaları üretir.

Etiketleme, bir görüntü modeline "bu pikseller koltuk, bunlar halı" diye örnek göstermektir. Elle yapıldığında her nesnenin çevresini tek tek çizmen gerekir. segsmith ilk çizimi hazırlar ve sana düzeltme işi bırakır. `|` işaretiyle aynı sınıfa birkaç ad verebilirsin; örneğin `floor|carpet`, duvardan duvara halının zemin sayılmasına yardım eder.

İki modelin anlaşamadığı pikseller `ignore`, yani "eğitimde dikkate alma" diye işaretlenir. Belgedeki 30 oda fotoğrafında bu alan ortalama yüzde 11'dir; tek fotoğrafta yüzde 2 ile 34 arasında değişir. Boş kalan yer, programın çalışmadığını değil, emin olmadığı sonucu sakladığını gösterir.

İlk çalıştırmada yaklaşık 4 GB model iner. Bunun 3,4 GB'ı SAM 3, 0,4 GB'ı alan hesabındaki MoGe-2, 0,2 GB'ı ise OneFormer içindir. M4 bilgisayarda oda ayarı fotoğraf başına 6,8 saniye, `--half` ile 5,8 saniye ölçülmüş. Bin fotoğraf yine bir saatten uzun sürer; bu nedenle küçük örnekle başlamak zaman kazandırır.

## Kullanım alanları
- Görüntü modeli için ilk etiketleri hazırlamak.
- Odadaki mobilya ve yüzeyleri ayırmak.
- Label Studio'ya ön etiket göndermek.
- Eski fotoğraf arşivini sınıflandırmak.
- Oda fotoğrafındaki zemin ve duvar alanını yaklaşık hesaplamak.
- Aynı klasörü COCO ve YOLO biçiminde kaydetmek.
- Bulanık veya bozuk fotoğraflarla dolu klasörü önceden ayıklamak.

## Avantajlar
- **Fotoğraf yerelde kalır:** görüntü ve etiketler buluta gönderilmiyor.
- **Kaldığı yerden sürer:** kesilen işi aynı komutla devam ettirebiliyorsun.
- **Kötü sonuç önce gelir:** `segsmith review` düşük güvenli fotoğrafları başa koyuyor.
- **Belirsiz bölgeyi ayırır:** iki model uyuşmazsa piksel kesin etiket yerine `ignore` oluyor.
- **Klavye ile kontrol yapılabiliyor:** inceleme sayfasında en şüpheli sonuçtan başlayıp kabul, ret veya düzeltme seçebiliyorsun.
- **Sınıf eşleşmesi önceden görülüyor:** `segsmith classes`, görüntüyü işlemeden yazdığın sözcüklerin nasıl yorumlanacağını gösteriyor.
- **Tek bozuk dosya işi durdurmuyor:** sorunlu fotoğraf atlanıyor ve modeller klasör boyunca bir kez yükleniyor.
- **Kart yoksa deneme yolu var:** Colab defteriyle küçük örnek yapılabiliyor. Bu yolda fotoğrafın kendi bilgisayarından çıktığını unutma.

## Dezavantajlar
- **Model izni gerekir:** SAM 3 için Meta formu ve Hugging Face girişi şart; onay gecikebilir.
- **MIT modeli kapsamaz:** SAM ağırlıklarının ayrı lisansını okumalısın.
- **İkinci kontrol her sınıfta yok:** OneFormer yalnız ADE20K karşılığı bulunan nesneleri denetliyor.
- **Bellek ister:** M4 ölçümünde oda ön ayarı 9,4 GB'a, `--half` ile 5,9 GB'a çıkmış.
- **İşlemciyle yavaştır:** belgede 1.000 fotoğraf için yaklaşık 10 saat yazıyor; CUDA ölçümü verilmemiş.
- **Deneme sayısı küçük:** geliştirici onlarca fotoğrafla M4 üzerinde sınamış; binlerce fotoğraf, Windows ve CUDA için sonuç vermiyor.
- **Alan ölçüsü kesin değildir:** tek fotoğraftan hesaplanan metrekare, derinlik hatası büyüdükçe daha çok sapar ve mobilyanın arkasını göremez.
- **Yansıma ve ince nesne zordur:** cam, sandalye ayağı ve kalabalık raflarda elle düzeltme payı ayırmalısın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **134** · Fork: **1** · Açık issue/PR: **1** · Son commit: [2026-12-16](https://github.com/savefimvasil/segsmith/commit/fa482e616f1479f76790be11a86534cb64af97f7) · Son sürüm: [v0.1.0](https://github.com/savefimvasil/segsmith/releases/tag/v0.1.0) (2026-12-15) · Son push: 2026-12-16 · Arşiv: hayır · [GitHub](https://github.com/savefimvasil/segsmith)
- Değerlendirme (2026-12-30): **durgun** — v0.1.0 yayımlanmış, son değişiklik 16 Aralık 2026'da. Açık kayıt yok. Belgeler incelendi, fotoğraf etiketlenmedi.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** On fotoğrafta `sofa|couch, rug, lamp` gibi eş anlamlı İngilizce sınıflar dene.
- **Senaryo:** Büyük klasör → **Nasıl kullanılır:** `--half` ile küçük bir örnekte bellek ölç, sonra bütün klasörü başlat.
- **Senaryo:** Eğitim verisi → **Nasıl kullanılır:** En düşük güvenli sonuçları ve rastgele 50 fotoğrafı elle kontrol et.
- **Senaryo:** Erişim → **Nasıl kullanılır:** İşe başlamadan `segsmith check` çalıştır. Model izni gelmemişse bütün klasörü hazırlayıp son dakikada beklemezsin.
- **Senaryo:** Sınıf adları → **Nasıl kullanılır:** "Door" sözcüğünün dolap kapağını da seçebildiğini unutma. Beş fotoğrafta sınıf sınırını yazılı bir örnekle belirle.
- **Senaryo:** Eğitim → **Nasıl kullanılır:** `ignore` alanını arka plan sınıfına çevirme. Eğitim aracında bu piksellerin hata hesabına girmediğini kontrol et.
- **Senaryo:** Ayrım → **Nasıl kullanılır:** Aynı odanın fotoğraflarını eğitim ve test arasında bölme. Benzer kareler iki tarafta olursa modelin başarısı fazla iyi görünür.
- **Senaryo:** Ölçü → **Nasıl kullanılır:** Zemin alanını şerit metreyle ölçtüğün üç odada karşılaştır. Fark büyükse sonucu teklif veya malzeme hesabında kullanma.
- **Senaryo:** Lisans → **Nasıl kullanılır:** SAM lisansının izin verdiği kullanımı kontrol et ve kabul tarihini projede not et. Kod lisansının MIT olması bu adımın yerine geçmez.
- **Senaryo:** Bozuk klasör → **Nasıl kullanılır:** Önce `segsmith clean` yolunu kopya klasörde dene. Hangi fotoğrafın ayrıldığını kontrol etmeden özgün arşivi düzenleme.
- **Senaryo:** Biçim → **Nasıl kullanılır:** Eğitim programının istediği tek çıktıyı seç. Hem COCO hem YOLO dosyası varsa sonradan elle düzeltmeyi yalnız birinde yapıp diğerini eski bırakma.
- **Senaryo:** Benzer sınıf → **Nasıl kullanılır:** "Lamp" sözcüğünün avize ve aplikleri de kabul ettiğini bil. Bunları ayrı sınıf istiyorsan önce eşleşmeyi değiştir, sonra toplu işi başlat.

## Alternatifler
- **Label Studio** — Birkaç kişi etiketleri baştan veya elle düzeltecekse.
- **CVAT** — Ayrıntılı çokgen ve video etiketleme gerekiyorsa.
- **Autodistill** — Farklı temel modellerle otomatik etiketleme denemek istiyorsan.
- **Roboflow Annotate** — Bulutta ekip işi ve veri sürümleri istiyorsan.
- **labelme** — Az sayıda fotoğrafı bilgisayarında elle çizmek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Fotoğrafları dışarı göndermeden ilk etiketleri çıkarıp sonucu elle denetleyeceksen.
- ❌ **Kullanma:** Model erişimin yoksa veya insan kontrolü olmadan kesin eğitim verisi bekliyorsan.
