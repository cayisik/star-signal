# explainroo — AI kodlama ajanının bilgisayarında çalışan yerel araçlarla (ses + çizim + kurgu) anlatı videosu ürettiği açık kaynak çerçeve

**Repo:** https://github.com/vincentsch/explainroo · **Dil:** JavaScript (Node.js) · **Lisans:** MIT

## Ne işe yarar?
Bir kodlama ajanına (Claude Code, Codex vb.) "şu konuda video yap" dediğinde ajan iki dosya yazar: `script.md` (seslendirilecek metin) ve `scenes.js` (JavaScript ile çizilen sahneler). explainroo gerisini yerelde halleder: Kokoro ses modeli seslendirir, Whisper kelime zamanlamasını çıkarır, Chrome kareleri çizer, ffmpeg hepsini anlatımlı bir MP4'e dönüştürür. Bulut yok, API anahtarı yok, video üretimi ücretsiz — sadece ajanın kendi maliyeti var.

## Kullanım alanları
- YouTube / Shorts / TikTok / Reels için anlatı (explainer) videoları: hazır boyutlar (16:9, 9:16, 4:5, kare) ve altyazı dosyalarıyla.
- SaaS ürün demoları: ajan uygulamanın ekranlarını koddan/siteden yeniden çizer, imleç tıklar ve form doldurur.
- Teknik konu anlatımı: grafikler, matematik formülleri, adım adım değişen kod blokları, 1.800 Lucide ikonu.
- Çok dilli içerik: aynı video 8 dilde (EN, ES, FR, IT, PT-BR, HI, JA, ZH) ve 54 farklı sesle.
- Blog/README gömülü videolar: GIF çıktısı veya `explainroo export` ile iframe'e gömülebilen web oynatıcı.
- Kamera kaydı üstüne grafik: şeffaf arka planlı MOV çıktısı, video editöründe kompozit için.

## Avantajlar
- Tamamen yerel ve ücretsiz: ses, zamanlama ve render kullanıcının bilgisayarında; API anahtarı gerekmez, veri dışarı çıkmaz.
- Ajan kendi işini denetleyebiliyor: sahne kareleri, küçük kareler sayfası, metin taşması/üst üste binme kontrolü, yanlış telaffuz kontrolü — "ajan videoyu izleyemez" sorununa çözüm üretilmiş.
- İş akışı ajan-öncelikli tasarlanmış: tek cümlelik prompt ile sıfırdan MP4'e giden akış (AGENTS.md + skill dosyası hazır).
- Çıktı bir video dosyasından fazlası: SRT/VTT altyazı, kapak görseli, YouTube bölümleri, GIF, şeffaf MOV, web oynatıcı.
- 6 görsel stil (paper, clean, chalk, blueprint, midnight, editorial), proje bazlı özel tema desteği ve pace ayarıyla ince kontrol.
- Pipelines uygun: aynı proje birden çok boyutta render edilebilir, ücretsiz olduğu için deneme-yanılma maliyeti yok.

## Dezavantajlar
- Çok genç proje: Eylül 2026 sonunda doğdu, 3 haftada v0.3'e geldi; format/API değişiklikleri ve kırılma riski yüksek.
- Ajan olmadan pratikte kullanılamaz: sahneler JavaScript kodu olarak yazılıyor, görsel editör yok; kod yazmayan biri tamamen ajana bağımlı. README'ye göre en iyi sonuç Claude Code + Opus 5.5 ile — bu da ayrı bir abonelik maliyeti.
- Kurulum hafif değil: Node 20.11+, ffmpeg, Chrome şart; ilk kurulumda ~400 MB model indirilir. İngilizce dışı 5 dil espeak-ng, Japonca/Çince Python + misaki gerektiriyor.
- Render CPU-yoğun: Chrome kare kare çizip Whisper ile hizalandığı için uzun videolarda render süresi uzayabilir (GPU gerekmiyor ama hız CPU'ya bağlı).
- Görsel dil sınırlı: üretken AI video veya gerçekçi sunucu avatarı değil; canvas 2D çizim + ikon + grafik estetiğiyle sınırlı.
- Tek geliştiricili (bus factor = 1) ve tek bakımlı; 0 açık issue "kanıtlanmış güvenilirlik" değil, henüz az sayıda gerçek kullanıcı senaryosu anlamına geliyor.

## Repo sağlığı
- Son commit: 2026-10-15 (bugün) · Yıldız: 562 · Açık issue: 0 · Son sürüm: v0.3.0 (13 Eki 2026)
- Değerlendirme: **aktif** — 3 haftada 66 commit, 4 sürüm, 31 PR; kuruluşundan bu yana her gün geliştiriliyor.

## Best practices
- **Senaryo:** YouTube'da teknik konu anlatı videosu üretmek → Repoyu klonlayıp ajana "60 saniyelik şu konuda video yap, explainroo kullan" de; çıktı `videos/<isim>/out/video.mp4`. Yayın öncesi `explainroo check` ile layout ve telaffuz hatalarını denetlet.
- **Senaryo:** Dikey (Shorts/TikTok) ve yatay aynı içerik → Aynı projeyi `--size tiktok` ile ikinci kez render et; dikeyde kelime kelime yanan altyazılar otomatik gelir.
- **Senaryo:** Feed'de küçük oynatıcıda okunurluk → `explainroo check videos/<ad> --view-width 854` çalıştır; küçük kalan metinleri sahnede azalt/büyüt.
- **Senaryo:** SaaS ürün tanıtımı → `explainroo capture` ile canlı sitenin ekran görüntülerini, renklerini, fontlarını topla; ajan gerçek marka görünümüyle tıklama/typing demosu üretsin.
- **Senaryo:** Blog yazısına gömülü video → Kısa içerikte `--format gif`, etkileşimli gömme için `explainroo export` web oynatıcısını kullan; şeffaf grafik gerekiyorsa `--transparent --format mov`.
- **Senaryo:** Çok dilli yayın → video.json'da dil/ses değiştirip aynı sahneleri yeniden render et; İngilizce dışı diller için önce espeak-ng (JA/ZH için Python misaki) kurulumunu doğrula.

## Alternatifler
- **Remotion** — React bilenlerin üretim seviyesi, ölçekli/otomatik video boru hatları için; explainroo'nun ajan-cebelleşmesi yerine tam kod kontrolü istersen.
- **Motion Canvas** — İnsanın tek bir videoyu görsel editörle, oturtarak ürettiği animasyonlar için; ajan otomasyonu değil "kendi elinle çizmek" istiyorsan.
- **Manim** — Matematik/algoritma ağırlıklı, 3Blue1Brown tarzı titiz animasyonlar için.
- **HeyGen / Synthesia** — Kod yazmadan, gerçekçi sunucu avatarıyla kurumsal video üretmek istersen (bulut, ücretli).
- **OBS / Screen Studio + sunum aracı** — Zaten arayüzünü göstermek yeterliyse, en hızlı klasik ekran kaydı yolu.

## Karar özeti
- ✅ **Kullan:** Kodlama ajanı aboneliğin varsa, içeriğin anlatı/tutorial/demo formatındaysa, verin yerelde kalsın ve üretim başına para ödeme istemiyorsan, birden çok dil/boyut/format üretmen gerekiyorsa.
- ❌ **Kullanma:** Kırılmasız kararlı bir araç şart ise (henüz 3 haftalık), ajan olmadan veya grafik arayüzle video yapmak istiyorsan, gerçekçi avatar/üretken AI görüntüsü gerekiyorsa, kurulum (Node/ffmpeg/Chrome/400 MB model) ağır geliyorsa.
