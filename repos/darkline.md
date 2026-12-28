# darkline — Rust ile yazılmış, ücretsiz ve yerel öncelikli PDF okuyucu/düzenleyici; CLI ve MCP sunucusuyla otomasyona da açık

**Repo:** https://github.com/anomalyco/darkline · **Dil:** Rust · **Lisans:** Apache-2.0 veya MIT

## Ne işe yarar?
Darkline, Rust üzerinde ve Rune çerçevesiyle yazılmış ücretsiz, açık kaynak, yerel öncelikli (local-first — veri cihazda kalır) bir PDF okuyucu ve düzenleyicisidir; aynı zamanda komut satırı aracı (CLI) ve MCP sunucusu sunar. Hesap, abonelik, yükleme ve yerleşik yapay zekâ yoktur; dosyalarınız cihazınızda kalır, tarayıcıda açılan sıfır-kurulum sürümü bile yerel WebAssembly ile çalışır. GPU ve CPU karolarıyla hızlı yerli görüntüleme, içerik akışında gerçek yerinde metin düzenleme, kalıcı karartma (redaction), çevrimdışı OCR ve yapılandırılmış dışa aktarım temel vaatleridir.

## Kullanım alanları
- Hızlı günlük okuma: sekmeler/grup, Bölünmüş Görünüm (Split View), Okuma Modu, Koyu Sayfalar, yer imleri, PDF katmanları (OCG) ve SyncTeX ileri/geri arama ile
- Gerçek yerinde düzenleme: özgün metni doğrudan içerik akışında düzeltme, resim taşıma/değiştirme/kopyalama, otomatik uyan metin kutuları ve şekil/serbest çizim işaretlemeleri
- Kalıcı karartma: üstüne koyu kutu çizmek yerine altındaki metni, vektör yollarını ve piksel verisini gerçekten kaldırma
- Tarama sonrası metin: çevrimdışı OCR ile taranmış sayfalardan metin tanıma; Markdown, düz metin, Word (.docx), Excel (.xlsx) ve JSON (`reader.flow/1`) dışa aktarımı
- Form ve imza işleri: AcroForm doldurma/yazma/düzleştirme; PKCS#12, PEM, işletim sistemi anahtar depoları ya da PKCS#11 akıllı kartlarla PAdES B-B/B-T/B-LT/B-LTA imzalama ve doğrulama
- Otomasyon ve ajanlar: her şey `darkline` CLI komutu (`--json` ile sürümlü şema) ve `darkline mcp` ile yerel MCP sunucusu olarak; ağsız, izole yerel eklentiler (`plugin.toml`)

## Avantajlar
- Gizlilik varsayılanı: hesap yok, abonelik yok, yükleme yok, yerleşik AI yok; tarayıcı sürümü bile dosyayı yerel WebAssembly'de işler, belge cihazdan çıkmaz
- Gerçek düzenleme derinliği: üstüne yazı yapıştırmak yerine özgün metni içerik akışında düzenler; sayfa birleştirme/bölme/sıralama/döndürme/kırpma, Bates numarası, sıkıştırma, onarım ve AES-256 şifreleme tek uygulamada
- Kalıcı karartma güvenliği: yalnızca siyah kutu çizmez, altındaki metni/vektörü/pikseli siler — karartılmış metnin geri çıkarılması sorunu yapısal olarak kapanır
- İmzada ciddiyet: PAdES B-LTA'ya kadar sertifika imzaları ve PKCS#11 donanım belirteçleri; `sign`/`verify` komutları yerel sistem köklerine karşı güveni denetler
- Otomasyon yüzeyi: masaüstü uygulamanın her yaptığı CLI'da sürümlü JSON şemasıyla ve opt-in MCP sunucusuyla var; kod ajanları belge işlerini betikleyebilir
- Çift lisans (Apache-2.0 veya MIT sizin seçiminiz), üç masaüstü işletim sistemi + Homebrew ve checksum-doğrulanmış kurulum betikleri

## Dezavantajlar
- Çok yeni: 2 Aralık 2026'da açıldı, v1.7.5'e (27 Aralık) ulaştı; 14 katkıcı ve 49 açık issue ile olgunluk eğrisi henüz düzleşmedi, bozucu değişiklik riski sürüyor
- Çok yeni çerçeve bağımlılığı: arayüz Rune üzerine kurulu; Rune'ın kendi olgunluğu ve API değişimleri Darkline'ı doğrudan etkiler, taşınabilirlik tek çerçeveye bağlı
- İmza ve güven zinciri karmaşıklığı: PAdES doğrulaması yerel sistem köklerine, PKCS#11/PKCS#12 sertifika ve parola yönetimine dayanır; yanlış sertifika/parola akışı imza hatalarına yol açabilir
- OCR ve düzenleme sınırları: çevrimdışı OCR çözümlemesi bulut servisleriyle boy ölçüşemez; karmaşık PDF içerik akışlarında yerinde metin düzenlemenin her zaman temiz sonuç vereceği belgelenmiş değil
- İndirmeler imzalı mı belirsiz: README checksum-doğrulanan kurulum betiklerini öne çıkarıyor ama masaüstü imza/noterlik (notarization) durumunu açıkça söylemiyor; ilk açılışta işletim sistemi uyarısı çıkabilir
- GPU yolu isteğe bağlı: `READER_GPU=0` ile CPU karolarına düşme bir kaçış kapısı; bazı donanımlarda GPU görüntüleme sorunları bu anahtarla aşılabilir ama saf hız iddiası makineye bağlı

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **1937** · Fork: **96** · Açık issue: **49** · Son commit: [2026-12-27](https://github.com/anomalyco/darkline/commit/956b737d710060c175cdf0ebf1b30fcc45481f11) · Son sürüm: [v1.7.5](https://github.com/anomalyco/darkline/releases/tag/v1.7.5) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/anomalyco/darkline)
- Değerlendirme (2026-12-27): **aktif** — 25 günde v1.7.5 ve 14 katkıcıya ulaştı, 27 Aralık’ta hem commit hem sürüm taze; ama yaş ve açık issue sayısı hâlâ erken dönem işaretleri.

## Best practices
- **Senaryo:** Hassas belgede kalıcı karartma → **Nasıl kullanılır:** Karartmada üstüne kutu çizen araçlara düşmeyin; Darkline'ın kalıcı karartmasını kullanıp altındaki metin/vektör/pikselin gerçekten silindiğini doğrulayın,sonra PDF'i paylaşın
- **Senaryo:** Belgeyi Mavericks öncesi akışa sokma (tarama→metin) → **Nasıl kullanılır:** Taranmış dosyada çevrimdışı OCR çalıştırın, sonucu Markdown ya da düz metne dışa aktarın; tablo ağırlıklıysa `.xlsx`, Word akışı gerekiyorsa `.docx` seçin
- **Senaryo:** İmzalı teslim → **Nasıl kullanılır:** `darkline sign file.pdf --cert signer.p12 --password-stdin -o signed.pdf` ile imzalayın, `--password-stdin` kullanın (parola komut satırına açık yazılmasın); alıcıda `darkline verify signed.pdf --json` ile yerel köklere karşı doğrulayın
- **Senaryo:** Betik veya kod ajanı ile toplu iş → **Nasıl kullanılır:** Her işlemi `darkline <komut> --json` ile sürümlü şemada çağırın; ajan erişimi istiyorsanız yalnızca ihtiyaç duyduğunuzda `darkline mcp` açın (varsayılanı kapalı, opt-in)
- **Senaryo:** Güvenli kurulum → **Nasıl kullanılır:** Homebrew cask (`brew install --cask darkline`) ya da checksum-doğrulanmış betiği (`curl -fsSL https://anoma.ly/release/darkline/cli/stable/install-sh | sh`) kullanın; GPU'da tuhaf görüntüleme olursa `READER_GPU=0` ile CPU karolarına düşün

## Alternatifler
- **SumatraPDF / Evince / Okular** — yalnızca hafif okuyucu yeterliyse; yerinde düzenleme, kalıcı karartma ve PAdES imza Darkline kadar derin değil
- **Adobe Acrobat** — abonelikle tam profesyonel PDF zinciri (form tasarımı, merkezî imza) şartsa; Darkline'ın hesap yok/yükleme yok ilkesini bozar ve ücretlidir
- **Stirling-PDF** — sunucu tarafında toplu PDF araçları (birleştirme, sıkıştırma) yeterliyse; masaüstü düzenleme ve CLI/MCP yüzeyi yok, belge sunucuya gider
- **PDF Arranger / Sejda gibi sayfa araçları** — yalnızca sayfa düzenleme/sıralama gerekiyorsa; metin düzenleme, OCR ve imza Darkline'ın yanında sığ kalır

## Karar özeti
- ✅ **Kullan:** Hesapsız, yüklemesiz ve AI'sız; belgeleriniz cihazda kalırken gerçek yerinde düzenleme, kalıcı karartma, PAdES imza ve CLI/MCP otomasyonu istiyorsan — özellikle hassas belgeler veya ajan destekli belge işleri için.
- ❌ **Kullanma:** Olgun, yıllarca test edilmiş bir PDF zinciri şartsa; bulut OCR kalitesine güveniyorsan; ya da Rune çerçevesinin olgunlaşmasını beklemeden kritik belge akışını 25 günlük bir projeye bağlayacaksan.
