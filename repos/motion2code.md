# Motion2Code — motion tasarım videolarını karşılaştırmalı doğrulamayla SVG/GSAP koduna dönüştüren ajan becerisi

**Repo:** https://github.com/lovisdotio/motion2code · **Dil:** HTML (repo içeriği; yardımcı betikler Python) · **Lisans:** MIT

## Ne işe yarar?
Motion2Code, kodlama ajanlarına kısa motion-design videolarını düzenlenebilir SVG ve GSAP animasyonları olarak yeniden kurmayı öğreten skill ve araç setidir. Videoyu karelere, sahne geçişlerine ve renk paletine ayırır; ardından tek GSAP zaman çizelgesiyle animasyon üretip kaynakla kare kare karşılaştırır. Ekran kaydıysa bunu ScrollTrigger ve etkileşimleri olan çalışan bir web sayfasına dönüştürmeyi de hedefler.

Dönüşüm isteminde teslim ölçütleri ayrıca yazılmış. Göz örneğindeki karşılaştırma sayfasında süre ve kare güncelleme işlevini inceleyebilirsiniz. İstemle tarif edilen hareketin kodda hangi zaman değerine bağlandığını izlemek eşzamanlama hatasını bulmayı kolaylaştırır. İlgili dosyalar — [prompts/convert-video-prompt.md](https://github.com/lovisdotio/motion2code/blob/0f003288997604487df04c1b7a0586900d3e36bb/prompts/convert-video-prompt.md) ve [gallery/eye/compare.html](https://github.com/lovisdotio/motion2code/blob/0f003288997604487df04c1b7a0586900d3e36bb/gallery/eye/compare.html).

**Depo yapısı.** [İncelenen sürümde](https://github.com/lovisdotio/motion2code/tree/0f003288997604487df04c1b7a0586900d3e36bb) GitHub tarafından listelenen 64 dosyanın 5 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `gallery/` (29), `skills/` (18) ve `adapters/` (6). `gallery/` altında en sık görülen uzantıların dağılımı 16 `.html`, 7 `.gif` ve 6 `.mp4`. Test adlandırmasına uyan 1 kaynak dosyası arasında [tests/check_repo.py](https://github.com/lovisdotio/motion2code/blob/0f003288997604487df04c1b7a0586900d3e36bb/tests/check_repo.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/checks.yml](https://github.com/lovisdotio/motion2code/blob/0f003288997604487df04c1b7a0586900d3e36bb/.github/workflows/checks.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Tipografi, ikon ve düz şekil animasyonlarını SVG/GSAP ile yeniden kurmak
- Animasyonlu logo ve döngüsel web görselleri üretmek
- Ürün arayüzü ekran kaydını etkileşimli web prototipine çevirmek
- Kaynak ve yeniden oluşturulan çıktıyı zaman kodlarında karşılaştırmak
- Klipleri MP4/GIF olarak render edip görsel farkları kontrol etmek

## Avantajlar
- Claude Code yanında Codex, Cursor, Copilot, Gemini ve diğer ajanlarla kullanılabiliyor
- `study_video.py`, `frame_diff.py`, `check_anim.py` gibi analiz ve doğrulama araçları var
- Tek timeline ve `seek(t)` sözleşmesi belirli kareyi tekrarlanabilir üretmeyi kolaylaştırıyor
- Altı galeri örneği ve kaynak videolar iş akışını gösteriyor
- MIT lisanslı; çıktı kodu düzenlenebilir ve SVG olarak ölçeklenebilir

## Dezavantajlar
- Düz şekilli motion tasarımı ve arayüz kayıtlarına odaklı; fotogerçekçi/3B görüntüleri kodla aslına uygun üretmek için tasarlanmamış
- Sonuç ajanın görsel yorumuna ve elle düzeltmeye bağlı; kare farkı tek başına estetik veya anlamsal doğruluğu garanti etmez
- Python, ffmpeg ve tarayıcı kullanan betikler için Playwright/Chromium kurulumu gerekebilir
- GSAP ve bazı dış CDN kaynaklarına dayanıyor; tamamen çevrimdışı kullanım ek ayar isteyebilir
- Repo çok yeni; altı demo uzun dönem kalite ölçümü sayılmaz

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **384** · Fork: **35** · Açık issue/PR: **2** · Son commit: **2026-10-20** · Son sürüm: **yok** · Son push: 2026-10-20 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit ve son push 2026-10-20'de (2026-10-20) kalmış; repo açıldığı gün dışında güncelleme görülmemiş ve hiç sürüm çıkmamış.

**Geliştirme geçmişi.** [Ana dalda incelenen 2 kayıt](https://github.com/lovisdotio/motion2code/commits/0f003288997604487df04c1b7a0586900d3e36bb/) aynı güne (2026-10-20) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

- [2026-10-20 · 0f00328](https://github.com/lovisdotio/motion2code/commit/0f003288997604487df04c1b7a0586900d3e36bb) — 1 dosyada 2 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `README.md`.

## Best practices

**Zaman çizelgesini nasıl okuyabilirsiniz?**

Motion2Code karşılaştırmasında referans videonun ve GSAP zaman çizelgesinin aynı noktadan başladığını doğrulayın. Sekiz saniyelik bir anlatım parçasında saniyede 30 kare seçtiğinizi düşünün. Toplam 240 kare elde edersiniz. Sıfırdan numaralandırılan dizide son kare 239’dur. İkinci sahneyi ilk sahnenin son karesini yeniden kullanarak başlatırsanız geçişte kısa bir duraklama görünebilir. Zamanları saniye ve kare numarasıyla birlikte tutmak, özellikle farklı hızlarda alınmış iki kaydı karşılaştırırken bu tür kaymaları görünür kılar.

Hareketin okunurluğunu değerlendirmek için önce ses ve açıklamaları kapatın. İzleyen kişiden hangi öğenin dikkat çektiğini, neyin değiştiğini ve sonucun ne olduğunu anlatmasını isteyin. İlk iki yanıt doğru ama sonuç eksikse bitiş görüntüsünün ekranda kalma süresini uzatmayı deneyin. Hareketi baştan tasarlamak her zaman gerekmez. Son olarak aynı parçayı telefon genişliğinde izleyin. Büyük ekranda kolayca okunan bir etiket küçük görüntüde iki satıra taşarak izleyen kişinin gözünü hareketin asıl yönünden uzaklaştırabilir.

- **Kısa motion klibi:** Önce `study_video.py` çıktısındaki kareleri ve varsa kaynak prompt’u incele; animasyonu hafızadan tahmin etme.
- **Görsel doğruluk:** `frame_diff.py` ile en büyük fark çıkan zamanları bul; geçişlerde kare kare karşılaştırıp düzelt.
- **Döngü animasyonu:** `check_anim.py --runtime` ile loop birleşimini, deterministik `seek` davranışını ve konsol hatalarını kontrol et.
- **Arayüz kaydı:** Butonları, klavye kullanımını ve mobil düzeni çalışan sayfada test et; sadece videoya benzetme.
- **Teslim:** Render edilmiş çıktıyı kaynakla yan yana göster; yalnızca “göze iyi görünüyor” değerlendirmesine dayanma.

**Uygulama örneği.** Kendi hazırladığınız kısa bir şekil animasyonunda başlangıç, en yüksek hız ve duruş karelerini seçin. İlk ve son görüntü örtüşürken ara karede şekil geride kalıyorsa önce zaman eğrisini inceleyin. Geometriyi değiştirmeniz iki doğru kareyi de bozabilir. Karşılaştırma görünümünde tuval boyunu ve oynatma hızını sabitleyin. Ardından animasyonu ikinci kez oynatıp başlangıç durumunun geri geldiğini doğrulayın.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/lovisdotio/motion2code/blob/0f003288997604487df04c1b7a0586900d3e36bb/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Bir videoyu incelemeden sıfırdan bir hareket tasarlıyorsanız GSAP rehberi yeterli olabilir. Motion2Code için ayırt edici ölçüt, karşılaştırma karesinde saptanan kaymanın hangi kod değişikliğiyle giderildiğini izleyebilmektir. Son teslim React tabanlı bir video hattına girecekse Remotion ile aktarım maliyetini de hesaba katın.

- **GreenSock GSAP Skills** — belirli bir videoyu yeniden kurmadan genel GSAP animasyon becerisi için.
- **Remotion** — React ile programatik video üretimi ve veri temelli sahneler için.
- **Lottie/After Effects** — tasarımcı kontrollü vektör animasyonlarını uygulamalara taşımak için.

## Karar özeti
- ✅ **Kullan:** Kısa, düz şekilli motion tasarımını düzenlenebilir web koduna çevirmek ve çıktıyı kaynak karelerle doğrulamak istiyorsan.
- ❌ **Kullanma:** Fotogerçekçi/3B klip, profesyonel kurgu ya da otomatik olarak kusursuz kare eşleşmesi bekliyorsan.
