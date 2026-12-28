# textglide — PDF.js'in metin seçimini devralıp tek temiz kontur çizen ve metni paragraflar halinde kopyalatan, 31 KB bağımlılıksız eklenti

**Repo:** https://github.com/exezbcz/textglide · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
textglide, ücretsiz ve açık kaynak bir eklentidir (add-on): PDF.js'in görünmez metin katmanı seçimini devralır ve her karakterin konumundan çalışarak tek temiz bir seçim konturu (outline) çizer; kopyalanan metin satır sonları ve tirelerle değil, paragraflar halinde çıkar. PDF.js seçimini denklemlerde yamalı kutulara, boşluklarda duran sürüklemeye ve tarayıcıdan dışa aktarılmış PDF'lerde sayfanın her yerine yayılan seçime dönüştüren sorunları giderir. 31 KB, bağımlılık yoktur; her şey tarayıcıda çalışır ve testler PDF.js 6.5 ile Chromium/WebKit'te yapılmıştır.

## Kullanım alanları
- PDF.js görüntüleyicide temiz seçim: `attachTextglide(pdfViewer)` tek çağrıyla; zoom, sayfa geri dönüşümü, tümünü seç ve belge değişimi otomatik yönetilir
- Özel görüntüleyici bileşenleri: `createPdfSelection` ile sayfaları `registerPage` etme (react-pdf gibi üst katmanlar dahil), `getSelection` ile temiz metin ve karakter aralıklarını alma
- Çok sütunlu ve çok sayfalı seçim: sürükleme sütunda kalır, filigran/kenar damgaları dışarıda bırakılır; sayfalar arası seçim otomatik kaydırma ile sürer
- Matematik ağırlıklı belgeler: kesirler, matrisler, kökler ve büyük parantezler tek şekil altında; formüller karakter olarak kopyalanır (LaTeX değil)
- Klavye ve dokunma: çift tıklama sözcük, üç tıklama satır, dört tıklama paragraf; Shift+tık, Shift+ok, Cmd/Ctrl+A; dokunmada uzun basma sistemi tutamaçlarıyla
- Kaydedilmiş vurgular: `renderHighlightSvg` / `buildHighlightSilhouette` ile aynı şekilli vurguları kendi renderer'ınızda çizme ve CSS değişkenleriyle tema

## Avantajlar
- Tek şekil, çakışan kutu yok: tüm kutular tek kontura birleşir, üst üste koyulaşma biter; duraklama boşluğu seçimi bölmez — önce satır, sonra harf eşleşir
- Temiz kopya: tireli sözcükleri ve sarılmış satırları birleştirir, ligatürleri ve bölünmüş aksanları onarır; kopya olayı kendi başına yanıtlanır (özel kopya için capture listener yolu belgeli)
- Hafif ve hızlı: PDF.js'in ~570 KB'ına 31 KB (küçültülmüş+gzip) ekler; 3.000 sözcüklü sayfada sürükleme ana iş parçacığında %67 daha az iş, kısa sayfalarda yaklaşık aynı
- İki API yolu: hazır `PDFViewer` için tek satırlık `attachTextglide`, özel görüntüler için tam `createPdfSelection` denetleyicisi; izinli belgeler (`enablePermissions`) PDF.js davranışını korur
- Her şey tarayıcıda: dosya makinenizden çıkmaz; yerinde deneme sayfası kendi PDF'inizle çalışır, sayfa okuması belgeli ve tekrarlanabilir kıyaslar (`bench/`) var
- MIT lisans, tek bağımlısız paket; testler birim + Chromium/WebKit e2e, sürüm notları ve bilinen boşluklar dürüstçe listeli

## Dezavantajlar
- Çok yeni ve tek katkıcı: 22 Aralık 2026'da açıldı, v0.1.1 23 Aralık'ta; 1 katkıcı, 177 yıldız, 7 fork — bakım riski tek kişide, 0.1.x olgunluğu zayıf
- Kapsam sınırları: Firefox henüz kapsanmıyor; dokunma tutamaçları gerçek iOS/Android cihazlarda test edilmedi; taranmış PDF'ler önce OCR (metin tanıma) ister, PDF.js'te de öyle
- Bilinen boşluklar: kesir parçaları yanlış sırada gelebilir, satır sonundaki gerçek tire birleşmede kaybolur ("full-width" → "fullwidth"), yatay sayfada iki sütun bazen düz okunur, 90° dönmüş metinde satır sırası şaşabilir
- PDF.js sürümü şart: 5.6.83-6.2.107 ciddi güvenlik açığı (GHSA-hq66-cqwq-w95j) taşır — 6.2.108+ gerekir, özellikle kullanıcıların kendi dosyalarını açtığı yerlerde; test 6.5 / 5.7 ile
- Maliyet: her sayfa PDF.js çizdikten sonra bir kez okunur (sıradan sayfada 5-7 ms, 3.000 sözcükte ~35 ms); çok sayfalı belgelerde ilk yükleme fark edilir
- Formüller LaTeX değil: kopya karakter karakterdir, kesir/drag sırasında birkaç karakter geri adım görülebilir; paragraf sonları boşluklardan çıkarılır, matematik ağırlıklı PDF'te biri kaybolabilir

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **177** · Fork: **7** · Açık issue: **4** · Son commit: [2026-12-23](https://github.com/exezbcz/textglide/commit/ed2d954e94006eaddadad94aa367e785382a24b8) · Son sürüm: [v0.1.1](https://github.com/exezbcz/textglide/releases/tag/v0.1.1) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/exezbcz/textglide)
- Değerlendirme (2026-12-27): **aktif** — 22 Aralık'ta açıldı, 23 Aralık'ta v0.1.1; tek katkıcı ve dört gündür yeni commit yok, olgunluk henüz kanıtlanmadı.

## Best practices
- **Senaryo:** PDF.js görüntüleyiciye ekleme → **Nasıl kullanılır:** `import { attachTextglide }` ve `import "textglide/styles.css"` ile `attachTextglide(pdfViewer)` çağırın; izinli belge kullanıyorsanız `enablePermissions` değerini de geçin
- **Senaryo:** Özel bileşenler (react-pdf vb.) → **Nasıl kullanılır:** Sayfa canvas + metin katmanı bittikten sonra `registerPage` edin, zoom sonrası yeniden kaydedin; sökülmede `unregister()`, belge değişiminde `selection.reset()` çağırın
- **Senaryo:** Temiz kopyayı özelleştirme → **Nasıl kullanılır:** Kopya için `window` üzerinde capture listener ekleyip `preventDefault()` çağırın; textglide kendi seçimi varken Cmd/Ctrl+C'yi kendisi yanıtlar
- **Senaryo:** Güvenlik güncellemesi → **Nasıl kullanılır:** PDF.js 6.2.108+ kullanın (5.6.83-6.2.107'de GHSA-hq66-cqwq-w95j var); testler 6.5 ve eski kurulumlarda 5.7 ile yapıldı
- **Senaryo:** Vurgular ve tema → **Nasıl kullanılır:** Kaydedilmiş vurgular için `renderHighlightSvg` kullanın, renkleri `--textglide-color`/`--textglide-opacity` CSS değişkenlerinden verin; kenar çubuğu isterseniz `marginMarkers: true`

## Alternatifler
- **PDF.js'in yerleşik metin katmanı** — ek bağımlılık istemiyorsan; karşılığında denklemlerde yamalı kutular, boşlukta duran seçim ve kirli kopya kabul gerekir
- **react-pdf** — React bileşenleriyle PDF görüntüleme istiyorsan; metin seçimi yine PDF.js katmanına dayanır, textglide overlayHost ile üzerine eklenebilir
- **PDFium tabanlı görüntüleyiciler (örn. üzerinden derlenenler)** — tarayıcı dışı, sunucu tarafı PDF işleme lazımsa; textglide yalnızca tarayıcıda ve PDF.js'e özel
- **Kendi seçim mantığınız** — tek sütunlu, denklemsüz basit belgeler yeterliyse; sütun/drag-boşluk/kopya temizliği işini kendiniz yaparsınız

## Karar özeti
- ✅ **Kullan:** PDF.js tabanlı görüntüleyicinizde metin seçimi denklem/sütun/boşluk yüzünden kırılıyorsa ve temiz paragraf kopyası 31 KB'lık bağımlılıksız eklentiyle geliyorsa; PDF.js 6.2.108+ kullanıyorsan.
- ❌ **Kullanma:** Firefox'u ya da gerçek mobil dokunma tutamaçlarını üretimde şart koşuyorsan; taranmış (OCR'siz) PDF'lerde seçim bekliyorsan; 0.1.x tek katkıcılı paketi kritik üründe tek başına bırakacaksan.
