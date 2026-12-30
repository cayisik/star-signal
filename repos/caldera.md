# Caldera — Tek bir hamam görselinden üretilmiş 24 Blender malzemesi

**Repo:** https://github.com/gokayfem/caldera · **Dil:** GLSL · **Lisans:** MIT

## Ne işe yarar?
Caldera, dövme bakırdan hasıra kadar 24 yüzeyin kaynak görseldeki yerini gösterir. Her yüzey için altı doku haritasını inceleyebilir ve ışık değiştiğinde malzemenin nasıl göründüğünü deneyebilirsiniz.

Malzeme dizini hangi örneklerin mevcut olduğunu, pişirme betiği bunların işlenebilir çıktılara dönüştüğü aşamayı gösteriyor. Bir görünümü düzenlediğinizde kaynak parametrelerle önceden üretilmiş dosyaları ayırın. Eski çıktının yeniden yüklenmesi yeni ayarları görünmez kılabilir. İlgili dosyalar — [LIBRARY.md](https://github.com/gokayfem/caldera/blob/fdb4531883a0b3e6bc83e0d16bfedba756676626/LIBRARY.md) ve [scripts/bake.py](https://github.com/gokayfem/caldera/blob/fdb4531883a0b3e6bc83e0d16bfedba756676626/scripts/bake.py).

**Kurulum notu.** [requirements.txt](https://github.com/gokayfem/caldera/blob/fdb4531883a0b3e6bc83e0d16bfedba756676626/requirements.txt) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `moderngl`, `numpy`, `opencv-python-headless`, `Pillow` ve `scipy` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/gokayfem/caldera/tree/fdb4531883a0b3e6bc83e0d16bfedba756676626) GitHub tarafından listelenen 94 dosyanın 5 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `materials/` (30), `source/` (25) ve `scripts/` (15). `materials/` altında en sık görülen uzantıların dağılımı 24 `.frag` ve 6 `.png`.

Kaynak sahne 10.880 × 6.120 piksel boyutunda üretilmiş bir görsel. Katalog seçilen bölgelerin koordinatlarını ve renk bilgilerini saklıyor. Geniş ışık değişimleri bastırıldıktan sonra bakırdaki alet izleri veya mermerdeki damarlar ayrı yüzey kurallarıyla işleniyor. Tarayıcı önizlemelerinin sıkıştırılmış olduğunu hesaba katın. Yakın çekim için Blender paketindeki tam çözünürlüklü PNG dosyalarını inceleyin. Yosun gibi örneklerde yüzey dokusu değişse bile nesnenin dış çizgisi aynı kalır. Kenardan görülen bir bitki gerekiyorsa ayrıca geometri gerekir.

Bakırla mermeri karşılaştırırken metal tepkisini ve yükseklik haritasını ayrı açın. Mermerdeki renk değişimi her zaman aynı büyüklükte bir kabartma gerektirmez. Haritaları bağımsız okumak bu farkı gösterir.

## Kullanım alanları
- Blender’da bir iç mekân için birbiriyle uyumlu yüzeyler seçmek.
- Bakırdaki çekiç izlerinin ışığı nasıl dağıttığını göstermek.
- Tekrarlanan dokularda birleşim çizgilerini incelemek.

## Avantajlar
- Çevrimdışı HTML dosyası sahne üzerinden malzeme seçmenizi sağlar.
- Relight içinde kabartma ve pürüzlülük ayrı ayarlanır.
- Ham kırpımları GLSL koduyla karşılaştırarak desenin nasıl kurulduğunu görebilirsiniz.

## Dezavantajlar
- Kaynak görsel yapay zekâ üretimi. Yüzey özellikleri fiziksel ölçüme dayanmıyor.
- Tarayıcı sıkıştırılmış önizlemeler kullanır.
- Seçki tek bir mekânın malzemeleriyle sınırlı.
- Yeni yüzeyler için bölge seçimi ve malzemeye özgü kod gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **129** · Fork: **10** · Açık issue/PR: **0** · Son commit: [2026-12-20](https://github.com/gokayfem/caldera/commit/fdb4531883a0b3e6bc83e0d16bfedba756676626) · Son sürüm: [v1.0.0](https://github.com/gokayfem/caldera/releases/tag/v1.0.0) (2026-12-20) · Son push: 2026-12-20 · Arşiv: hayır · [GitHub](https://github.com/gokayfem/caldera)
- Değerlendirme (2026-12-27): aktif, ilk sürümde 144 harita mevcut.

**Geliştirme geçmişi.** [Ana dalda incelenen 2 kayıt](https://github.com/gokayfem/caldera/commits/fdb4531883a0b3e6bc83e0d16bfedba756676626/) aynı güne (2026-12-20) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

- [2026-12-20 · fdb4531](https://github.com/gokayfem/caldera/commit/fdb4531883a0b3e6bc83e0d16bfedba756676626) — 3 dosyada 65 satır eklenmiş, 38 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `film/direct.py` ve `README.md`.

## Best practices

**Sahneyi karşılaştırılabilir tutma**

Caldera görüntüleyicisinde bakır yüzeyin çekiç izlerini incelerken aynı açıdaki Blender çıktısını da saklayın. Bir ürünün iki görünümünü karşılaştırırken önce kameranın konumunu, baktığı noktayı ve görüş açısını sabitleyin. Aynı nesne geniş açıyla yakından görüntülendiğinde ön yüzü arka yüzüne göre daha büyük görünebilir. Uzaklaşıp görüş açısını daraltmak kadrajı benzer tutar ama perspektifi değiştirir. Bu fark yüzey ya da oran hatası sanılabilir. Ölçü için bir referans nesnesini karede tutun ve son teslimden önce kaldırın.

İkinci aşamada ışığı değiştirin. Önden aydınlatma renkleri okumayı kolaylaştırırken yandan gelen ışık yüzeydeki küçük kusurları belirginleştirir. İki görüntüyü hem tam boyda hem kullanılacağı son ölçüde inceleyin. Büyük önizlemede yararlı görünen bir ayrıntı küçük görselde titreşen çizgiye dönüşebilir. Animasyon planlıyorsanız birkaç komşu kareyi de alın. Tek karede kabul edilebilir görünen yansıma hareket sırasında rahatsız edici biçimde sıçrayabilir. Performans kaydında sahnenin ilk hazırlanma süresiyle hazır durumdaki kare süresini birbirinden ayırın.

- **Senaryo:** Malzeme seçimi → **Nasıl kullanılır:** Scene’de bakırı seçin ve Relight’ta ışığı yandan verin.
- **Senaryo:** Son render → **Nasıl kullanılır:** Blender paketindeki tam çözünürlüklü PNG dosyalarını kullanın.
- **Senaryo:** Döşeme testi → **Nasıl kullanılır:** Dokuyu geniş bir düzlemde dört kez tekrarlayıp kenarları kontrol edin.

**Uygulama örneği.** Aynı yüzeyi önce bir küreye sonra geniş bir zemine uygulayın. Kürede doğal görünen damarların zeminde düzenli aralıklarla tekrar etmesi mümkündür. Işığı sabit tutup yalnız doku ölçeğini değiştirin. Kaynak görseldeki gölgenin yüzeye boyanmış gibi kalıp kalmadığını anlamak için ikinci turda ışığı döndürün. Malzeme kataloğundaki küçük örnekle büyük plandaki kullanım arasında böyle bir fark çıkabilir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/gokayfem/caldera/blob/fdb4531883a0b3e6bc83e0d16bfedba756676626/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Farklı çevrelerden hazır taramalar arıyorsanız Poly Haven daha geniş bir başlangıç sunar. Tamamen yeni bir yüzeyin üretim kurallarını görsel olarak düzenlemek için Substance 3D Designer düşünülebilir. Caldera ise aynı görüntüden türetilmiş birden fazla yüzeyin aynı ışıkta nasıl göründüğünü birlikte incelemek için anlamlıdır.

- **Poly Haven** — Daha geniş bir taranmış yüzey arşivi için.
- **Substance 3D Designer** — Düğüm tabanlı bir editörde kendi malzemelerinizi kurmak için.

## Karar özeti
- ✅ **Kullan:** Blender sahnen için uyumlu yüzeyler arıyorsan veya GLSL ile doku üretimini öğreniyorsan.
- ❌ **Kullanma:** Belirli bir gerçek ürünün ölçülmüş yüzey verilerine ihtiyacın varsa.
