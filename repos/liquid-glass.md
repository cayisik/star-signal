# liquid-glass — React için ışığı kıran cam efektli denetimler

**Repo:** https://github.com/bilalgursen/liquid-glass · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Liquid Glass UI, React için ışığı kıran cam görünümlü arayüz parçaları sunar. Düğme, sekme, menü, pencere, bildirim, tarih seçici, kaydırıcı ve form alanları WebGL2 ile çizilir; hareketleri dokunuşa göre şişer, birleşir veya esner. Paket kurmak yerine dosyaları shadcn komutuyla kendi projene kopyalarsın, yani kod senin olur ve istediğin gibi değiştirirsin. Her parça tek bir eylem için tasarlanmış: basmak, birleştirmek, kaydırmak, açmak gibi.

## Kullanım alanları
- Ürün sayfasındaki ana düğmeye veya sekmeye dikkat çekici bir cam efekti vermek.
- "Dağıtılıyor… → Dağıtıldı" gibi süren işlemleri tek düğmede göstermek.
- Yanlışlıkla basılmaması gereken işlemlerde kaydırarak onay istemek.
- Mobil görünümlü web uygulamasına yüzen alt gezinme çubuğu eklemek.
- Mevcut Radix sekmelerine yalnız mercek efektini (`GlassLens`) uygulamak.
- Ajana hazır cam bileşenleri doğru biçimde kurdurmak.

## Avantajlar
- **Geniş takım:** düğmeden tarih makarasına kadar 20'den fazla parça var ve her birinin canlı örnekli belge sayfası bulunuyor.
- **Kod sende kalır:** dosyalar projene kopyalanır, kütüphane güncellemesi arayüzünü habersiz değiştirmez.
- **Klavye düşünülmüş:** davranışların çoğu UI SDK üzerine kurulu; araç çubuğunda ok tuşları, tarih alanında yazarak giriş çalışıyor.
- **Ajan desteği:** `llms.txt` ve bir beceri, ajana hangi parçayı nasıl kuracağını söylüyor.
- **Türkçe belge sitesi var.**
- **MIT lisanslı:** ticari projede kullanılabilir.

## Dezavantajlar
- **Dar kurulum koşulu:** React 19, Tailwind CSS v4 ve `@/` kısayolu gerekiyor. Vue, Svelte, Solid ve Angular sürümleri "yakında".
- **Bağımlılıksız sanma:** parçaların çoğu `@ui-sdk/core` ve `@ui-sdk/react` istiyor; paketsiz çalışanlar azınlıkta.
- **Ekran kartını yorabilir:** açık bir kayıtta, M4 Mac mini'de tanıtım sayfası açıkken sistem genelinde %55-67 GPU kullanımı ölçülmüş ([#128](https://github.com/bilalgursen/liquid-glass/issues/128)).
- **İlk etkileşim takılabilir:** Windows'ta WebGL programı hazırlanırken basmak arayüzü bekletebiliyor ([#191](https://github.com/bilalgursen/liquid-glass/issues/191)).
- **Okunabilirlik senin işin:** cam, arkasındaki renge göre değişir; karmaşık fotoğraf üstünde metin kaybolabilir.
- **Güncelleme elle:** kopyalanan dosyalara gelen düzeltmeleri kendin birleştirirsin.
- **Tek kişi sürdürüyor** ve GitHub sürümü yayımlanmıyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **8.427** · Fork: **479** · Açık issue/PR: **13** · Son commit: [2026-12-27](https://github.com/bilalgursen/liquid-glass/commit/64e81488d06060c6e5d3a4625a25d8fcf31afc0b) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/bilalgursen/liquid-glass)
- Değerlendirme (2026-12-30): **aktif** — 29 Ekim 2026'da açıldı, son değişiklik 27 Aralık'ta. Performans düzeltmeleri PR olarak bekliyor. Belgeler ve açık kayıtlar incelendi, bileşenler yerelde ölçülmedi.

## Best practices
- **Senaryo:** Ana düğmeyi vurgulamak → **Nasıl kullanılır:** Sayfada bir iki cam parça kullan, geri kalanını düz bırak; efekt azaldıkça hem vurgu hem hız kazanır.
- **Senaryo:** Kaydetme durumu → **Nasıl kullanılır:** `GlassActionButton`ın başarı durumunu zamanlayıcıya değil gerçek sunucu yanıtına bağla, hata durumunu da göster.
- **Senaryo:** Okunabilirlik testi → **Nasıl kullanılır:** Aynı parçayı beyaz, siyah ve kalabalık fotoğraf üstünde dene; kontrast düşerse buzlu veya renkli seçeneğe geç.
- **Senaryo:** Hız testi → **Nasıl kullanılır:** Orta seviye bir Windows dizüstü ve telefonda, sayfa boştayken ve kaydırırken GPU kullanımına bak; WebGL2 kapalıyken ne göründüğünü de kontrol et.
- **Senaryo:** Güncel kalmak → **Nasıl kullanılır:** Kopyaladığın commit'i not et ve kendi değişikliklerini ayrı commit'lerde tut.

## Alternatifler
- **shadcn/ui** — Cam efekti değil, sade ve geniş bir form ve arayüz takımı istiyorsan.
- **Radix UI** — Görünümü tamamen kendin çizeceksen ve yalnız erişilebilir davranış lazımsa.
- **CSS `backdrop-filter`** — Basit bulanıklık yetiyorsa; ışık kırılması olmaz ama çok daha hafiftir.

## Karar özeti
- ✅ **Kullan:** React 19 ve Tailwind v4 kullanan bir arayüzde birkaç etkileşimi gerçek cam efektiyle öne çıkarmak istiyorsan.
- ❌ **Kullanma:** Vue/Svelte kullanıyorsan, zayıf cihazlarda düşük GPU tüketimi şartsa veya bütün arayüzü camla kaplamayı düşünüyorsan.
