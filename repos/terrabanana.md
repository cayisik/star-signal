# terrabanana — renkli eskizlerden üç boyutlu arazi üretimi

**Repo:** https://github.com/xikhar/terrabanana · **Dil:** JavaScript · **Lisans:** Belirtilmemiş — depoda ana lisans dosyası yok

## Ne işe yarar?
Terrabanana, renkle çizdiğin haritadan 3B arazi taslağı çıkaran tarayıcı uygulamasıdır. Beyazı kar, griyi kaya, maviyi su gibi kullanırsın. fal üzerinden uydu görünümü, derinlik, yüzey yönü ve su haritası üretilir; tarayıcı bunları yükseklik ve erozyonla birleştirir. Dört hazır arazi API anahtarı olmadan açılır.

Çizimde her düz rengin bir anlamı vardır: kaya, kar, orman veya su. Üret tuşu dört uzak çağrı başlatır. İlk çağrı krokiyi yukarıdan görünen fotoğrafa çevirir; diğerleri uzaklık, yüzey yönü ve su bölgesini çıkarır. Bundan sonraki yükseklik birleştirme, erozyon ve üç boyutlu görüntü tarayıcıda yapılır.

Derinlik büyük dağın biçimini, normal harita ise küçük çıkıntıyı taşır. Damlaların toprağı aşındırdığı hesap, nehir yatağına benzer izler ekler. Sonuç doğal görünebilir ama gerçek bir yerin ölçülmüş yüksekliği değildir. Oyunda dağın kaç metre olacağını sen belirlemelisin.

## Kullanım alanları
- Oyun adası veya bölüm fikri hazırlamak.
- Farklı dağ ve kıyı düzenlerini denemek.
- Yükseklik haritasını oyun motoruna taşımak.
- Erozyonun taslakta etkisini görmek.
- Çocuğun çizdiği adayı üç boyutlu maketle anlatmak.
- Bölüm tasarımcısına kaba yol, göl ve sığınak yerini göstermek.
- Yükseklik ile normal haritanın nasıl birleştiğini öğretmek.

## Avantajlar
- **Boyayarak başlanır:** karmaşık arazi ayarı bilmek gerekmiyor.
- **Hazır örnekler anahtarsız** açılıyor.
- **Kullanışlı çıktı:** GLB, 16 bit yükseklik ve malzeme maskeleri alınabiliyor.
- **Projeler tarayıcıda saklanıyor;** ayrı uygulama sunucusu yok.
- **Dışa aktarma üretime yakın:** 16 bit yükseklik, `.r16`, renk, aşınma ve akış maskeleri aynı pakette alınabiliyor. Yalnız ekran görüntüsüyle kalmıyorsun.
- **Ağır hesap arayüzden ayrı:** işlem Web Worker içinde yürüdüğü için sayfa tamamen kilitlenmeden sürmeyi hedefliyor.
- **Malzeme kuralı görülebiliyor:** eğim ve yüksekliğe göre altı zemin türü yerleştiriliyor; hangi bölümün neden kaya olduğunu kodda bulabilirsin.
- **Kaynak bölümlere ayrılmış:** boyama, üretim, matematik, saklama ve dışa aktarma klasörleri ayrı. Bir geliştirici yalnız erozyon kısmını öğrenmek için bütün arayüzü çözmek zorunda değil.

## Dezavantajlar
- **Lisans belirtilmemiş:** kaynağı kopyalama ve ticari kullanım iznini varsayma.
- **Yeni arazi dört dış çağrı yapar;** fal anahtarı ve ücret gerekir, çizim fal'a gider.
- **Gerçek harita değildir:** yükseklik ve nehirler yapay tahmindir.
- **Tarayıcı verisi silinirse proje kaybolabilir;** çıktıyı düzenli dışa aktar.
- **Bakım tek günlük:** 10 Aralık'tan beri değişmemiş ve sürüm yok.
- **Anahtar tarayıcıda duruyor:** yalnız fal'a gönderildiği belirtilse de paylaşılan bilgisayarda kalan yerel kayıt ücretli hesabını açabilir.
- **Aynı kroki aynı araziyi garanti etmez:** görüntü modeli değişirse kıyı, renk ve küçük dağlar da değişebilir. Beğendiğin sonucu hemen dışa al.
- **Yukarı bakış her biçimi göstermez:** mağara, taş kemer ve sarkan uçurum tek yükseklik haritasında anlatılamaz.
- **Kod izni belirsizken içerik izni de ayrıdır:** fal çıktısını kullanabilmen, lisanssız uygulama kodunu ürüne koyabileceğin anlamına gelmez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **208** · Fork: **20** · Açık issue/PR: **1** · Son commit: [2026-12-10](https://github.com/xikhar/terrabanana/commit/baceade1312bd01b35d8603d64c758dc02891444) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/xikhar/terrabanana)
- Değerlendirme (2026-12-30): **durgun demo** — 10 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler incelendi, yeni arazi üretilmedi.

## Best practices
- **Senaryo:** Ücretsiz bakış → **Nasıl kullanılır:** Önce dört örnekte GLB ve yükseklik çıktısını hedef programda aç.
- **Senaryo:** Kendi haritan → **Nasıl kullanılır:** Geniş renk alanları kullan, denizi ve ana dağları netleştirmeden küçük ayrıntı çizme.
- **Senaryo:** Oyun aktarımı → **Nasıl kullanılır:** Karakter boyuyla ölçeği ayarla, su çizgisi ve yürünebilir eğimi motorda düzelt.
- **Senaryo:** Kroki → **Nasıl kullanılır:** Üç büyük alanla başla: deniz, düzlük ve ana dağ. Küçük yolları model çağrısından sonra oyun düzenleyicisinde çiz.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Dört çağrının güncel ücretini fal sayfasında topla. Beş deneme için sınır koy ve başarısız üretimin de ücretlendirilip ücretlendirilmediğini kontrol et.
- **Senaryo:** Yükseklik → **Nasıl kullanılır:** 16 bit dosyayı motora 1.000 metre diye körlemesine alma. Oyuncu boyunu, dağın tepesini ve deniz seviyesini üç işaretle ayarla.
- **Senaryo:** Yürünebilirlik → **Nasıl kullanılır:** Otuz dereceyi aşan yamaçları gösteren renk ekle. Güzel görünen dik kıyı oyuncunun ilerleyişini tamamen kapatabilir.
- **Senaryo:** Yedek → **Nasıl kullanılır:** Proje, `.r16`, maskeler ve model tarihini aynı ZIP içinde sakla. Tarayıcı profilini temizlemeden önce başka bilgisayarda açmayı dene.
- **Senaryo:** Oyun sınavı → **Nasıl kullanılır:** Araziyi önce tek renkle içeri al. Fizik ve su doğruysa malzemeleri ekle; güzel doku, delik veya kayan kıyıyı saklamasın.

## Alternatifler
- **Gaea** — Kurallı ve ayrıntılı oyun arazisi hazırlayacaksan.
- **mote** — Büyük prosedürel gezegen kodunu inceleyeceksen.
- **QGIS** — Gerçek yükseklik ve coğrafi veri kullanacaksan.
- **World Machine** — Yükseklik ve erozyonu düğümlerle Windows'ta ayrıntılı düzenlemek istiyorsan.
- **Terrain3D** — Godot içinde araziyi doğrudan elle boyayıp düzenlemek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Oyun arazisi fikrini renkli krokiden hızlıca denemek ve kaynak lisansını ayrıca netleştirmek istiyorsan.
- ❌ **Kullanma:** Gerçek rakım, yerel üretim, ücretsiz sınırsız deneme veya açık ticari lisans gerekiyorsa.
