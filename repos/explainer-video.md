# explainer-video — Kodla seslendirmeli açıklayıcı video hazırlayan ajan becerisi

**Repo:** https://github.com/doorlessai/explainer-video · **Dil:** HTML · **Lisans:** MIT

## Ne işe yarar?
Kodlama ajanı anlatımı Three.js ve Canvas sahnelerine dönüştürür. Chromium kareleri üretir, FFmpeg ses ve görüntüyü 1080p MP4 dosyasında birleştirir.

Mimari belgede zamanın nasıl ilerlediğini anlatan bölümle stil dizinini birlikte okuyun. Stil seçimi kadrajı etkiler. Belirli bir anda hangi nesnenin nerede olacağını belirleyen zaman sözleşmesi ise farklı hızlarda kare üretildiğinde aynı hareketi yeniden kurabilmenin temelidir. İlgili dosyalar — [docs/ARCHITECTURE.md](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/docs/ARCHITECTURE.md) ve [styles/INDEX.md](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/styles/INDEX.md).

**Kurulum notu.** [package.json](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `playwright-core` ve `three` yer alıyor. Paketin tanımladığı betikler arasında `build:catalog`, `build:gallery`, `build:readmes` ve `build:cards` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/doorlessai/explainer-video/tree/be559f988bb6f46134d199ba865d2df65f42a708) GitHub tarafından listelenen 1285 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `docs/` (822), `styles/` (401) ve `core/` (39). `docs/` altında en sık görülen uzantıların dağılımı 283 `.jpg`, 175 `.js` ve 170 `.webp`. Test adlandırmasına uyan 3 kaynak dosyası arasında [core/tests/run-all-tests.mjs](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/core/tests/run-all-tests.mjs) ve [core/tests/repo-ingest.test.mjs](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/core/tests/repo-ingest.test.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

Sekiz koleksiyona dağılmış 133 stil arasından seçim yapmadan önce tek bir sahnenin gereksinimini tarif etmek yararlı. Eksenlerdeki değerlerin hassas okunması gerekiyorsa düz çizimle başlayın. Ürünün arkasındaki bağlantı noktasını göstermek istiyorsanız kamera hareketi anlam kazanır. Aynı sahnede ikisini birden çözmek, kameranın döndüğü anda grafikteki değerleri okumayı zorlaştırabilir.

Grafiğin üzerine gelen sayı etiketinin hangi karede okunmaya başladığını işaretleyin. Çubuk hâlâ uzarken nihai değer görünüyorsa izleyici o anki yüksekliği bu değerle eşleştirebilir. Seslendirmede verilen sayıyla ekranda sabit kalan ilk kareyi eşleştirmek daha açık bir anlatım sağlar.

## Kullanım alanları
- Ürün modelini döndürerek göstermek.
- Bir grafiği adım adım açıklamak.
- Bir dersin altyazılı sürümünü hazırlamak.

## Avantajlar
- 133 şablon başlangıç noktası sunar.
- Etiketleri sahne kodunda düzeltebilirsiniz.
- Yerel render için ücretli video API’si gerekmez.

## Dezavantajlar
- Kodlama ajanının ücretleri ayrı olabilir.
- edge-tts ile seslendirme internet gerektirir.
- Çakışma denetimi grafikteki sayıların doğruluğunu sınamaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **7.328** · Fork: **1.161** · Açık issue/PR: **4** · Son commit: [2026-12-28](https://github.com/doorlessai/explainer-video/commit/342e7a0d4ec2924d45d6bac742a09133706b5198) · Son sürüm: yok · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/doorlessai/explainer-video)
- Değerlendirme (2026-12-28): Aktif. Son değişiklikler galeri ve rehberlere odaklanıyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/doorlessai/explainer-video/commits/be559f988bb6f46134d199ba865d2df65f42a708/) 2026-12-16 ile 2026-12-29 arasındaki 10 ayrı güne dağılıyor. Bunların 6 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-28 · 723786a](https://github.com/doorlessai/explainer-video/commit/723786a1da18b45e5690606d36c538f0a14d1106) — 2 dosyada 35 satır eklenmiş, 6 satır silinmiş. Değişen dosyalar — `core/repo-ingest.mjs` ve `core/tests/repo-ingest.test.mjs`.

- [2026-12-28 · 0201de4](https://github.com/doorlessai/explainer-video/commit/0201de426fe35a2cdfd09973200e7d704462eb13) — 7 dosyada 47 satır eklenmiş, 17 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `core/tests/repo-ingest.test.mjs` ve `core/repo-ingest.mjs`.

- [2026-12-28 · c90785a](https://github.com/doorlessai/explainer-video/commit/c90785a60f8e54cf42e13e2220d911a27937d0de) — 5 dosyada 37 satır eklenmiş, 21 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `core/tests/repo-ingest.test.mjs` ve `core/runtime/repo-payload.js`.

## Best practices

**Zaman çizelgesini nasıl okuyabilirsiniz?**

Bir eğitim videosunda ekrandaki sayı, duyulan sayı ve altyazı aynı olayı aynı anda açıklamalı. Sekiz saniyelik bir anlatım parçasında saniyede 30 kare seçtiğinizi düşünün. Toplam 240 kare elde edersiniz. Sıfırdan numaralandırılan dizide son kare 239’dur. İkinci sahneyi ilk sahnenin son karesini yeniden kullanarak başlatırsanız geçişte kısa bir duraklama görünebilir. Zamanları saniye ve kare numarasıyla birlikte tutmak, özellikle farklı hızlarda alınmış iki kaydı karşılaştırırken bu tür kaymaları görünür kılar.

Altyazı dosyasını sonradan güncellemek seslendirme zamanını değiştirmez. Çeviride bir cümle uzadığında önce o cümleyle ilişkili görsel işareti belirleyin. İşaretin görülmesi gereken anı koruyup önceki boşluğu kısaltmak bazen bütün filmi yeniden zamanlamaktan daha iyi sonuç verir. Anlatıcı yeni konuya geçtiği hâlde eski grafik hâlâ görünüyorsa izleyen kişi iki veri kümesini birbirine karıştırabilir. Sahne sınırlarını ses kaydındaki doğal nefes aralarıyla birlikte okuyun.

- **Senaryo:** Grafik → **Nasıl kullanılır:** Önce tek sahne üretin ve eksenleri kaynak tabloyla karşılaştırın.
- **Senaryo:** Çeviri → **Nasıl kullanılır:** En uzun altyazıyı küçük ekranda kontrol edin.

**Uygulama örneği.** Bir satış grafiğinde 80’den 100’e çıkan çubuğu düşünün. Artış 20 birim, oran yüzde 25. Anlatıcı yüzde 20 derse eksen ve etiketler kusursuz görünse bile film hatalıdır. Senaryoda sayıyı, söylenecek cümleyi ve çubuğun son yüksekliğini aynı satıra yazın. Önce sessiz izleyip artışın yönünü okuyun. Ardından ekranı kapatıp sesin aynı sonucu anlattığını denetleyin. Böylece veri hatasını sahne zamanlamasından ayırabilirsiniz.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [docs/CHANGELOG.md](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/docs/CHANGELOG.md) ve [docs/CONTRIBUTING.md](https://github.com/doorlessai/explainer-video/blob/be559f988bb6f46134d199ba865d2df65f42a708/docs/CONTRIBUTING.md).

## Alternatifler

- **[cinecode](https://star-signal.winternai.workers.dev/repos/cinecode/)** — Bir filmi sahne sahne kodlamak ve her karenin nasıl çizildiğini ajanla birlikte değiştirmek isteyenler için uygun.
- **[explainroo](https://star-signal.winternai.workers.dev/repos/explainroo/)** — yerel araçlarla anlatımlı video ve ürün demosu üreten kodlama ajanı iş akışı.
- **[stickman-video-director](https://star-signal.winternai.workers.dev/repos/stickman-video-director/)** — AI ajanına tek mesajla çubuk adam (stickman) anlatım videosu çektiren Agent Skill.
- **[true-story-video](https://star-signal.winternai.workers.dev/repos/true-story-video/)** — Birincil kaynaklardan kısa belgesel hazırlayan ajan becerisi.

## Karar özeti
- ✅ **Kullan:** Sık güncellenen grafiklerle kısa videolar hazırlıyorsan.
- ❌ **Kullanma:** Tüm kurguyu görsel zaman çizelgesinde yapmak istiyorsan.
