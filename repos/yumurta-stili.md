# yumurta-stili — 3B dünyada 2B yumurta kafalı karakterlerle, ölçülmüş stilde koddan dikey Shorts

**Repo:** https://github.com/kodlaciz/yumurta-stili · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Sosyal medyada 10–35 milyon izlenen "yumurta kafa" animasyonlu hikâye Shorts'larının stilini **ölçerek** yeniden üretmek için yazılmış bir ajan becerisi ve render motoru. Dünya three.js ile, karakterler Canvas 2D kartları olarak çiziliyor; kareler Puppeteer ile tek tek yakalanıp ffmpeg ile birleştiriliyor. Remotion, React ve Blender yok: toplam iki npm paketi, ~2.600 satır kod ve çok uzun bir kural/stil dokümanı var. Repo bir ürün değil; Claude Code/Codex gibi bir kod ajanına "bu stilde 30–65 sn'lik dikey hikâye yap" dedirten bir tarif.

## Kullanım alanları
- 9:16 dikey, 30–65 sn'lik hikâye/Shorts üretimi (Türkçe ve İngilizce metin kalıbı hazır)
- Tarih, bilim veya sosyal bir "mekanizma"yı gündelik bir benzetmeyle anlatan kısa videolar
- Kendi setini/karakterini kurup tekrar eden, ölçülü bir görsel dil oluşturmak
- Kod ajanıyla (Claude Code, Codex, Antigravity) uçtan uca video üretimini denemek
- Remotion/After Effects lisansı ya da video SaaS'ı ödemek istemeyen teknik ekipler
- Stil ölçümü yöntemini (kare kare ölçüm → hedef aralık → kural) başka projelere taşımak

## Avantajlar
- **Stil gerçekten ölçülmüş:** 10 referans Short (9,8–35 Mn izlenme, 593 sn, 17.734 kare) kare kare ölçülüp hedef aralıklara çevrilmiş; ham sayılar `analiz/veri/` altında JSON olarak duruyor. Çoğu "stil" reposunda olmayan bir disiplin.
- **Bağımlılık çok az:** yalnızca `three` (0.170, pinli) ve `puppeteer-core`; kurulum `npm install` + ffmpeg + Chrome. Motor ~1.900 satır, okunabilir.
- **Deterministik, kare-kare render:** gerçek zamanlı saat yok; `window.render(t)` her kareyi istenen anda üretiyor, PNG'ler doğrudan ffmpeg'e akıyor. `--from/--to` ile parça, `--scale=0.5` ile yarım çözünürlük taslak alınabiliyor.
- **Zaman çizelgesi konuşmaya kilitli:** her görsel olay `W('kelime', n)` ile kelimeye bağlı; ses değişince `kelime_saat.py` yeniden çalışır, sahneler ve altyazı kendiliğinden hizalanır. Saniye elle yazılmıyor.
- **Uçtan uca boru hattı:** Whisper kelime saatleri → boşluk kısaltma/tempo → dudak zarfı → render → sentezlenmiş müzik ve efekt miksi → mp4. Repo içinde çalışan bir örnek (İs Odası, 38,8 sn, 1080×1920, 30 fps, 1.165 kare, ~2,5 dk render) var.
- **Dokümantasyon olağanüstü:** `SKILL.md` + `STIL_KITABI.md` + 7 ölçüm raporu + işlenmiş referans kareler; üstelik "ölçümün görmediği kusurlar" bölümü kendi hatalarını dürüstçe listeliyor.

## Dezavantajlar
- **Çok yeni ve tek kişilik:** 21 Kasım 2026'da açılmış, tek commit, tek katkıcı, 0 issue, sürüm/tag yok (`0.1.0`, private paket). Test, CI ve lint yok; "üretimde kanıtlanmış" değil.
- **Ürün değil, beceri:** yeniden kullanım `stories/<ad>/story.js` (653 satır) dosyasını elle düzenlemek demek. Kendi DSL'i var; sahne editörü, GUI veya hazır asset kütüphanesi yok.
- **Sonuç ajana bağlı:** motor yalnızca parçaları veriyor; görüntünün "pahalı" görünmemesi 100'den fazla kuralın uygulanmasına bağlı. Zayıf model düz ışık, eksik gölge ve boş duvarlarla çıkar.
- **Alışılmadık three.js ayarları:** sRGB encode kapatılmış, aydınlık yüzey için 0,6–0,9 radyans, beyazdan yukarı değerler bloom için, kendi mürekkep/lens/bulanıklık pass'i. three.js bilen biri için bile sezgiye aykırı; öğrenme eğrisi dokümanlarla birlikte geliyor.
- **Her şey kod:** karakterler `toon.js` (450 satır), dokular `paint.js` (316 satır) içinde Canvas ile çiziliyor; yeni karakter veya set eklemek gerçek kod işi, görsel araç işi değil.
- **Tek makine, tek süreç, sabit format:** Chrome + GPU şart, render tek süreçte akıyor; 1080×1920/30 fps'e sabit, 60 fps veya 4K yok. Makineye göre font/AA/GPU farkı görüntüyü kaydırabilir; ölçüm sayıları başka makinede birebir tutmayabilir.
- **Ölçüm araçları repoda yok:** `analiz/veri/` yalnızca çıktı JSON'larını tutuyor; kendi videonuzu aynı yöntemle yeniden ölçecek script yok, karşılaştırmayı elle/başka araçla yapmanız gerekir.
- **Hukuki ve boyut notları:** `referans/` içindeki kareler üçüncü taraf eseri (README kabul ediyor, MIT kapsamı dışı) — kurumsal kullanımda gri alan. 12 MB'lık repo boyutunun neredeyse tamamı medya (9,4 MB mp4 + 1,8 MB wav + 1,5 MB jpg), Git LFS yok. Kelime saatleri için torch/transformers (~GB) kurulumu gerekiyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **87** · Fork: **28** · Açık issue/PR: **1** · Son push: 2026-11-21 · Son sürüm: yok
- Son commit: **21 Kasım 2026** · Yıldız: **15** · Açık issue: **0** · Son sürüm: **yok** (tag yok, `engine/package.json` 0.1.0)
- Değerlendirme: **çok yeni / deneysel** — aktif geliştirilen bir ürün değil, tek yazarlı bir referans uygulaması. 2 fork var ama topluluk geri bildirimi, issue ve tartışma henüz oluşmamış; üçüncü taraf incelemesi bulunamadı.

## Best practices
- **Önce örneği kendi makinenizde doğrulayın:** `cd engine && npm install`; ardından `node faces.mjs is-odasi --zoom` ile karakter/ifade sayfasına, sonra `node render.mjs is-odasi --stills=0.5,6,12,20,30,38 --scale=0.5` ile 6 karelik kontrol kolajına bakın. Tam render'a geçmeden bu iki kontrolü geçin.
- **Kendi hikâyenizde sesi ilk sabitleyin:** `stories/<ad>/` klasörünü kopyalayın, `voice.wav` + `script.txt` koyun, `kelime_saat.py` ve `zarf.py` çalıştırın. Ses temposu 2,4–2,9 kelime/sn dışındaysa önce `bosluk_kes.py ... 1.3` ile düzeltin, sonra kelime saatlerini yeniden çıkarın. `story.js` içinde saniye yazmayın; `W('kelime', n)` kullanın ki ses değişince her şey kendiliğinden kaysın.
- **Sahne sahne, yarım çözünürlükte iterasyon yapın:** ışık/kamera ayarını `node render.mjs <ad> --from=10 --to=20 --scale=0.5` ile deneyin; yalnız geçen bölümleri tam çözünürlükte render edin. 39 sn'lik bir videoda bu, deneme maliyetini ~100 sn'ye indiriyor.
- **Kabul ölçütü olarak raporları kullanın:** ışık kurmadan `analiz/isik.md`, karakter eklemeden `analiz/karakter.md` hedef aralıklarını okuyun (kontrast 0,57–0,81, ışık kaynağı görünen kare oranı %32–88, sıcak/soğuk pay yarı yarıya). Çıktınızı aynı ölçülerle (ffmpeg/OpenCV ile) kontrol edin; "göze düz geldi" tek başına yeterli değil, ölçün ve sonra izleyin.
- **Kurumsal kullanımda:** `referans/` klasörünü ve örnek `voice.wav` dosyasını dağıtımdan çıkarın, kendi sesinizi/hikâyenizi kullanın; repoyu fork'layıp sürüme sabitleyin, çünkü yazar tek kişi ve API'ler değişebilir.

## Alternatifler
- **Remotion** — React ile zaman çizelgesi, tarayıcıda önizleme, olgun npm ekosistemi ve 60 fps istiyorsanız; bu stilin 3B sahnesini ve ışık/gölge düzenini yine kendiniz kurarsınız.
- **HyperFrames** — HTML/CSS sahneyi videoya çeviren bir boru hattı; tipografi/2B motion ağırlıklı işlerde daha hızlı, ama yumurta kafalı 3B ışık, hale ve gerçek gölge için elle iş çıkarır.
- **Motion Canvas** — TypeScript + sahne grafiği + canlı önizleme GUI'si isteyenler için; karakter/asset kütüphanesi ve hazır stil kitabı yok.
- **Blender (EEVEE/Freestyle) + ffmpeg** — gerçek 3B karakter, rig, fizik ve daha iyi ışık gerekiyorsa; ağırdır ve kod değil DCC iş akışıdır.
- **CapCut / After Effects şablonu** — kod istemiyorsanız ve tek videoda hız önemliyse; tekrar üretilebilirlik ve kelimeye kilitli senkron yoktur.

## Karar özeti
- ✅ **Kullan:** Dikey hikâye Shorts'unu uçtan uca kodla, tek makinede ve servis ücreti ödemeden üretmek istiyorsanız; Claude/Codex gibi bir ajanla çalışacaksanız; ölçülmüş bir görsel dil ve konuşmaya kilitli zaman çizelgesi arıyorsanız. Önce örnek videoyu render edip kendi makinenizdeki süreyi ve görünümü doğrulayın.
- ❌ **Kullanma:** Devreye hazır bir kütüphane/SaaS ya da çok katkıcılı, test/CI garantili bir üretim aracı arıyorsanız; 60 fps, 4K veya gerçek 3B animasyon (rig, fizik) gerekiyorsa; kod düzenlemeden video üretmesi beklenen teknik olmayan kullanıcılar için.
