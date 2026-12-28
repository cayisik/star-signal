# Univer — Apache-2.0 çekirdekli, tarayıcı ve Node.js'te çalışan açık kaynak Office SDK'sı (Sheets, Docs, formül ve render motoru)

**Repo:** https://github.com/dream-num/univer · **Dil:** TypeScript · **Lisans:** Apache-2.0 (çekirdek; bazı modüller ticari)

## Ne işe yarar?
Univer, kendi ürününün içine çalışma sayfası (Sheets) ve doküman (Docs) düzenleyicisi gömmek isteyenler için TypeScript ile yazılmış bir Office SDK'sıdır. İçinde içerik modeli, komut/geri al sistemi, formül motoru, Canvas tabanlı render motoru, eklenti mimarisi ve Facade API'leri (uygulamaya dönük API) var; tarayıcıda editör olarak ya da Node.js'te arayüzsüz (headless) hesaplama için kullanılabiliyor. Proje kendini giderek "AI ofis" konumuna taşıyor: açık kaynak çekirdek; grafik, pivot tablo, XLSX/DOCX dönüştürme, gerçek zamanlı iş birliği, Slides/PDF ve AI SDK ise ayrı satılan ticari modüller.

## Kullanım alanları
- Web uygulamasına gömülebilir Excel benzeri çalışma sayfası editörü eklemek (hücre stili, birleştirme, formüller, filtre, sıralama, koşullu biçimlendirme, veri doğrulama)
- Tarayıcıda zengin metin/doküman düzenleyici (Docs: paragraf, liste, bağlantı, yorum, çizim)
- Node.js'te arayüzsüz (headless) hesap motoru: formül yeniden hesaplama, anlık görüntü (snapshot) düzenleme, otomatik tablo işleri
- Kendi eklentisi/özelliği olan özel bir Office editörü geliştirmek (komut, değişiklik kaydı, geri al/yinele altyapısı hazır)
- Uygulama kodunun veya bir ajanın Facade API üzerinden aynı çalışma kitabına hücre yazıp formül sonucu okuması (örnek: teklif/fiyat tablosu)
- Ticari lisansla birlikte gerçek zamanlı iş birliği, XLSX/DOCX/PPTX içe/dışa aktarma ve AI ajan araçlarını aynı SDK'ya eklemek

## Avantajlar
- Lisans dostu çekirdek: Sheets ve Docs düzenleme, formül ve render motoru Apache-2.0; ticari uygulamada ücretsiz kullanılabiliyor
- Olgun mimari: eklenti sınırları, bağımlılık enjeksiyonu, komut/mutasyon ayrımı, çoklu özellikli düzenlemelerde bileşik geri al/yinele ve tipli Facade API'leri
- Tek çekirdek hem tarayıcı hem Node.js: aynı içerik modeli ve hesaplama editörde, sunucuda ve ajanlarda yeniden kullanılıyor
- Yerleşik formül motoru ve Canvas render: hücre içi zengin metin, filtre, veri doğrulama gibi temel özellikler kutuyla geliyor (preset/plugin ile açılıyor)
- Olgunluk sinyali güçlü: 32,7 bin yıldız, 845 izleyici, aktif geliştirme, GitHub/Discord topluluğu ve düzenli sürümler; arşivlenen Luckysheet'in resmi devamı konumunda
- Ticari basamak net: istekler büyürse (grafik, pivot, iş birliği, dosya dönüştürme) aynı mimari üzerinde lisansla yükseltilebiliyor

## Dezavantajlar
- "Açık kaynak" sınırı sıkı: XLSX/DOCX/PPTX içe-dışa aktarma, grafikler, pivot tablolar, yazdırma, gerçek zamanlı iş birliği, Server SDK, AI SDK, Slides/PDF ve ilişkisel tablolar ticari; ücretsiz katman (Freemium) filigran ve kullanım sınırlı, yalnızca geliştirme/test için
- Fiyat: Business planı aylık 99 $ / yıllık 1.000 $'dan başlıyor (25 iş birliği bağlantısı, aylık ~5.000 dışa aktarma); iş birliği ve dönüştürme bir arka uç (Server SDK) gerektiriyor
- Öğrenme eğrisi dik: onlarca `@univerjs/*` paketi, preset/plugin modu, bağımlılık enjeksiyonu ve komut sistemi; sürümler aynı hizada tutulmalı, bağımsız paketlerde uyumluluk tablosu var
- Hızlı ve kırıcı olabilen sürüm temposu: kararlı 1.6.3 ile birlikte 1.7.0 alpha'lar; sık sürüm, API kararlılık politikası okunmadan dahili uzatma noktalarına bağlanmak riskli
- Excel uyumluluğu ve performans iddiaları temkinli: rakip GRID'in kendi kıyaslamasında Univer 1.4.0, 497 Excel fonksiyonunun 96'sında tam eşleşiyor (%91,2); bağımsız doğrulama sınırlı
- Büyük mono-repo ve bağımlılık yükü: Node >=22.18 gerekli (headless için >=18.17), React 18 tabanlı arayüz, `Intl.Segmenter` polyfill ihtiyacı, paket boyutu/performans ayarı gerektirir

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **32.738** · Fork: **2.833** · Açık issue/PR: **200** (95 issue + 105 PR) · Son commit: **2026-12-23** · Son sürüm: **v1.6.3** (2026-12-05; en son etiket v1.7.0-alpha.2, 2026-12-17) · Son push: 2026-12-23 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — son commit 2026-12-23 (23 Aralık 2026), son push aynı gün, kararlı sürüm 5 Aralık'ta çıktı; 2.100'den fazla kapatılmış issue ve haftalık sürüm temposu var.

## Best practices
- **Web uygulamasına tablo gömme →** `pnpm add @univerjs/presets @univerjs/preset-sheets-core`; kapsayıcıyı `height: 100vh` yap, `createUniver` ile preset başlat, `univerAPI.createWorkbook({})` çağır; bileşen kalkınca `univer.dispose()` et.
- **Uygulama verisini sayfaya bağlama →** `createWorkbook` sonrası `LifecycleStages.Steady` olayını bekle; `sheet.getRange('A1:D4').setValues(...)` ile yaz, formül sonucu için `univerAPI.getFormula().onCalculationResultApplied()`'ı dinle; kaydetmek için `workbook.save()` JSON snapshot'ını kendi veritabanına yaz, açılışta boş kitap yerine bu snapshot'ı geri yükle.
- **Headless otomasyon (Node.js) →** Node >=18.17 ile içerik eklentilerini, modeli, komutları ve hesaplamayı editörsüz kullan; formül yeniden hesaplama ve otomatik tablo işleri için tarayıcı arayüzü yüklemeden çalıştır.
- **Bütçe ve kapsam kararı →** Gereksinim listesini `univer.ai/compare` "Open source only" filtresiyle karşılaştır; dosya dönüştürme/iş birliği gerekiyorsa baştan lisans maliyetini (aylık 99 $+) ve Server SDK kurulumunu hesaba kat.
- **Sürüm yönetimi →** Tüm `@univerjs/*` paketlerini aynı sürümde sabitle (lockfile/overrides), güncellemeden önce `docs/API_STABILITY.md` ve değişiklik günlüğüne bak; dahili (public Facade dışı) API'lere bağlanmaktan kaçın.

## Alternatifler
- **ONLYOFFICE Docs** — XLSX/DOCX/PPTX içe/dışa aktarma ve tam ofis paketi gerekiyorsa; AGPL-3.0 (Community) ya da ticari lisansla, ayrı belge sunucusu olarak gömülür
- **Handsontable** — ihtiyaç tam Office motoru değil, Excel hissi veren veri tablosu (grid) ise; formüller ayrı HyperFormula ile, ticari kullanımda ücretli
- **AG Grid** — ağırlıklı olarak büyük veri listeleme/hafif düzenleme istiyorsan; Community sürümü MIT, formül motoru yok
- **SheetJS / ExcelJS / openpyxl** — yalnızca `.xlsx` okuyup yazmak gerekiyorsa ve canlı düzenleyici gerekmiyorsa çok daha basit
- **SpreadJS (MESCIUS) / Syncfusion Spreadsheet** — Excel'e yakın özellik seti ve kurumsal destek öncelikliyse; ticari lisans (SpreadJS geliştirici başına + dağıtım başına)
- **Luckysheet / FortuneSheet** — Luckysheet arşivlendi (Univer'e geçiş öneriliyor); kısa vadede eski Luckysheet'ten taşınacaksan FortuneSheet (MIT) hızlı bir sığınak olabilir

## Karar özeti
- ✅ **Kullan:** Tarayıcıda Apache-2.0 lisanslı, kendi verini kendi sakladığın bir çalışma sayfası/doküman editörünü ürüne gömmek istiyorsan; formül + render + eklenti altyapısına ihtiyacın varsa; ticari modüllere bütçen/isteğin varsa ya da ileride yükseltmeyi düşünüyorsan ve mono-repo/eklenti öğrenme eğrisine hazırsan.
- ❌ **Kullanma:** XLSX/DOCX/PPTX içe-dışa aktarma, grafik, pivot tablo veya gerçek zamanlı iş birliği ücretsiz ve kapalı kutuda olmak zorundaysa; ticari lisans bütçesi (99 $+/ay) yoksa; basit bir grid/tablo görüntüleme işi için ağır gelecekse ya da ekiple birlikte hızlı sürüm değişimlerini takip edecek kapasite yoksa.
