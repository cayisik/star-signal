# claude-skill — Kaydırmayla ilerleyen ürün hikâyeleri, mekân turları ve etkileşimli 3B web sayfaları için dört MotionSites becerisi

**Repo:** https://github.com/Motionsites-AI/claude-skill · **Dil:** JavaScript, Markdown ve Python · **Lisans:** MIT, Web Builder örnekleri ve medyası için özel koşullar

## Ne işe yarar?

Bir kahve markasının elinde kavurma sürecini gösteren iki kısa video, üç fotoğraf ve bir satış sayfası olduğunu düşünün. Ziyaretçi aşağı kaydırdıkça yeşil çekirdekler kavrulsun, paket kadraja girsin ve son sahnede sipariş düğmesi belirsin. MotionSites, kodlama ajanına böyle bir sayfayı nasıl kuracağını anlatıyor. Örnek tasarımların üretim talimatlarını, görüntüleri ekrana çizen JavaScript yardımcılarını ve sonucun tarayıcıda nasıl kontrol edileceğini aynı pakette topluyor. Sayfanın kodunu kullandığınız ajan yazıyor.

Dört beceri arasındaki seçim, ziyaretçinin neyi kontrol edeceğine bağlı. **Cinematic Scroll Websites** kaydırma konumunu filmin zamanına bağlıyor. **Walk-In** bir mekânın kapısından içeri girme hissi için kamera rotasını ve durakları planlıyor. **3D Website Builder** nesneyi farklı açılardan inceleyebilmek için Three.js ile canlı bir sahne kuruyor. **Web Builder** ise kısa bir tariften uygun örneği seçiyor, yazı düzenini ve görselleri markaya uyarlıyor. İsterseniz Lovable veya v0 gibi başka bir araçta kullanacağınız ayrıntılı bir metin de hazırlıyor.

Kahve örneğinde `scrub.js` içindeki `createFilm` fonksiyonuna iki klip ve üç sabit kare verirsiniz. İlk fotoğraf başlangıcı, ikincisi iki klibin birleştiği anı, üçüncüsü finali gösterir. `film.draw(1.5)` ikinci klibin ortasına karşılık gelir. Bu ayrım metin yazarı için de işe yarar. “Kavurma profili” açıklamasını ilk klibe, paket ağırlığını ikinciye bağlayabilirsiniz. Ziyaretçi geri kaydırdığında açıklama da görüntüyle birlikte önceki aşamaya dönebilir.

Claude Code içinde önce `/plugin marketplace add Motionsites-AI/claude-skill`, ardından `/plugin install motionsites-web-builder@motionsites` komutuyla dört beceriyi birlikte kurabilirsiniz. Claude masaüstünde sürüm sayfasından istediğiniz ZIP dosyasını yükleyip kod çalıştırma özelliğini açmanız gerekiyor. Codex veya Cursor kullanıyorsanız repoyu klonlayıp ajanı `plugins/motionsites-web-builder/skills` altındaki ilgili `SKILL.md` dosyasına yönlendirebilirsiniz. Çıktı tek bir HTML dosyası olabileceği gibi mevcut React, Next.js veya Vite projesine de eklenebilir.

## Kullanım alanları

- **Ürün lansmanı.** Bir kulaklığın parçalarını sırayla ayırıp her parçanın işlevini yanında açıklayabilir, satın alma bağlantısını sahnenin dışında sürekli erişilebilir tutabilirsiniz.
- **Otel tanıtımı.** Sokaktan lobiye, oradan terasa uzanan çekimi duraklara bölerek her noktada ilgili oda tipini veya rezervasyon bilgisini gösterebilirsiniz.
- **Sanatçı portfolyosu.** Walk-In paketindeki Ghost Gallery örneğinde ziyaretçi kıvrımlı bir koridorda ilerler. Eser fotoğraflarını kullanarak fiziksel bir galeri çekmeden benzer bir sergi kurabilirsiniz.
- **Tasarım değerlendirmesi.** Mevcut ana sayfanın ekran görüntüsünü alıp aynı içerikle yeni bir açılış bölümü hazırlatabilir, iki sürümde ürün adının ve ana eylemin ne kadar kolay bulunduğunu karşılaştırabilirsiniz.

## Avantajlar

- **Örneklerin seçim gerekçesi görülebiliyor.** Web Builder dizininde 16 tasarımın yerleşimi, etkileşimi ve kapsamı açıklanıyor. Yalnızca ilk ekranı değiştirecekseniz birkaç bölümden oluşan bir ajans sitesini baştan kurmanız gerekmiyor.
- **Film yüklenirken içerik gösterilebiliyor.** Kaydırma yardımcısı en yakın sabit kareyi çiziyor. Tarayıcı video karelerini çözmek için gereken WebCodecs arayüzünü desteklemiyorsa ziyaretçi aşamaları fotoğraflarla takip edebiliyor.
- **3B sahne cihazın hızına uyum sağlıyor.** `stage.js` uzun süre yavaş çizim algıladığında piksel oranını kademeli olarak düşürüyor. Sekme gizlendiğinde çizimi durduruyor. WebGL başlatılamazsa sayfaya `no-3d` sınıfı ekliyor.
- **Görsel kontrol somut bir teslim adımı.** Web Builder ajandan masaüstü ve telefon görüntülerini açmasını, en zayıf iki noktayı düzeltmesini ve tekrar görüntü almasını istiyor. Kontrol yapılamadıysa bunu açıkça bildirmesini de söylüyor.

## Dezavantajlar

- **Çekim kalitesi sonucu belirliyor.** Bir klibin sonuyla diğerinin başlangıcında kamera açısı değişirse kaydırırken görüntü sıçrıyor. Paket ücretsiz olsa da uyumlu çekimler, özel model üretimi, ajan kullanımı ve video trafiği maliyet yaratabilir.
- **Dış kaynaklara bağımlılık var.** `scrub.js` MP4 ayrıştırıcısını unpkg üzerinden bir arka plan işçisine yüklüyor. Harici betikleri sınırlayan bir sitede bu bağlantıyı ve kliplerin farklı alan adlarından okunabildiğini ayrıca sınamak gerekiyor.
- **Lisansın istisnası önemli.** [Lisans metni](https://github.com/Motionsites-AI/claude-skill/blob/325d8ba/LICENSE) Web Builder içindeki `examples` ve `media` klasörlerini ve bağlantılı medyayı MIT kapsamından ayırıyor. Bunları beceriyle müşteri sitesi üretirken kullanabilirsiniz. İstem veya medya koleksiyonu olarak yeniden dağıtamaz ya da satamazsınız.
- **Kurulumda ayrıştırıcı farkı var.** Ruby YAML ile dört dosyanın başlığını okuduğumda yalnızca `walk-in/SKILL.md` üçüncü satırda hata verdi. Açıklamadaki iki nokta işareti nedeniyle katı okuyucular bu beceriyi yükleyemeyebilir. [PR #11](https://github.com/Motionsites-AI/claude-skill/pull/11) açıklamayı tırnak içine almayı öneriyor.

## Repo sağlığı

- **Veri tarihi 2026-12-31:** Son commit: 2026-12-28 · Yıldız: **4.614** · Açık issue: 3 · Son sürüm: [v3.2.0](https://github.com/Motionsites-AI/claude-skill/releases/tag/v3.2.0)
- Değerlendirme: aktif. 31 Aralık 2026 kontrolünde GitHub’ın gösterdiği altı açık kaydın üçü değişiklik önerisiydi. Son sürüm sekiz örnekle 3B becerisini ekledi. README 39 tasarım duyuruyor. Dört dizinde sırasıyla 10, 7, 8 ve 16 örnek var. Moss Island gibi tasarımlar birden fazla dizinde geçtiği için dosya toplamı benzersiz tasarım sayısını vermiyor. Kaynak kodunu ve YAML başlıklarını inceledim. Eklentiyi Claude içinde kurmadım, örnek sitelerde cihaz performansı ölçmedim.

## Best practices

- **Senaryo:** Mobilde paket kadrajdan çıkıyor. → **Nasıl kullanılır:** `focus` fonksiyonuyla dar ekranda hangi yatay noktanın görünür kalacağını sahneye göre değiştirin. Üç sabit kareyi de dikey ekranda kontrol edin. Etiket hâlâ kesiliyorsa `contain` seçeneğini deneyin.
- **Senaryo:** Ürün sayfası eski bir telefonda açılıyor. → **Nasıl kullanılır:** Önce ürün fotoğrafını ve fiyatı HTML içinde gösterin. İlk başarılı çizimden sonra `is-3d` sınıfıyla sahneyi açın. Grafik bağlamı kaybolduğunda fotoğrafın geri geldiğini ve sipariş düğmesinin çalıştığını doğrulayın.
- **Senaryo:** Açılış animasyonu geç bitiyor. → **Nasıl kullanılır:** Playwright ve Chromium kuruluysa Web Builder klasöründe `python scripts/shoot.py index.html shots/ --wait 4` çalıştırın. Çıktı dizinini açıkça verin. [PR #2](https://github.com/Motionsites-AI/claude-skill/pull/2) bekleme değerinin dizin adı sayılabildiğini gösteriyor. İlk 350 milisaniyedeki görüntüyü son kareyle karşılaştırın, raporda yüklenmeyen dosyaları ve yatay taşmayı kontrol edin.

## Alternatifler

- **[scroll-craft](https://starsignal.wintern.dev/repos/scroll-craft/)** — Uzun bir anlatıda her bölüm için özgün bir kaydırma etkileşimi tasarlamak istiyorsanız seçin.
- **[juliobsz-skills](https://starsignal.wintern.dev/repos/juliobsz-skills/)** — Kısa bir tariften görsel kimlik geliştirip tüm siteyi tarayıcıda puanlayarak iyileştirmek istiyorsanız seçin.

## Karar özeti

- ✅ **Kullan:** Ürününüzü veya mekânınızı anlatacak görüntüleriniz varsa ve ziyaretçinin hikâyeyi kaydırarak ya da nesneyi döndürerek keşfetmesini istiyorsanız.
- ❌ **Kullanma:** Ziyaretçinin tek işi hızlıca fiyat bulmaksa veya örnekleri kendi medya koleksiyonunuz olarak dağıtmayı planlıyorsanız.
