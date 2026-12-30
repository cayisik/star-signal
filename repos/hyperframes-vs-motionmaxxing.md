# HyperFrames vs motionmaxxing — HTML'den video üreten iki agent iş akışı karşılaştırması

Tarih: 2026-10-15

> ↗ Karşılaştırma kaydı: bu dosya `heygen-com/hyperframes` sayfasını gösteriyor; arşivde ayrı bir `repos/hyperframes.md` kaydı da aynı URL'ye gider. İkisi bilinçli: biri framework analizi, bu dosya HyperFrames–motionmaxxing karşılaştırması.

## Repo sağlığı
- **hyperframes** · **Veri tarihi 2026-12-22:** Yıldız: **111.674** · Fork: **10.484** · Açık issue/PR: **303** · Son commit: **2026-12-22** · Son sürüm: **v0.10.60** (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır
- **motionmaxxing** · **Veri tarihi 2026-12-22:** Yıldız: **2.350** · Fork: **249** · Açık issue/PR: **5** · Son commit: **2026-10-06** · Son sürüm: **yok** · Son push: 2026-10-06 · Arşiv: hayır

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/heygen-com/hyperframes/commits/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/) aynı güne (2026-12-30) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

## Tek cümlede
- **HyperFrames (HeyGen):** HTML/CSS/JS'i deterministik MP4'e çeviren, şirket destekli, geniş ekosistemli açık kaynak render framework'ü — **altyapı katmanı**.
- **motionmaxxing:** Aynı render tekniğini kullanan ama asıl değeri "tasarım kararı verilmiş gibi görünen film" üretmek olan, ölçülmüş motion kuralları + QA gate'leri içeren bağımsız bir agent skill'i — **zevk/denetim katmanı**.

## Künye karşılaştırması (2026-10-15)
| | HyperFrames | motionmaxxing |
|---|---|---|
| Repo | heygen-com/hyperframes | Tejashmakwana/motionmaxxing |
| Sahip | HeyGen (şirket) | Tejas Makwana (bireysel; FinalMotion ürünüyle ilişkili) |
| Dil | TypeScript | JavaScript (+ Python scriptleri) |
| Lisans | Apache-2.0 | Apache-2.0 (gömülü GSAP: GreenSock Standard License) |
| Yıldız / Fork | 64.0k / 5.7k | 529 / 47 |
| Açık issue | 287 | 0 |
| Oluşturma / son commit | 10 Mar 2026 / 2026-10-15 | 6 Eki 2026 / açılış günü (9 gündür sessiz) |
| Son sürüm | v0.8.160 (2026-10-15) | yok (tag/release yok) |
| Repo boyutu | ~504 MB | ~22 MB |
| Kurulum | CLI/npx, npm paketleri, Docker, Studio uygulaması | git clone + install.sh (skill klasörü) |
| Gereksinimler | Node 22+, FFmpeg (+Docker opsiyonel) | Node 22+, Python 3, ffmpeg, Chrome |

## Felsefe ve yaklaşım
- **HyperFrames:** "HTML videonun formatıdır." Kompozisyon = DOM + `data-` zamanlama öznitelikleri; animasyon adaptörleri (GSAP, Lottie, Three.js, Anime.js, CSS, WAAPI…); headless Chrome'da frame frame seek + FFmpeg encode. Girdiler: web sitesi URL'si, GitHub PR, Figma, brief, mevcut görüntü, müzik. Ekosistem: core/engine/producer/studio/player paketleri, MCP, Claude/Codex eklentileri, Vercel şablonu, HeyGen bulut render. HeyGen'de üretimde; tldraw, TanStack gibi adopter'lar var.
- **motionmaxxing:** "Video karar verilmiş görünmeli." 53 profesyonel momentin frame-frame ölçümünden ~150 kural ve 12 ölçülmüş ease; slop otopsisi (25 kalıp); 10 adımlı protokol; G0–G5 gate'leri; page-chrome lint; `NOTE.md` dürüstlük raporu. Kendi küçük runtime'ı (motion.js + GSAP, hero3d, native-ui) ve sıfır bağımlılıklı script toolbox'ı var.

**Kurulum notu.** [package.json](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `bun 1.4.4`. Bağımlılık bildiriminde `yaml` yer alıyor. Paketin tanımladığı betikler arasında `dev`, `build`, `build:core` ve `build:lambda-handler` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

## Güçlü / zayıf
- **HyperFrames güçlü:** Olgunluk ve günlük sürüm; ekosistem ve adaptör çeşitliliği; Studio (görsel editör); bulut render; Docker/CI; preview–render parity; kurumsal destek.
- **HyperFrames zayıf:** 287 açık issue (büyük yüzey alanı); şirket framework'üne bağımlılık; zevk/denetim katmanı yok — çıktının "decided" görünmesini garanti etmez; GSAP adaptörü kullanılırsa GSAP lisansı ayrı konu.
- **motionmaxxing güçlü:** Hazır zevk/QA katmanı; sıfır bağımlılık; tek klasör kurulum; ölçülmüş motion bulguları (eğitim değeri); gate + dürüstlük raporu; ücretsiz ve tamamen yerel.
- **motionmaxxing zayıf:** Bakım geçmişi yok (9 gün, 2 commit, tek geliştirici, release yok); gate'ler kısmi (G1/G4 gözle, lint canvas'ı göremiyor); WebGL ~7–11 fps; GSAP ticari lisans nüansı; Studio/bulut/CI gibi entegrasyonlar yok.

## Ne zaman hangisi?
- **HyperFrames seç:** Üretim hattı/ekip işi yapıyorsanız; CI, Docker, bulut render, Studio ile insan düzenlemesi gerekiyorsa; Figma/PR→video gibi çeşitli girdiler istiyorsanız; uzun vadeli bakım güvencesi ve adaptör esnekliği (Lottie/Three/Anime) önemliyse; framework üzerine ürün kuruyorsanız.
- **motionmaxxing seç:** Tek seferlik ama iyi görünmesi gereken launch filmleri için; "elimdeki AI slop'unu puanla ve düzelt" akışı için; motion kurallarını/QA gate'lerini öğrenmek için; Chrome+Node dışında hiçbir şey kurmadan denemek için.

## Birlikte kullanılabilir mi?
Kısmen. İkisi de aynı çekirdek tekniği kullanıyor (headless Chrome seek + FFmpeg) ama iki ayrı yığın; bir projede birini render motoru seçmek gerekir. motionmaxxing'in gate script'leri kendi kompozisyon yapısına göre çalıştığı için HyperFrames projesine birebir takılmaz. Gerçekçi kombinasyon: render/ekosistem için HyperFrames + filmi değerlendirirken motionmaxxing'in kural setini (ölü frame, page chrome, end hold) review kriteri olarak ödünç almak. (motionmaxxing zaten "hyperframes" konu etiketiyle ve "aynı lisans" notuyla bu ekosisteme selam veriyor.)

**Uygulama örneği.** Karşılaştırma için aynı altı saniyelik başlık kartını kullanın. İlk turda metin ölçüsü ve hareket eğrisini sabitleyip aynı karenin tekrar üretilebildiğini sınayın. İkinci turda yalnız tasarım yönergesini değiştirin. Böylece zamanlama sapmasını görsel tercih değişikliğinden ayırabilir, iki aracın birlikte kullanımının hangi aşamaya katkı verdiğini görebilirsiniz.

İlgili kaynak — [DESIGN.md](https://github.com/heygen-com/hyperframes/blob/5f22c7d692a1ab2b87de4f9c2e947c8c8fa002ec/DESIGN.md).

## Özet
HyperFrames bir **altyapı**, motionmaxxing bir **zevk filtresi**. HyperFrames ölçek, bakım ve entegrasyonda kazanır; motionmaxxing "tasarım kararı verilmiş görünme" iddiasını ölçüm ve gate'lerle savunur. Büyük ekip/iş akışıysa HyperFrames; hızlı, yerel ve "daha iyi görünsün" odaklıysa motionmaxxing.
