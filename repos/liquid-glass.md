# liquid-glass — React için ışığı kıran cam efektli denetimler

**Repo:** https://github.com/bilalgursen/liquid-glass · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Liquid Glass UI, React için ışığı kıran cam görünümlü arayüz parçaları sunar. Düğme, sekme, menü, pencere, bildirim, tarih seçici, kaydırıcı ve form alanları WebGL2 ile çizilir; hareketleri dokunuşa göre şişer, birleşir veya esner. Paket kurmak yerine dosyaları shadcn komutuyla kendi projene kopyalarsın, yani kod senin olur ve istediğin gibi değiştirirsin. Her parça tek bir eylem için tasarlanmış: basmak, birleştirmek, kaydırmak, açmak gibi.

Bileşenler bir fiille adlandırılmış, bu da seçimi kolaylaştırıyor: `GlassSlideToConfirm` sürüklenir, `GlassAccordion` cam karoları ayırarak açılır, `GlassToaster` bildirimleri üst üste yığar. `sweepPage` ise bileşen değil, bütün sayfayı renkli bir dalganın arkasında değiştiren işlevdir. Kurulum tek `shadcn` komutudur; istersen `src/components/liquid-glass/` klasörünü elle kopyalarsın. Demo kaynağı her belge sayfasında olduğu gibi verilir.

## Kullanım alanları
- Ürün sayfasındaki ana düğmeye veya sekmeye dikkat çekici bir cam efekti vermek.
- "Dağıtılıyor… → Dağıtıldı" gibi süren işlemleri tek düğmede göstermek.
- Yanlışlıkla basılmaması gereken işlemlerde kaydırarak onay istemek.
- Mobil görünümlü web uygulamasına yüzen alt gezinme çubuğu eklemek.
- Mevcut Radix sekmelerine yalnız mercek efektini (`GlassLens`) uygulamak.
- Ajana hazır cam bileşenleri doğru biçimde kurdurmak.
- Tarih ve saat seçimini dönen tekerleklerle yaptırmak.
- Aramada birkaç sonuç katmanını tek alandan açmak.
- Bitmiş bir işlemden sonra sayfa geçişini renk dalgasıyla vurgulamak.

## Avantajlar
- **Geniş takım:** düğmeden tarih makarasına kadar 20'den fazla parça var ve her birinin canlı örnekli belge sayfası bulunuyor.
- **Kod sende kalır:** dosyalar projene kopyalanır, kütüphane güncellemesi arayüzünü habersiz değiştirmez.
- **Klavye düşünülmüş:** davranışların çoğu UI SDK üzerine kurulu; araç çubuğunda ok tuşları, tarih alanında yazarak giriş çalışıyor.
- **Ajan desteği:** `llms.txt` ve bir beceri, ajana hangi parçayı nasıl kuracağını söylüyor.
- **Türkçe belge sitesi var.**
- **MIT lisanslı:** ticari projede kullanılabilir.
- **Ne zaman kullanılmayacağı da yazıyor:** her bileşenin belgesinde uygun olan ve olmayan yerler ayrılmış.
- **Form davranışı korunuyor:** tarih tekerleği yazarak girişi ve klavyeyi destekliyor, yalnız gösteri değil.
- **Belge ajan için de üretiliyor:** derleme sırasında sayfalar İngilizce ve Türkçe hazırlanıyor, yanında Markdown ve `llms.txt` çıkıyor.
- **Büyük menüler tek gövdede toplanır:** `GlassMenu` alt menü, işaret kutusu, seçim grubu ve kısayolu destekliyor; ayrı efektler üst üste bindirilmiyor.

## Dezavantajlar
- **Dar kurulum koşulu:** React 19, Tailwind CSS v4 ve `@/` kısayolu gerekiyor. Vue, Svelte, Solid ve Angular sürümleri "yakında".
- **Bağımlılıksız sanma:** parçaların çoğu `@ui-sdk/core` ve `@ui-sdk/react` istiyor; paketsiz çalışanlar azınlıkta.
- **Ekran kartını yorabilir:** açık bir kayıtta, M4 Mac mini'de tanıtım sayfası açıkken sistem genelinde %55-67 GPU kullanımı ölçülmüş ([#128](https://github.com/bilalgursen/liquid-glass/issues/128)).
- **İlk etkileşim takılabilir:** Windows'ta WebGL programı hazırlanırken basmak arayüzü bekletebiliyor ([#191](https://github.com/bilalgursen/liquid-glass/issues/191)).
- **Okunabilirlik senin işin:** cam, arkasındaki renge göre değişir; karmaşık fotoğraf üstünde metin kaybolabilir.
- **Güncelleme elle:** kopyalanan dosyalara gelen düzeltmeleri kendin birleştirirsin.
- **Tek kişi sürdürüyor** ve GitHub sürümü yayımlanmıyor.
- **Hareket herkese uygun değil:** esneyen ve sayfayı eğen efektler bazı kullanıcılarda rahatsızlık yaratabilir; azaltılmış hareket ayarını ayrıca sına.
- **React Native yok:** mobil uygulama desteği yalnız açık istek (#181).
- **Küçük tasarım pürüzleri sürüyor:** boş etiketli seçim kutusu fazladan boşluk bırakıyor (#192).
- **Çok parça birlikte denenmeli:** her cam yüzeyin çizim yükü vardır; tek düğmenin akıcı olması bütün sayfanın akıcı kalacağını göstermez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **8.427** · Fork: **479** · Açık issue/PR: **13** · Son commit: [2026-12-27](https://github.com/bilalgursen/liquid-glass/commit/64e81488d06060c6e5d3a4625a25d8fcf31afc0b) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/bilalgursen/liquid-glass)
- Değerlendirme (2026-12-30): **aktif** — 29 Ekim 2026'da açıldı, son değişiklik 27 Aralık'ta. Performans düzeltmeleri PR olarak bekliyor. Belgeler ve açık kayıtlar incelendi, bileşenler yerelde ölçülmedi.

## Best practices
- **Senaryo:** Ana düğmeyi vurgulamak → **Nasıl kullanılır:** Sayfada bir iki cam parça kullan, geri kalanını düz bırak; efekt azaldıkça hem vurgu hem hız kazanır.
- **Senaryo:** Kaydetme durumu → **Nasıl kullanılır:** `GlassActionButton`ın başarı durumunu zamanlayıcıya değil gerçek sunucu yanıtına bağla, hata durumunu da göster.
- **Senaryo:** Okunabilirlik testi → **Nasıl kullanılır:** Aynı parçayı beyaz, siyah ve kalabalık fotoğraf üstünde dene; kontrast düşerse buzlu veya renkli seçeneğe geç.
- **Senaryo:** Hız testi → **Nasıl kullanılır:** Orta seviye bir Windows dizüstü ve telefonda, sayfa boştayken ve kaydırırken GPU kullanımına bak; WebGL2 kapalıyken ne göründüğünü de kontrol et.
- **Senaryo:** Güncel kalmak → **Nasıl kullanılır:** Kopyaladığın commit'i not et ve kendi değişikliklerini ayrı commit'lerde tut.
- **Senaryo:** Riskli işlem → **Nasıl kullanılır:** Hesap silme gibi yerde `GlassSlideToConfirm` kullan ama klavye için aynı işi yapan düz bir düğme de bırak.
- **Senaryo:** Ajanla kurulum → **Nasıl kullanılır:** `npx skills add bilalgursen/liquid-glass` ile beceriyi ekle ve ajandan camı yeniden yazmasını değil, dosyayı aynen kopyalamasını iste.
- **Senaryo:** Zor kontrol → **Nasıl kullanılır:** `GlassTabs` ve `GlassButtonGroup` parçalarını yalnız klavyeyle gez; odak halkasının cam üstünde açıkça göründüğünü doğrula.

## Alternatifler
- **shadcn/ui** — Cam efekti değil, sade ve geniş bir form ve arayüz takımı istiyorsan.
- **Radix UI** — Görünümü tamamen kendin çizeceksen ve yalnız erişilebilir davranış lazımsa.
- **CSS `backdrop-filter`** — Basit bulanıklık yetiyorsa; ışık kırılması olmaz ama çok daha hafiftir.
- **Motion** — Cam yerine yalnız akıcı geçiş ve yay hareketi istiyorsan.
- **liquid-glass-react** — Tek bir cam sarmalayıcı yetiyor, bütün bileşen takımına ihtiyaç duymuyorsan.

## Karar özeti
- ✅ **Kullan:** React 19 ve Tailwind v4 kullanan bir arayüzde birkaç etkileşimi gerçek cam efektiyle öne çıkarmak istiyorsan.
- ❌ **Kullanma:** Vue/Svelte kullanıyorsan, zayıf cihazlarda düşük GPU tüketimi şartsa veya bütün arayüzü camla kaplamayı düşünüyorsan.
