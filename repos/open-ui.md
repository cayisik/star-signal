# Open UI — Mobil uygulamalardaki etkileşimleri gösteren video ve tasarım rehberi arşivi

**Repo:** https://github.com/21ar/open-ui · **Dil:** Python · **Lisans:** Belirtilmemiş

## Ne işe yarar?
Open UI, 500’den fazla uygulamadan 2.400’ü aşkın etkileşimi derliyor. Kayıtlar hareketi gösterirken DESIGN.md dosyaları aynı davranışı kendi bileşenlerinize uyarlamanıza yardımcı oluyor.

Hareket dizininde kayıtlar numaralı girdiler hâlinde tutuluyor. Rehber üretim kodunda bağlantılar, küçük resimler ve görsel yolları işleniyor. Bir hareketi tasarım dosyanızda kaynak gösterirken yalnız uygulama adını vermek yerine incelediğiniz kayıt numarasını ve sahne aralığını da belirtin. İlgili dosyalar — [browse/motion.md](https://github.com/21ar/open-ui/blob/0893fb620189901d166da397217be5c59f8223b1/browse/motion.md) ve [tools/guides.py](https://github.com/21ar/open-ui/blob/0893fb620189901d166da397217be5c59f8223b1/tools/guides.py).

**Depo yapısı.** [İncelenen sürümde](https://github.com/21ar/open-ui/tree/0893fb620189901d166da397217be5c59f8223b1) GitHub tarafından listelenen 16950 dosyanın 5 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `guides/` (9848), `library/` (5986) ve `browse/` (1096). `guides/` altında en sık görülen uzantıların dağılımı 9847 `.md` ve 1 `.json`. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/catalog.yml](https://github.com/21ar/open-ui/blob/0893fb620189901d166da397217be5c59f8223b1/.github/workflows/catalog.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Arama yaparken uygulama adıyla başlamak yerine kullanıcının hareketini tarif edin. Örneğin bir seçimi geri almak için yapılan sürüklemeyle öğeyi kalıcı olarak kaldıran sürüklemeyi farklı gruplarda inceleyin. Benzer görünen iki animasyonun sonundaki karar çok farklı olabilir.

Aynı hareketin farklı uygulamalarda nasıl iptal edildiğine bakın. Birinde parmağı geri çekmek yeterliyken diğerinde işlem bittikten sonra kısa süreli bir geri alma seçeneği sunulabilir. Bu iki yolu tasarım notunda ayrı durumlar olarak gösterin.

## Kullanım alanları
- Kaydırmalı seçim ekranlarını karşılaştırmak.
- Bir panel açılırken hangi öğelerin sabit kaldığını incelemek.
- Tasarım incelemesinde geçişleri örnekle anlatmak.
- Kodlama ajanına hareket referansı vermek.

## Avantajlar
- Videolar ara durumları da gösterir.
- Etiketler aynı hareketi farklı uygulamalarda bulmayı kolaylaştırır.
- Uygulama dizini tek bir ürünün örneklerini toplar.
- guides/index.json ile örnek seçimi otomatikleştirilebilir.

## Dezavantajlar
- Hazır bileşen kodunu ayrıca yazmanız gerekir.
- Kayıttan kesin yay parametreleri çıkarılamaz.
- Dokunma örnekleri klavye davranışını açıklamayabilir.
- GitHub bir lisans göstermiyor. Kayıtları yeniden yayımlamadan önce izinleri kontrol edin.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **5.839** · Fork: **593** · Açık issue/PR: **4** · Son commit: [2026-12-24](https://github.com/21ar/open-ui/commit/9cb21bdeb84792eefdb07a08a99145890113c048) · Son sürüm: yok · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/21ar/open-ui)
- Değerlendirme (2026-12-27): aktif. Galerideki örnekleri proje gereksinimleriyle karşılaştırın.

**Geliştirme geçmişi.** [Ana dalda incelenen 15 kayıt](https://github.com/21ar/open-ui/commits/0893fb620189901d166da397217be5c59f8223b1/) 2026-12-21 ile 2026-12-28 arasındaki 5 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-28 · 0893fb6](https://github.com/21ar/open-ui/commit/0893fb620189901d166da397217be5c59f8223b1) — 1 dosyada 21 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `LICENSE`.

- [2026-12-24 · 9cb21bd](https://github.com/21ar/open-ui/commit/9cb21bdeb84792eefdb07a08a99145890113c048) — 1 dosyada 1 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-12-24 · 25e1edb](https://github.com/21ar/open-ui/commit/25e1edb2bea4f3b4d6a117408abb30efeb95b631) — 1 dosyada 1 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `README.md`.

## Best practices

**Zaman çizelgesini nasıl okuyabilirsiniz?**

Open UI kaydını incelerken videonun kare hızını kontrol edin. Farklı hızda bir oynatıcıdan alınan ekran kaydını özgün zamanlama sanmak geçiş süresini değiştirir. Sekiz saniyelik bir anlatım parçasında saniyede 30 kare seçtiğinizi düşünün. Toplam 240 kare elde edersiniz. Sıfırdan numaralandırılan dizide son kare 239’dur. İkinci sahneyi ilk sahnenin son karesini yeniden kullanarak başlatırsanız geçişte kısa bir duraklama görünebilir. Zamanları saniye ve kare numarasıyla birlikte tutmak, özellikle farklı hızlarda alınmış iki kaydı karşılaştırırken bu tür kaymaları görünür kılar.

Kaydı kare kare izlerken parmağın ilk temasından sonraki geri bildirimi, geçişi başlatan hareketi ve uygulamanın kararı kesinleştirdiği anı ayırın. Özellikle sürüklenen bir kartın kenarı baştan itibaren parmağı izleyebilir ama sayfa ancak belirli bir noktadan sonra kapanır. Videoda parmak görünmüyorsa bu eşiği tahmin olarak işaretleyin. Uygulamanız için kendi denemelerinizi yaparken yavaş ve hızlı iki sürüklemeyi aynı mesafede bitirin. Hızın kararı etkileyip etkilemediğini ayrıca değerlendirin.

- **Senaryo:** Seçici → **Nasıl kullanılır:** İki kayıtta parmak bırakıldığında seçimin ne zaman değiştiğini karşılaştırın.
- **Senaryo:** Ajanla çalışma → **Nasıl kullanılır:** AI.md dosyasını okutun ve kullanılan iki örneğin bağlantısını isteyin.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Hareketi azalt ayarı açıkken seçimin anlaşılır kaldığını doğrulayın.

**Uygulama örneği.** Bir kartın tam ekrana açılış videosunda ilk dokunuşu, kartın köşelerinin kaybolduğu anı ve başlığın durduğu kareyi ayrı işaretleyin. Geri dönüşte aynı yolun tersine izlenip izlenmediğine bakın. Kendi tasarımınızda farklı içerik ve ölçüler kullanarak bu ilişkileri yeniden kurun. Ekran kaydından dokunma eşiğini veya uygulamanın kullandığı yay sabitini kesin olarak çıkaramazsınız.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/21ar/open-ui/blob/0893fb620189901d166da397217be5c59f8223b1/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Mobbin bir uygulamadaki ekranların genel sırasını anlamak için, Open UI tek bir geçişte değişen ayrıntıları okumak için değerlendirilebilir. Storybook ise bu gözlemlerden çıkardığınız kendi bileşeninizin çalışan durumlarını saklamak için uygundur. Ekibe teslim ederken örnek videoyla uyguladığınız bileşenin hangi davranışlarda ayrıldığını belirtin.

- **Mobbin** — tüm ekran akışlarını incelemek için.
- **Storybook** — kendi çalışan bileşenlerinizi belgelemek için.

## Karar özeti
- ✅ **Kullan:** Bir hareketi uygulamadan önce gerçek ürünlerdeki örneklerini karşılaştırmak istiyorsan.
- ❌ **Kullanma:** Doğrudan projeye eklenebilen bir bileşen paketi arıyorsan.
