# Gym3D — Three.js sahneleri için kodla üretilen 68 spor ekipmanı

**Repo:** https://github.com/devteamdrew/gym3d · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Gym3D her ekipmanı metre cinsinden oluşturup bir THREE.Group nesnesi olarak döndürür. Modelleri kendi sahnenize ekleyebilir veya 155 ekipman yerleştirilmiş örnek salonu gezebilirsiniz.

Ekipman listesinden bir bar ve taşıyıcı seçip yerleşim kodundaki getBarRests ve restPose adımlarına bakın. Barın kendi ölçüsüyle rafa oturduğu konum farklı bilgiler. Yeni bir model eklediğinizde yalnız görsel benzerliği kontrol etmek bağlantı noktasındaki kaymayı kaçırabilir. İlgili dosyalar — [EQUIPMENT.md](https://github.com/devteamdrew/gym3d/blob/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e/EQUIPMENT.md) ve [src/core/fit.js](https://github.com/devteamdrew/gym3d/blob/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e/src/core/fit.js).

**Kurulum notu.** [package.json](https://github.com/devteamdrew/gym3d/blob/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `three` yer alıyor. Paketin tanımladığı betikler arasında `dev`, `build`, `check:geometry` ve `check:finish` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/devteamdrew/gym3d/tree/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e) GitHub tarafından listelenen 645 dosyanın 15 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (253), `concepts/` (197) ve `docs/` (154). `src/` altında en sık görülen uzantıların dağılımı 179 `.js`, 69 `.json` ve 5 `.mjs`.

Ekipmanlar THREE.Group döndürdüğü için aynı salonda iki makineyi birbirinden bağımsız döndürebilirsiniz. Y ekseni yukarı kabul ediliyor. Bir modeli kendi sahnenize aktarırken koordinat düzeltmesini üst grupta tutmak, içeride hareket eden parçaların yerel eksenlerini korumanıza yardımcı olur.

Dolu spor salonu örneğiyle tek makinenin çizim yükünü ayrı kaydedin. Çok sayıda aynı parçanın bulunduğu bir salonda kamera dışında kalan modellerin maliyetini anlamak için görünür ekipman sayısını kademeli artırın.

## Kullanım alanları
- Bir salonun yerleşim seçeneklerini karşılaştırmak.
- Hareketli makineleri tarayıcıda sergilemek.
- Aynı salonun farklı açılardan tanıtım görsellerini almak.

## Avantajlar
- Ölçü birimi ve yukarı ekseni tüm modellerde aynı.
- Renkleri çalışma sırasında değiştirebilirsiniz.
- Oda boyutları ve ekipman konumları tek metin dosyasında tanımlanır.

## Dezavantajlar
- Tam salon kare başına 135 milyon üçgene ulaşabiliyor.
- README’deki dahili GPU örneğinde 720p hız yalnızca 2–4 kare/sn.
- Aynı donanım sınıfında ilk açılış bir iki dakika sürebilir.
- Tur videosu için FFmpeg gerekir ve tam render saatler sürebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **188** · Fork: **26** · Açık issue/PR: **0** · Son commit: [2026-12-24](https://github.com/devteamdrew/gym3d/commit/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e) · Son sürüm: [warehouse-v1](https://github.com/devteamdrew/gym3d/releases/tag/warehouse-v1) (2026-12-24) · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/devteamdrew/gym3d)
- Değerlendirme (2026-12-27): aktif, warehouse-v1 örnek salonu içeriyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 6 kayıt](https://github.com/devteamdrew/gym3d/commits/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e/) 2026-12-18 ile 2026-12-24 arasındaki 3 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-24 · d846553](https://github.com/devteamdrew/gym3d/commit/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e) — 81 dosyada 9808 satır eklenmiş, 14 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/scene/warehouse/building.js` ve `src/assets/half-rack/kit.js`.

- [2026-12-19 · 6d4d318](https://github.com/devteamdrew/gym3d/commit/6d4d3183bb5e8739a1fef5063fe048bd7049dfdf) — 67 dosyada 4027 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/assets/hvls-fan/index.js` ve `src/assets/lockers/index.js`.

- [2026-12-19 · fd7485a](https://github.com/devteamdrew/gym3d/commit/fd7485a4af440b347bd4492d6f753382f7178063) — 107 dosyada 5 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `README.md` ve `EQUIPMENT.md`.

## Best practices

**Sahneyi karşılaştırılabilir tutma**

Gym3D sahnesinde oda kapısının genişliğini koruyarak ekipmanları farklı aralıklarla yerleştirin. Bir ürünün iki görünümünü karşılaştırırken önce kameranın konumunu, baktığı noktayı ve görüş açısını sabitleyin. Aynı nesne geniş açıyla yakından görüntülendiğinde ön yüzü arka yüzüne göre daha büyük görünebilir. Uzaklaşıp görüş açısını daraltmak kadrajı benzer tutar ama perspektifi değiştirir. Bu fark yüzey ya da oran hatası sanılabilir. Ölçü için bir referans nesnesini karede tutun ve son teslimden önce kaldırın.

Bir salonda aynı makineden on tane bulunduğunu düşünün. Her birini bağımsız ürettiğinizde geometri ve malzemenin hangilerinin tekrar kullanıldığını ölçün. Renk değiştirme sırasında diğer dokuz makine de değişiyorsa paylaşılan malzeme nesnesini istemeden düzenliyor olabilirsiniz. Her örneğin farklı olması gereken parçasını ayırıp geri kalanını ortak tutmak bellek maliyetini düşürebilir. Aynı yerleşimin hareketli parçalar açık ve kapalı durumlarını karşılaştırarak animasyon güncellemesinin yükünü çizim maliyetinden ayırın.

- **Senaryo:** Ölçek kontrolü → **Nasıl kullanılır:** Sahnenizde bir birimi bir metreye eşitleyin ve Y eksenini yukarı yönlendirin.
- **Senaryo:** Performans → **Nasıl kullanılır:** Tek makineyle başlayıp hedef cihazda kare hızını ölçün.
- **Senaryo:** Çekim planı → **Nasıl kullanılır:** Uzun turdan önce warehouse:stills ile kayıtlı açıları kontrol edin.

**Uygulama örneği.** Bir sehpayı duvara yakın yerleştirirken yalnız durgun modelin sınırını ölçmeyin. Hareketli kolun en uzak konumunu ve kullanıcının yaklaşacağı boşluğu da plana ekleyin. Metre ile tanımlanmış bir modeli santimetrelik sahneye doğrudan taşırsanız geçiş koridorları olduğundan geniş görünür. Önce bilinen bir metrelik yardımcı çizgiyle ölçeği doğrulayın, sonra aynı ekipmandan ikinci bir örnek yerleştirin.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/devteamdrew/gym3d/blob/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Sweet Home 3D ile odanın genel planını çıkarmak, Blender ile belirli bir markanın özel parçasını modellemek daha uygun olabilir. Gym3D’nin avantajını tarayıcıdaki bir yerleşim düzenleyicisinde aynı ekipmanı farklı renk ve konumlarla yeniden oluştururken ölçün. Bu durumda yeniden dışa aktarma gereksinimi önem kazanır.

- **Blender** — Özel ekipmanı elle modellemek için.
- **Sweet Home 3D** — Genel iç mekân planını görsel olarak çizmek için.

## Karar özeti
- ✅ **Kullan:** Three.js ile ölçekli ve hareketli spor salonu sahneleri kuruyorsan.
- ❌ **Kullanma:** Tam salonu düşük güçlü cihazlarda akıcı gezmek zorundaysan.
