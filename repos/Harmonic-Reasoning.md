# Harmonic Reasoning — robot hareketlerini yeni gözlemlerle güncelleyen openpi tabanlı araştırma kodu

**Repo:** https://github.com/houlong-xiong/Harmonic-Reasoning · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Harmonic Reasoning kamera verisini ve dil komutlarını harekete çeviren bir modeli eğitir. Robot hareket ederken model yeni gözlemleri işleyip sonraki adımları günceller.

Yöntem belgesiyle eğitim betiği farklı düzeyleri anlatıyor. Betikte ağırlık yükleme ve doğrulama adımları kayıt altyapısından ayrılıyor. Bir deneyi yeniden yorumlarken başlangıç ağırlıklarının aynı olduğunu kontrol etmeden gözlenen farkı yeni hareket üretim yöntemine bağlamayın. İlgili dosyalar — [docs/harmonic_reasoning.md](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/docs/harmonic_reasoning.md) ve [scripts/train.py](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/scripts/train.py).

**Kurulum notu.** [pyproject.toml](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.11`. Bağımlılık bildiriminde `augmax`, `dm-tree`, `einops`, `equinox` ve `flatbuffers` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/houlong-xiong/Harmonic-Reasoning/tree/e7fad6c82ab7f6182faee17579b5ec255ea7ae16) GitHub tarafından listelenen 152 dosyanın 11 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (62), `examples/` (45) ve `packages/` (14). `src/` altında en sık görülen uzantıların dağılımı 61 `.py` ve 1 `.typed`. Test adlandırmasına uyan 14 kaynak dosyası arasında [scripts/train_test.py](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/scripts/train_test.py) ve [src/openpi/transforms_test.py](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/src/openpi/transforms_test.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 2 iş akışı tanımı var. [.github/workflows/test.yml](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/.github/workflows/test.yml) ve [.github/workflows/pre-commit.yml](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/.github/workflows/pre-commit.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Yöntem rehberindeki eşzamanlı ve asenkron yolları karşılaştırırken aynı gözlemin farklı işlem anlarında kullanılabileceğini hesaba katın. Hareket tamamlanmadan gelen gözlemin ne kadarının bir sonraki plana katıldığını ayrı kaydedin.

Eğitimde kullanılan normalleştirme değerlerini kaydedilmiş gözlemle eşleştirin. Birim veya ölçek değişikliğini algoritmanın gecikmeye verdiği tepki olarak yorumlamadan önce girişlerin aynı aralıkta kaldığını doğrulayın.

## Kullanım alanları
- İki kollu robot verisiyle eğitim yapmak.
- Kamera gecikmesinin etkisini ölçmek.
- Hareket planını farklı sıklıklarda yenilemek.
- Aynı görevde standart openpi ile karşılaştırma yapmak.

## Avantajlar
- Algılama ve hareket ayrı akışlarda ilerler.
- Akışlar aynı model ağırlıklarını kullanır.
- Tek GPU'da birden fazla işlem çalıştırılabilir.
- ALOHA ve Acone için eğitim ayarları hazırdır.

## Dezavantajlar
- NVIDIA GPU gerekir.
- Transformers paketine elle yama uygulanır.
- Eşzamansız işlemlerde gecikmenin kaynağını bulmak zordur.
- GEN-0'dan esinlenen bağımsız uygulama, resmî modelle eşdeğerlik garantisi sunmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **552** · Fork: **6** · Açık issue/PR: **0** · Son commit: [2026-12-23](https://github.com/houlong-xiong/Harmonic-Reasoning/commit/e7fad6c82ab7f6182faee17579b5ec255ea7ae16) · Son sürüm: yok · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/houlong-xiong/Harmonic-Reasoning)
- Değerlendirme (2026-12-27): aktif araştırma projesi. Henüz paketlenmiş sürüm yok.

**Geliştirme geçmişi.** [Ana dalda incelenen 3 kayıt](https://github.com/houlong-xiong/Harmonic-Reasoning/commits/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/) aynı güne (2026-12-23) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

- [2026-12-23 · e7fad6c](https://github.com/houlong-xiong/Harmonic-Reasoning/commit/e7fad6c82ab7f6182faee17579b5ec255ea7ae16) — 20 dosyada 2604 satır eklenmiş, 290 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/openpi/harmonic/streaming.py` ve `README.md`.

- [2026-12-23 · d3ee2ae](https://github.com/houlong-xiong/Harmonic-Reasoning/commit/d3ee2aef9d7a576c917816eac4a8118e73821a27) — 142 dosyada 25537 satır eklenmiş, 3 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `uv.lock` ve `src/openpi/models_pytorch/transformers_replace/models/siglip/modeling_siglip.py`.

## Best practices

**Deney sonuçlarını okuma**

Harmonic Reasoning değerlendirmesinde verinin toplandığı kareyle robotun o bilgiye ilk tepki verdiği kareyi birlikte tutun. Yayımlanan bir hız değerini yeniden yorumlarken önce ölçümün nerede başlayıp bittiğini çizin. Verinin hazır duruma gelmesi, işlem birimine aktarılması, asıl hesap ve sonucun geri alınması ayrı maliyetlerdir. Bir tabloda yalnız hesap süresi, diğerinde bütün bu aşamalar varsa sayıları bölerek hızlanma oranı üretmek anlamlı olmaz. Girdi boyutunu ve kullanılan sayısal hassasiyeti sonuçla birlikte kaydedin.

Gözlemler saniyede on kez geliyorsa birbirini izleyen örnekler arasında yaklaşık yüz milisaniye vardır. Bu örnekte politika bir gözlemi yüz elli milisaniyede işlediğinde yeni veri önceki hesap tamamlanmadan gelir. Sistem bu sırada eski hareketleri sürdürebilir veya yeni veriyi daha sonraki bir adıma ayırabilir. Bu sayılar yalnız zaman ilişkisini anlatır. Kendi kaydınızda kameranın çekim anı, model girdisinin hazır olduğu an ve hareketin uygulanma zamanını aynı saat üzerinde gösterin.

- **Senaryo:** Tekrarlanabilir kurulum → **Nasıl kullanılır:** Alt modüllerle klonlayıp yamayı ayrı bir sanal ortamda uygulayın.
- **Senaryo:** ALOHA verisi → **Nasıl kullanılır:** `pi05_harmonic_aloha` ile küçük bir eğitim denemesi yapın.
- **Senaryo:** Gecikme testi → **Nasıl kullanılır:** Aynı kayıt üzerinde işçi sayısını değiştirip gözlemden komuta kadar geçen süreyi ölçün.

**Uygulama örneği.** Kayıtlı bir robot gözleminde nesnenin yer değiştirdiği kareyi işaretleyin. Eski planın hangi hareketlerinin o anda uygulanmış olduğunu, hangilerinin hâlâ değiştirilebildiğini ayırın. Yeni gözlemden sonraki ilk farklı eyleme kadar geçen süreyi ölçün. Tüm dizinin ortalama üretim hızı yüksek olsa bile bu gecikme uzun kalabilir. Gerçek donanıma geçmeden önce bu ayrımı kayıt veya simülasyon üzerinden inceleyin.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/houlong-xiong/Harmonic-Reasoning/blob/e7fad6c82ab7f6182faee17579b5ec255ea7ae16/CONTRIBUTING.md).

## Alternatifler
Kayıt toplama aşamasında LeRobot ile yönetilen bir veri kümesini önce temel politikayla değerlendirin. Aynı gözlem sırası ve başlangıç durumu korunursa openpi ile yapılan karşılaştırma yeni yöntemin katkısını daha açık gösterir. Kameranın örnekleme sıklığını değiştirdiğiniz denemeyi ayrı raporlayın.

- **openpi** — temel π₀ ve π₀.₅ deneyleri için.
- **LeRobot** — robot verisi toplama ve oynatma için.

## Karar özeti
- ✅ **Kullan:** Robot hareket ederken planı güncellemenin etkisini araştırıyorsan.
- ❌ **Kullanma:** Hazır bir robot kontrol ürünü veya resmî GEN-0 ağırlıkları arıyorsan.
