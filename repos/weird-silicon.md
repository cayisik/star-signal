# weird-silicon — Video çözücülerde, yazı tiplerinde ve PDF’lerde sinir ağı deneyleri

**Repo:** https://github.com/alesha-pro/weird-silicon · **Dil:** Python · **Lisans:** MITNC-1.0

## Ne işe yarar?

Yedi deney, hesaplamayı alışılmadık donanım ve belge işleme ortamlarına taşıyor. Ekip ayrıca beklenen performansı vermeyen TEX-KAN denemesini ölçümleriyle anlatıyor.

Yazı tipi klasöründeki betik eğitilmiş tablolardan fontları yeniden oluşturup doğrulama adımlarını çalıştırmak üzere hazırlanmış. LOP3 tarafında veri yükleme, eğitim, değerlendirme ve BaselineMLP aynı Python dosyasında izlenebiliyor. Birinde hazır tablonun yeniden üretimini, diğerinde eğitim maliyetini ölçmek adil bir hız karşılaştırması vermez. İlgili dosyalar — [06-shaper-net/run_all.sh](https://github.com/alesha-pro/weird-silicon/blob/ebcce89e15776bab8c2f66d53dfe10059afea678/06-shaper-net/run_all.sh) ve [03-lop3-net/train.py](https://github.com/alesha-pro/weird-silicon/blob/ebcce89e15776bab8c2f66d53dfe10059afea678/03-lop3-net/train.py).

**Depo yapısı.** [İncelenen sürümde](https://github.com/alesha-pro/weird-silicon/tree/ebcce89e15776bab8c2f66d53dfe10059afea678) GitHub tarafından listelenen 175 dosyanın 4 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `06-shaper-net/` (62), `02-pte-tuning/` (24) ve `04-lazarus-crc/` (18). `06-shaper-net/` altında en sık görülen uzantıların dağılımı 20 `.py`, 17 `.json` ve 12 `.png`. Test adlandırmasına uyan 3 kaynak dosyası arasında [04-lazarus-crc/test_join.py](https://github.com/alesha-pro/weird-silicon/blob/ebcce89e15776bab8c2f66d53dfe10059afea678/04-lazarus-crc/test_join.py) ve [05-codec-puppet/core/test_avc.py](https://github.com/alesha-pro/weird-silicon/blob/ebcce89e15776bab8c2f66d53dfe10059afea678/05-codec-puppet/core/test_avc.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

PDF deneyiyle bir model dosyasının boyutunu karşılaştırırken görüntüleyicinin kendi maliyetini unutmayın. Küçük bir belge, hesap için zaten kurulu olan büyük bir çalışma ortamından yararlanabilir. Sunumda dosyanın boyutunu, ilk açılma süresini ve görüntüleyici sürümünü üç ayrı bilgi olarak verin. Sonuç yalnız belirli bir okuyucuda görünüyorsa bunu taşınabilirlik kısıtı olarak yazın.

TEX-KAN bölümündeki olumsuz karar ayrıca okunmaya değer. Başarısız seçeneğin hangi koşullarda elendiğini bilmek yeni donanımda hangi maliyetin yeniden ölçülmesi gerektiğini gösterir. Bir deneyin başarısını değerlendirirken çıktının hata payını hız bilgisinden ayırmayın.

## Kullanım alanları

- Derslerde özel amaçlı donanımı anlatma
- H.264 ile görüntü işlemenin sınırlarını tartışma
- Yazı şekillendirme motorlarını karşılaştırma
- Başarısız bir hızlandırma deneyini inceleme

## Avantajlar

- Her deney ayrı klasörde belgelenir.
- Bazı örnekler GPU gerektirmez.
- Donanım tablosu deneyleri işlem birimleriyle eşleştirir.
- Olumsuz sonuçlar da karşılaştırma verisi sunar.

## Dezavantajlar

- Bazı deneyler NVIDIA SM86’ya özgüdür.
- Linux bellek deneyinin platform bağımlılıkları vardır.
- Özel lisans Claude kullanımına kısıt getirir.
- Tek bir gösterimin süresi genel model hızını göstermez.

## Repo sağlığı

- **Veri tarihi 2026-12-28:** Yıldız: **590** · Fork: **82** · Açık issue/PR: **11** · Son commit: [2026-12-21](https://github.com/alesha-pro/weird-silicon/commit/ebcce89e15776bab8c2f66d53dfe10059afea678) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/alesha-pro/weird-silicon)
- Değerlendirme (2026-12-28): aktif.

**Geliştirme geçmişi.** [Ana dalda incelenen 5 kayıt](https://github.com/alesha-pro/weird-silicon/commits/ebcce89e15776bab8c2f66d53dfe10059afea678/) 2026-12-16 ile 2026-12-21 arasındaki 4 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-21 · ebcce89](https://github.com/alesha-pro/weird-silicon/commit/ebcce89e15776bab8c2f66d53dfe10059afea678) — 1 dosyada 1 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `07-kilo-pdf/README.md`.

- [2026-12-21 · 528dcd9](https://github.com/alesha-pro/weird-silicon/commit/528dcd94da5ddb0be98c3e8a782288b15a73350c) — 19 dosyada 4710 satır eklenmiş, 6 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `07-kilo-pdf/src/sdf_compiler.py` ve `07-kilo-pdf/src/train_3d_sdf.py`.

- [2026-12-20 · 49145a5](https://github.com/alesha-pro/weird-silicon/commit/49145a5ec98190982801c8dcdbd5923c43191bbf) — 63 dosyada 6643 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `06-shaper-net/src/glyphs.py` ve `06-shaper-net/metrics/results.json`.

## Best practices

**Deney sonuçlarını okuma**

Bir PDF okuyucusunun belgeyi açmasıyla ilk görsel sonucu üretmesi arasındaki fark, bu deneyde kullanılan çalışma ortamının maliyetine dahildir. Yayımlanan bir hız değerini yeniden yorumlarken önce ölçümün nerede başlayıp bittiğini çizin. Verinin hazır duruma gelmesi, işlem birimine aktarılması, asıl hesap ve sonucun geri alınması ayrı maliyetlerdir. Bir tabloda yalnız hesap süresi, diğerinde bütün bu aşamalar varsa sayıları bölerek hızlanma oranı üretmek anlamlı olmaz. Girdi boyutunu ve kullanılan sayısal hassasiyeti sonuçla birlikte kaydedin.

Bir tekniği hızlandırıcı saymadan önce standart uygulamanın hangi bölümünü devraldığını işaretleyin. Girdiyi özel bir gösterime çevirme maliyeti yalnız ilk kullanımda oluşuyorsa aynı model kaç kez çalıştırıldığında bu hazırlığın karşılandığını hesaplayabilirsiniz. Girdi her değiştiğinde gösterimi de yeniden oluşturmanız gerekiyorsa sonuç değişir. Sunumda aynı ağırlıkları kullanan yüz örneği, her seferinde yeniden hazırlanan yüz örnekten ayrı raporlayın. Tekrarlı işlerde elde edilen kazanım etkileşimli tek çağrıya taşınmayabilir.


- **Senaryo:** Seminer → **Nasıl kullanılır:** PDF ve yazı tipi örneklerinde hesabı hangi bileşenin yaptığını çizdirin.
- **Senaryo:** Performans incelemesi → **Nasıl kullanılır:** TEX-KAN tablosunda gecikmeyle birlikte çıktı hatasını okuyun.
- **Senaryo:** Ortam seçimi → **Nasıl kullanılır:** GPU’suz ders için CPU ile doğrulanabilen video örneğini seçin.

**Uygulama örneği.** Yazı tipi örneğini anlatırken ekranda görünen glifi, şekillendirme motorunun aldığı karakter dizisini ve beklenen sınıfı yan yana koyun. Aynı dosyanın iki uygulamada farklı görünmesi modelin yeniden eğitildiği anlamına gelmez. Yazı tipi seçimi ve motorun uyguladığı dönüşümler farklı olabilir. Sonucu kaydederken işletim sistemiyle birlikte gerçek motoru ve kullanılan fontu da belirtin. Aksi hâlde deneyi başka bir bilgisayarda yorumlamak zorlaşır.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/alesha-pro/weird-silicon/blob/ebcce89e15776bab8c2f66d53dfe10059afea678/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
PyTorch ve ONNX Runtime ile kıyaslarken aynı ağın aynı verideki çıktısını başlangıç kabul edin. Burada araştırma sorusu belirli bir işlemin beklenmedik bir ortamda ifade edilebilmesi. Bir uygulamaya yeni bir model sürümü dağıtmanın maliyetini hesaplarken standart çalışma zamanlarının sağladığı biçim ve araç desteği daha belirleyici olabilir.


- **PyTorch** — Standart model eğitimi için.
- **ONNX Runtime** — Uygulamalara model çıkarımı eklemek için.

## Karar özeti

- ✅ **Kullan:** Farklı işlem birimlerinin sınırlarını araştırıyorsanız.
- ❌ **Kullanma:** Tek API ile taşınabilir üretim çıkarımı gerekiyorsa.
