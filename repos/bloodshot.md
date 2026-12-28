# bloodshot — tıklamak yerine kodla film yazdığınız, Blood dilinde tek ~5 MB'lık yerel ikili dosyaya derlenen kod-öncelikli film stüdyosu

**Repo:** https://github.com/anomalyco/bloodshot · **Dil:** C · **Lisans:** MIT

## Ne işe yarar?
Bloodshot, beş ayrı uygulamaya tıklamak yerine filmi kodla yazdıran bir stüdyodur: 3B modelleme ve dokular, yol izleme (path tracing), sıvı/ateş/kırılma gibi simülasyonlar, 2B hareket grafikleri ve kompozisyon, çok parçalı kurgu ve ses miksajı tek kod tabanındadır. Her film tek ~5 MB'lık yerel ikili dosyaya derlenir, çalışma zamanı kitaplığı yoktur; her kare bağımsız ve deterministik render edilir, yani aynı kareyi istediğiniz sırayla/makinede üretip aynı piksel ve sesi alırsınız. Görüntü ve ses aynı vuruş ızgarasında (beat grid) durur; ipuçları ve ajan dostu araçlar (`catalog`, `--pick`, `--set`, `measure`/`qa`) hızlı denemeyi destekler.

## Kullanım alanları
- Kısa film/animasyon üretimi: 3B sahne, doku, kamera ve ışık dâhil filmi `.blood` dosyası olarak yazıp tek ikiliyle render etme
- Kodla ürün görselleri: 160 satırlık Celadon örneğindeki gibi seramik kupa tarzı yol izlemeli çalışmalar, parametreleri `--set` ile canlı değiştirme
- 2B/kinetik tipografi ve kompozisyon: katmanlar, maskeler, nokta/planar izleme, GPU shader'ları, EXR plakalar
- Ses ve miksaj: aynı vuruş ızgarasında foley/müzik sentezi, örnek kiti tetikleme, diyalog altında müzik ducking, BS.1770-4 loudness mastering
- Efekt/simülasyon: sıvı, sıçrama, sığ su, ateş/duman, kırılma, ağaç/yeşillik, parçacıklar, elektrik arkları, karakter rig'i ve dudak senkronu (viseme)
- Dağıtık/doğrulanabilir render: kareleri farklı makinelerde/sıralarda üretip deterministik çıktıyı QA ile doğrulama

## Avantajlar
- Tek kod tabanı, tek ikili: modelleme-render-simülasyon-kurgu-ses bir arada; film ~5 MB yerel ikili, üçüncü taraf çalışma zamanı yok, her kare bağımsız ve deterministik
- Güçlü render çekirdeği: Apple Silicon'da MetalRT donanım hızlandırmalı, OpenPBR malzemeler, dağılım, alt-yüzey saçılması, alan derinliği/deklanş bulanıklığı, AgX/OCIO film tipi derecelendirme
- Hızlı tekrar ve ajan dostluğu: CPU'da milisaniyeler içinde kırpma/çakışma kontrolü, `--pick` ile piksel inceleme, `catalog` ile API arama, `measure`/`qa`, `--set` ile yeniden derlemeden parametre
- Pratik kurulum yolları: macOS arm64/Linux x86_64 için install betiği (imza doğrulamalı), Homebrew tap ve Arch AUR paketi; `bloodshot update` kanala göre günceller
- Zengin hazır yetenek: SDF oyma/boolean'lar (1024³'e kadar), 16-bit prosedürel PBR dokular, HDR ortamlar, glTF/GLB içe/dışa aktarma, H.264/HEVC/ProRes/EXR çıktı
- MIT lisanslı ve belgeli: ilk film rehberi, mimari, sözlük ve örnek filmler (Celadon, Copper Relay) repo içinde; güvenlik sorunları gizli bildiriliyor

## Dezavantajlar
- Erken sürüm, geriye uyumsuzluk yok: README "0.1.0, 1.0 öncesi çok değişecek" diye uyarır; Blood 0.0.23'e sabitlenmiş sürükleyici bir dil öğrenme eğrisi var, 37 açık issue
- Platform darlığı: hazır CLI yalnızca macOS arm64 (15+) ve Linux x86_64; Windows x64 deneysel, başsız kurulum/kaynak derleme gerektirir
- Çok yeni ve dar ekip: 25 Aralık 2026'da açıldı, 6 katkıcı, iki günde 4009 yıldız — ilgi büyük ama bakım geçmişi henüz yok
- Dil bağımlılığı: filmler Bloodshot'a özgü `bloodshot.*` API'sine ve sabitlenmiş Blood toolchain'ine bağlı; ekosistem ve topluluk küçük
- Ağır işler: MetalRT olmayan yollarda CPU/WGSL render, büyük SDF/simülasyonlar güçlü makine ve disk ister; 1080p örnekleri tek kareden tam filme uzanır
- Bağımlılıklar sürpriz yapabilir: Open Image Denoise isteğe bağlı, OCIO/LUT süreçleri ve özel formatlar (EXR) üretim hattınıza uyum ister

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **4009** · Fork: **192** · Açık issue: **37** · Son commit: [2026-12-27](https://github.com/anomalyco/bloodshot/commit/dfe2abf852339e7c2056ac90ac8e8c3a20b64364) · Son sürüm: [v0.1.1](https://github.com/anomalyco/bloodshot/releases/tag/v0.1.1) (2026-12-25) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/anomalyco/bloodshot)
- Değerlendirme (2026-12-27): **aktif ama çok erken** — 25 Aralık'ta açıldı, v0.1.1 aynı gün yayımlandı ve 27 Aralık’ta hâlâ commit alıyor; 4009 yıldız ilgiyi gösteriyor ama 0.1.x geriye uyumsuzluğu açıkça uyarılıyor.

## Best practices
- **Senaryo:** İlk filmi risksiz yazma → **Nasıl kullanılır:** Önce `skills/bloodshot/references/first-film.md` rehberini izleyin, Celadon/Copper Relay örneklerini inceleyin; `./scripts/bloodshot build celadon` ile tek kare (``--still target/cup.png --at f57`) üretip piksel kontrolü yapın, sonra tam filme geçin
- **Senaryo:** Parametreyi hızlı deneme → **Nasıl kullanılır:** `--set glaze=0.4 --set key_width=4.8` gibi tipli parametreleri yeniden derlemeden değiştirin; `--pick` ile piksele bakın, `measure`/`qa` ile render'ı ölçün
- **Senaryo:** Görüntü-ses senkronu → **Nasıl kullanılır:** İkisini de aynı `BeatGrid` üzerinde kurun (ör. 120 BPM girdisinde 3. vuruşta temas, 64 ms ramp); ses ducking ve BS.1770-4 mastering'i miksaj aşamasında uygulayın
- **Senaryo:** Paylaşımlı/dağıtık render → **Nasıl kullanılır:** Her karenin deterministik olduğunu varsayın; kareleri istediğiniz makinede/sırada üretin, çıktıları `qa` ile karşılaştırın — aynı girdi aynı piksel ve sesi vermelidir

## Alternatifler
- **Blender** — Olgun, ücretsiz GUI ile modelleme/render/kompozisyon ve büyük topluluk istiyorsanız; tıklamalı iş akışı ve Python dışında kod-öncelikli deterministik ikili yok
- **Houdini** — Prosedürel simülasyon (akışkan, kırılma, parçacık) derinliği öncelikliyse; ücretli, ağır ve film tek dosyaya derlenmez
- **Manim / Motion Canvas** — 2B matematik/animasyon ve kodla tekrarlanabilirlik yeterliyse; 3B yol izleme, simülasyon ve ses mastering'i yok
- **Unreal Engine (Movie Render Queue)** — Gerçek zamanlı 3B, hazır şablonlar ve büyük ekosistem öncelikliyse; kod-öncelikli tek ikili ve ajan araçları yok

## Karar özeti
- ✅ **Kullan:** Filmi kod olarak yazmak, her karenin deterministik ve başka makinelerde tekrar üretilebilir olmasını, parametreleri ajan dostu araçlarla oynamayı ve tek ikiliyle dağıtmayı istiyorsanız — özellikle macOS arm64/Linux x86_64'te.
- ❌ **Kullanma:** 1.0 öncesi geriye uyumsuz, Blood 0.0.23'e sabitli bir dili üretim hattınıza kilitlemek istemiyorsanız; Windows'ta hazır CLI bekliyorsanız ya da tıklamalı GUI ile olgun ekosisteme ihtiyacınız varsa.
