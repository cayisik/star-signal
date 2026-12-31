# explainroo — yerel araçlarla anlatımlı video ve ürün demosu üreten kodlama ajanı iş akışı

**Repo:** https://github.com/vincentsch/explainroo · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
explainroo, Claude Code, Codex ve diğer kodlama ajanlarına konu anlatımı veya ürün demosu için MP4 üretmeyi sağlayan açık kaynaklı bir iş akışıdır. Ajan `script.md` ile seslendirme metnini, `scenes.js` ile sahneleri tanımlar; Kokoro yerelde ses üretir, Whisper kelime zamanlamasını çıkarır, Chrome kareleri çizer, ffmpeg videoyu birleştirir. Varsayılan akış yereldir; ElevenLabs veya OpenRouter gibi isteğe bağlı hizmetler seçilirse bu entegrasyonlar yerel kalmaz.

**Kurulum notu.** [package.json](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=20.11`. Bağımlılık bildiriminde `harfbuzzjs`, `mathjax`, `opencc-js`, `phonemizer` ve `pinyin-pro` yer alıyor. Paketin tanımladığı betikler arasında `test`, `test:pack`, `build:icons` ve `build:fonts` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/vincentsch/explainroo/tree/5dbd3af80c278d3646afd0da0a4e524032cf52d8) GitHub tarafından listelenen 440 dosyanın 8 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `test/` (154), `src/` (68) ve `examples/` (63). `test/` altında en sık görülen uzantıların dağılımı 143 `.js`, 6 `.json` ve 2 `.html`. Test adlandırmasına uyan 141 kaynak dosyası arasında [test/cjk.test.js](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/test/cjk.test.js) ve [test/cli.test.js](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/test/cli.test.js) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/test.yml](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/.github/workflows/test.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- YouTube, Shorts, TikTok ve Reels için anlatımlı açıklayıcı videolar
- SaaS arayüzlerinin koddan/site üzerinden yeniden çizildiği ürün demoları
- Grafik, matematik formülü ve adım adım kod gösteren öğretici videolar
- Aynı içeriği farklı boyutlarda ve sekiz dilde üretmek
- Altyazı, GIF, şeffaf MOV veya gömülebilir web oynatıcı hazırlamak

## Avantajlar
- Ses, zamanlama ve render varsayılan olarak yerel çalışıyor; API anahtarı zorunlu değil
- Düzenlenebilir sahne kodu ve farklı görsel temalar sunuyor
- Altyazı, kapak, YouTube bölümleri ve çoklu formatlar aynı üretim akışında
- Layout, telaffuz ve render kontrolleriyle çıktıyı gözden geçirmeyi kolaylaştırıyor
- README, Linux/macOS/Windows testlerini ve v0.4.1’de kamera/etiket yerleşimi düzeltmelerini kaydediyor

## Dezavantajlar
- Çok yeni ve tek geliştiricili: repo 25 Eylül 2026’da açılmış; gerçek kullanıcı ve bakım geçmişi sınırlı
- Ajanın oluşturduğu senaryolar/sahneler editoryal kontrol ister; otomatik kontroller tüm hataları yakalamaz
- Node.js 20.11+, ffmpeg ve Chrome/Chromium kurulumu gerekir; ilk kurulum yaklaşık 400 MB model indirir
- Başka diller için ek bağımlılıklar var: espeak-ng; Japonca/Çince için Python ve misaki
- Yerel üretim işlemci ve zaman kullanır; isteğe bağlı ElevenLabs/OpenRouter kullanımı ayrıca ücretli olabilir
- Çizim ve UI demo estetiğine uygundur; fotogerçekçi video veya klasik video düzenleyici değildir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **1.714** · Fork: **195** · Açık issue/PR: **12** · Son commit: **2026-11-26** · Son sürüm: **v0.6.2** (2026-11-21) · Son push: 2026-11-30 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-11-26, son push 2026-11-30 ve son sürüm v0.6.2 (2026-11-21); 30 gün eşiğine yaklaşmış ama hâlâ aktif.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/vincentsch/explainroo/commits/5dbd3af80c278d3646afd0da0a4e524032cf52d8/) 2026-11-10 ile 2026-11-26 arasındaki 6 ayrı güne dağılıyor. Bunların 3 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-11-26 · 5dbd3af](https://github.com/vincentsch/explainroo/commit/5dbd3af80c278d3646afd0da0a4e524032cf52d8) — 1 dosyada 2 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-11-23 · 195f918](https://github.com/vincentsch/explainroo/commit/195f918a2dbecdda83e4f0741229a63fe2ab45e0) — 1 dosyada 2 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-11-21 · 6b618b5](https://github.com/vincentsch/explainroo/commit/6b618b5117dd4a2c7df13900907da2726bec4c1b) — 5 dosyada 6 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `package-lock.json` ve `package.json`.

## Best practices
- **Eğitici video:** Önce kısa senaryo taslağı oluştur; sahne metnini ve telaffuzu yayın öncesi dinleyip düzelt.
- **SaaS demosu:** Ajanın gerçek ekranı doğru yeniden kurduğunu kontrol et; gerçek ürün verisi/kişisel bilgileri demo girdisine koyma.
- **Dikey ve yatay yayın:** Hedef boyutlarda ayrı render et; küçük ekran kontrolüyle metin taşmalarını ve okunurluğu doğrula.
- **Yerel gizlilik:** Üretimin yerel kalması önemliyse ElevenLabs/OpenRouter gibi isteğe bağlı dış servisleri kullanma.
- **Teslim:** MP4’ün yanında altyazı ve kapak görselini incele; otomatik kontrolleri insan incelemesinin yerine koyma.

**Uygulama örneği.** Bir ürün demosunda düğmeye basılan anla anlatıcının düğmenin adını söylediği anı işaretleyin. Ortadan iki saniye kestiğinizde imlecin hareketi, altyazı ve ses aynı miktarda kaymalı. İlk ve son kareye bakmak aradaki sapmayı kaçırır. Kesimden sonraki ilk kullanıcı eylemini özellikle izleyin.

İlgili kaynak — [docs/clips.md](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/docs/clips.md).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [docs/contributing.md](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/docs/contributing.md).

## Alternatifler

- **[cinecode](https://star-signal.winternai.workers.dev/repos/cinecode/)** — Bir filmi sahne sahne kodlamak ve her karenin nasıl çizildiğini ajanla birlikte değiştirmek isteyenler için uygun.
- **[explainer-video](https://star-signal.winternai.workers.dev/repos/explainer-video/)** — Kodla seslendirmeli açıklayıcı video hazırlayan ajan becerisi.
- **[stickman-video-director](https://star-signal.winternai.workers.dev/repos/stickman-video-director/)** — AI ajanına tek mesajla çubuk adam (stickman) anlatım videosu çektiren Agent Skill.
- **[video-shotcraft](https://star-signal.winternai.workers.dev/repos/video-shotcraft/)** — Claude Code ve Codex için, gerçek ekran görüntülerinden Remotion ile düzenlenebilir ürün tanıtım filmi yapan ajan becerisi.

## Karar özeti
- ✅ **Kullan:** Kodlama ajanıyla anlatımlı, grafik ağırlıklı video veya ürün demosu üretmek; yerel ve tekrarlanabilir bir akış denemek istiyorsan.
- ❌ **Kullanma:** Olgun, arayüz tabanlı video editörü; fotogerçekçi üretim veya insan denetimi gerektirmeyen kusursuz otomasyon arıyorsan.
