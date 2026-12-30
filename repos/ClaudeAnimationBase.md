# ClaudeAnimationBase — Claude ile el boyaması görünümlü 2D çizgi film üretmek için başlangıç kiti

**Repo:** https://github.com/JohnHeibel/ClaudeAnimationBase · **Dil:** JavaScript (p5.js + p5.brush, Node.js) · **Lisans:** MIT

## Ne işe yarar?
p5.js ve p5.brush üzerine kurulu; "Clawd" karakterinin 31 hazır duygu pozu, 5 temel görünüm açısı, animasyon kuralları ve headless render altyapısını tek repoda toplayan bir başlangıç kiti. Amaç, Claude Code gibi bir kodlama ajanına `ANIMATION_GUIDE.md`'yi okutup doğal dille ("Clawd kelebek yakalamaya çalışsın") 10–15 saniyelik, el boyaması hissi veren bir çizgi film ürettirmek. Ajan storyboard yazıyor, sahne sahne kodluyor, contact sheet ile kendi işini kontrol ediyor ve Chrome + ffmpeg ile `out/video.mp4` çıkarıyor.

**Kurulum notu.** [package.json](https://github.com/JohnHeibel/ClaudeAnimationBase/blob/0ac8bf2b31942376cb6b8c4074715595d512acd2/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `p5`, `p5.brush` ve `puppeteer-core` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/JohnHeibel/ClaudeAnimationBase/tree/0ac8bf2b31942376cb6b8c4074715595d512acd2) GitHub tarafından listelenen 18 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (6) ve `docs/` (3). `src/` altında en sık görülen uzantıların dağılımı 6 `.js`.

## Kullanım alanları
- Kısa animasyon, müzik videosu ve sosyal medya klipleri için hızlı prototip
- Storyboard → sahne kodu → MP4 akışını öğrenmek veya öğretmek
- Karakter/duygu "model sheet"leri ve stil keşfi
- p5.brush ile prosedürel, fırça dokulu 2D animasyon denemeleri
- Reklam/kampanya fikirlerini kodla hızlıca görselleştirme
- Bir kodlama ajanının görsel üretimdeki sınırlarını test etme

## Avantajlar
- Uçtan uca pipeline: rehber + karakter kodu + render + örnek sahne aynı repoda.
- `ANIMATION_GUIDE.md` (461 satır) yalnızca API değil; zamanlama, anticipation, squash-stretch, follow-through gibi gerçek animasyon prensiplerini ve modellerin en sık yaptığı hataları anlatıyor.
- Kareler `t`'nin saf fonksiyonu olacak şekilde tasarlanmış: paralel, sırasız ve tekrar üretilebilir render mümkün.
- İnceleme araçları güçlü: contact sheet, frame strip, crop, kamera takipli `crop-at`, `studio.html`'de scrub.
- Bağımlılık az (p5, p5.brush, puppeteer-core); Node + Chrome + ffmpeg yeterli, MIT lisans.
- Linux headless, `--soft-gl`, GPU probe gibi üretim detayları düşünülmüş.

## Dezavantajlar
- Çok yeni (23 Eylül 2026) ve yalnızca 15 commit; release/sürüm etiketi yok, tek geliştiriciye bağlı.
- GPU'suz makinede sulu boya dolguları kare başına saniyeler alıyor; uzun videolar saatlere çıkabilir.
- Stil dar: düz 2D, metin yok, 3D yok. Diyalog, dudak senkronu, fotorealizm veya karmaşık kamera hareketleri bu kitin işi değil.
- Sonuç büyük ölçüde modele bağlı: README, testlerin Opus 5.5 + xhigh reasoning + Claude Code ile yapıldığını söylüyor; daha zayıf model/ayarda kalite düşer.
- Ses tarafı kırılgan: `--encode`'un `PROJECT.audio`'yu okumadığı ve `-shortest` sorunu bildirilmiş (PR #4).
- Test/CI yok; Windows'ta WSL2 GPU sorunları açık (PR #8). Açık PR'lar yaklaşık bir aydır birleştirilmemiş.
- "Clawd" Anthropic maskotu; kod MIT olsa da görsel/marka kullanımı ticari işte ayrıca kontrol edilmeli.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **3.747** · Fork: **386** · Açık issue/PR: **8** · Son commit: **2026-09-24** · Son sürüm: **yok** · Son push: 2026-09-24 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — son commit 2026-09-24, release yok; lansman sonrası kod durmuş, 8 açık issue/PR birikmiş.

**Geliştirme geçmişi.** [Ana dalda incelenen 15 kayıt](https://github.com/JohnHeibel/ClaudeAnimationBase/commits/0ac8bf2b31942376cb6b8c4074715595d512acd2/) 2026-09-23 ile 2026-09-24 arasındaki 2 ayrı güne dağılıyor. Bunların 2 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

## Best practices
- **Senaryo:** 15 saniyelik tek fikirli klip → **Nasıl kullanılır:** önce `STORYBOARD.md` yazdır (logline, dünya, motif, shot listesi ve her shot için "reads"); kod yazdırmadan storyboard'u onayla.
- **Senaryo:** Görsel hataları erken yakalama → **Nasıl kullanılır:** her shot için `--sheet`, hareket/geçiş için `--strip`, yüzler için `--crop` çalıştır; 24 fps'te 1 saniye = 24 kare hesabıyla her "read"in kaç kare aldığını say.
- **Senaryo:** Yavaş donanım → **Nasıl kullanılır:** su bazlı `fill`'leri azaltıp `wash` ile değiştirt; `--frames --workers=4` ile resume edilebilir üret, sonra `--encode`; Linux'ta `gpu_probe.mjs` ile doğru GL bayrağını bul.
- **Senaryo:** Kendi karakterin → **Nasıl kullanılır:** `src/clawd.js`'deki view/emotion sözleşmesini koruyup yeni karakteri aynı `paint()`/`inkLine()` kurallarıyla çiz; model sheet'leri `docs/` altına ekle.
- **Senaryo:** Uzun veya parçalı üretim → **Nasıl kullanılır:** sahneleri ayrı `src/scenes/*.js` dosyalarında tut, `duration/bpm/offset` değerlerini `src/config.js`'ten yönet; global state, `Math.random()` ve kare kare fizik kullanma.

**Uygulama örneği.** Özgün bir figürün profil ve ön görünümünde omuz, göz ve ayak hizalarını işaretleyin. Pozlar arasında geçerken gövde hacmi değişiyorsa ara kare eklemeden önce ana çizimleri düzeltin. Sabit zeminde ayağın kaymadığını kontrol edin.

İlgili kaynak — [ANIMATION_GUIDE.md](https://github.com/JohnHeibel/ClaudeAnimationBase/blob/0ac8bf2b31942376cb6b8c4074715595d512acd2/ANIMATION_GUIDE.md).

## Alternatifler
- **Remotion** — React/TypeScript ile veri odaklı, öngörülebilir video üretimi; el boyaması estetiği yok.
- **Manim** — matematik/açıklayıcı animasyon; karakter oyunculuğu için uygun değil.
- **Blender + Grease Pencil** — gerçek 2D çizim hissi ve tam kamera kontrolü; ajanla kod yazmak yerine elle çalışılır.
- **p5.brush (tek başına)** — sadece fırça kütüphanesi; karakter, duygu ve render altyapısı yok.
- **Runway / Pika / Sora** — video difüzyonu; kare kare kontrol ve tutarlı karakter gerekiyorsa bu repo daha uygun.

## Karar özeti
- ✅ **Kullan:** Claude Code benzeri güçlü bir ajanla kısa, stilize, el boyaması 2D çizgi film prototipi üretmek istiyorsan; pipeline'ı öğrenmek veya çatallamak için sağlam bir başlangıç arıyorsan.
- ❌ **Kullanma:** Prodüksiyon ölçeğinde, teslim tarihli, ses/dudak senkronlu veya 3D işler için; GPU'suz makinede uzun video render edeceksen; bakımı garanti bir bağımlılık arıyorsan.
