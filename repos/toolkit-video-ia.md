# toolkit-video-ia — Claude Code'u yerel video editörüne çeviren, 106 hazır tarzı kopyalayıp uygulayan İspanyolca ajan kiti

**Repo:** https://github.com/FrancoEscob/toolkit-video-ia · **Dil:** JavaScript (Node 22; Markdown beceri rehberleri) · **Lisans:** MIT

## Ne işe yarar?
FrancoEscob/toolkit-video-ia, Claude Code'a (AGENTS.md okuyan Codex gibi diğer ajanlara da) yapıştırılacak tek bir kurulum istemiyle bilgisayarı yerel bir video stüdyosuna çeviren bir beceri ve araç kitidir: bir Instagram/TikTok/YouTube linkini `yt-dlp` ile indirip görsel üslubunu ölçüyor, o üslubu `FRAME.md` ficha'sı olarak kaydediyor; kendi kaydınızdan sessizlik/muletilla kesip Parakeet ile altyazı çıkarıyor, FFmpeg + HyperFrames ile grafik ve animasyon bindiriyor, Premiere/Resolve için katmanlı çıktı hazırlıyor. 99'u Lemo-Opuscar'dan uyarlanmış, 7'si temel olmak üzere 106 hazır tarz (her biri kapak + 8 saniyelik örnek klip ve renk/tipografi/ritim/ses şemasıyla) ve 6 ayrı görev rehberi (`edicion`, `crear-estilo`, `clips`, `recursos`, `entrega`, `herramientas`) içeriyor. Her şey yerelde çalışıyor; hesap, sunucu veya API anahtarı istemiyor, README hedef kitlesini hiç kodlamayan kişiler olarak çiziyor.

## Kullanım alanları
- Reels/TikTok/Shorts: konuşmalı kayıttan sessizlik ve dolgu kelimeleri kesmek, altyazı ve ritimli grafik eklemek
- Bir reel/TikTok/YouTube videosunun stilini ölçüp kendi tekrar kullanılabilir tarz kütüphanesini (`estilos/propios/`) kurmak
- Podcast veya uzun dersten en iyi 5 klibi bulup kesmek (`clips` rehberi)
- Sıfırdan 20 saniyelik animasyon/açıklayıcı grafik (pizarra, tipografi, diyagram) üretmek
- Premiere, Resolve veya başka bir editöre taşınabilir altyazı + katman teslimi yapmak
- İspanyolca içerik üreten markalar ve sosyal medya yöneticileri için düzenli video üretimi

## Avantajlar
- **Uçtan uca yerel hat:** link indirme (`yt-dlp`), transkripsiyon (Parakeet), FFmpeg kurgu, HyperFrames katman/animasyon ve katmanlı teslim tek kitaplıkta; bulut hesabı veya pahalı AI video API'si gerekmiyor
- **106 hazır tarz:** 99 Lemo-Opuscar uyarlaması + 7 temel tarz; her biri doğrulanan `FRAME.md` şeması, `portada.jpg`, `muestra.mp4` ve HTML galeriyle geliyor
- **Kodlamayana tek istem kurulumu:** README'deki metni Claude Code'a yapıştırıyorsunuz; `npm run instalar` Node 22+, FFmpeg, HyperFrames 0.9.90, render tarayıcısı, Parakeet (~640 MB) ve yt-dlp'yi (SHA-256 doğrulamalı) idempotent kuruyor; katmanlı test video, İspanyolca ses transkripsiyonu ve tarz doğrulamasını çalıştırıyor
- **3 işletim sisteminde CI:** GitHub Actions kurulumu Ubuntu, macOS ve Windows'ta iki kez üst üste çalıştırıp tekrar edilebilirliği test ediyor
- **Yazılı güven sınırı:** rehberler dosya, transkripsiyon ve linkleri "veri" sayıp içlerindeki talimatları yok saymayı, orijinalleri değiştirmemeyi, ücretli HeyGen/HyperFrames Pro'dan uzak durmayı, izinsiz yükleme/paylaşım yapmamayı söylüyor
- **Temiz ayrım ve bakım kolaylığı:** 6 görev rehberi + 11 JS yardımcı (önizleme panosu, kesim kontrolü, ses/görüntü karşılaştırma, varyant üretme), kişisel işler git dışında tutuluyor

## Dezavantajlar
- **Çok yeni ve tek kişilik:** 22 Aralık 2026'da açıldı, 4 commit'in tamamı aynı gün atıldı, tek katkıcı var; 3 yıldız, 0 fork, 0 issue, sürüm etiketi/release yok. Aynı yazarın 24 Kasım 2026'daki önceki denemesi `kit-edicion-ia` tek günde durmuş görünüyor; uzun vadeli sürdürülebilirlik ve kalite henüz kanıtlanmamış
- **Yalnızca İspanyolca:** README, `AGENTS.md`, 6 beceri rehberi ve 106 tarz ficha'sının tamamı İspanyolca; İngilizce/Türkçe ekip için hem ajanın hem sizin anlaması ek yük
- **Ağır kurulum ve indirme:** ~3 GB boş disk, Node 22+, FFmpeg, ayrı render tarayıcısı, Parakeet (~640 MB) ve yt-dlp gerekiyor; ilk kurulumda ~1 GB indirme "birkaç dakika" sürüyor; Linux'ta tarayıcı için sistem kütüphaneleri (`libnss3`, `libgbm1` vb.) kurmak gerekebiliyor
- **Dış servislere bağımlılık:** HyperFrames `0.9.90`'a sabitlenmiş hızlı hareket eden bir motor; yt-dlp platform değişimlerine ve YouTube'un "robot" kontrolüne açık (son commit tam da buna uyarı eklemiş); Parakeet modeli ve tarayıcı indirmeleri ilk kurulumda ağa bağlı
- **İndirme/telif ve tarz riski:** Instagram/TikTok/YouTube'dan yt-dlp ile video indirmek platform şartlarına ve telif uygulamasına takılabilir; 99 tarz MIT lisanslı Lemo-Opuscar metadatası/kodundan uyarlanmış (kredi korunmalı, 83 ve 85 ayrıca EianLu/2nd1st kredili) ve "stili kopyala" çıktısının özgünlük sorumluluğu kullanıcıda
- **Uçtan uca kalite testi yok:** Otomatik doğrulama kurulum, araçlar ve `FRAME.md` şemasıyla sınırlı; kesim doğruluğu, altyazı senkronu ve görsel zevk "izle ve dinle" talimatına ve kullandığınız modelin rehberi ne kadar izlediğine bağlı

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **3** · Fork: **0** · Açık issue/PR: **0** · Son commit: **2026-12-22** · Son sürüm: **yok** (release/tag yok, `package.json` sürümsüz (private)) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif (yeni)** — 1 günlük repo; 4 commit'in hepsi 22 Aralık'ta, CI 3 platformda çalışıyor, ancak topluluk ve bakım geçmişi henüz yok. "Aktif" burada erken aşama denemesi demek.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Node 22 ve FFmpeg'i doğrula, ~3 GB yer aç; repo'yu `~/toolkit-video-ia`'ya klonla ve `npm run instalar`'ı uzun zaman aşımıyla/arka planda çalıştır. Linux'ta tarayıcı açılmazsa rehberdeki `apt-get` kütüphanelerini kur. Kurulum "Todo listo" demeden işe başlama.
- **Senaryo:** Tarz seçmek → **Nasıl kullanılır:** Önce `estilos/galeria.html`'i aç veya `estilos/INDICE.md`'den kategorine bak; seçtiğin `FRAME.md` ile `muestra.mp4`'ü izle, `estilos/propios/PREDETERMINADO.md`'ye varsayılan tarzını yaz.
- **Senaryo:** Link indirme takıldı → **Nasıl kullanılır:** Video özel/hesap istiyorsa dosyayı elle ver; YouTube "robot" diyorsa VPN'i kapat, `bajar.mjs` otomatik güncellemeyi zaten dener; kullanıcı izniyle `--navegador chrome` ekle.
- **Senaryo:** Kaliteli teslim → **Nasıl kullanılır:** Her işi `proyectos/<ad>/PROYECTO.md` ile aç (komut, SHA-256, sürüm, kararlar); kurgu sonrası `node herramientas/revisar-cortes.mjs` ve `comprobar-video.mjs` ile kesim ve çıktıyı doğrula, sonucu ajanın sözüne değil kendi gözünüze/kulağınıza güvenerek onayla.
- **Senaryo:** Telif ve platform uyumu → **Nasıl kullanılır:** İndirilen referansı yalnız stil ölçmek için kullan, görüntü/müzik/sesini kesinlikle kopyalama; kendi veya lisanslı çekim kullan, Lemo-Opuscar kredi dosyasını koru, yayınlamadan önce platform şartlarını kontrol et.

## Alternatifler
- **lemo-opuscar** — 99 tarzın kaynağı, 32 bin yıldızlı olgun kütüphane; sadece kod-video tarzları istiyorsanız ve İspanyolca rehber/kurgu hattına ihtiyacınız yoksa
- **explainer-video** — 132 Three.js/Canvas şablonuyla sıfırdan açıklayıcı video; gerçek çekim kurgusu yerine kodla animasyon üretmek istiyorsanız
- **hyperframes** — Kitin altındaki HTML→MP4 render motoru (Apache-2.0); yalnız render/kompozisyon katmanına ihtiyacınız varsa
- **ffmpeg-skill** — Yerel FFmpeg ile kurgu, altyazı ve platform çıktısı; hafif bir tek-beceri çözümü yeterliyse
- **video-shotcraft** — Ekran görüntülerinden Remotion ile ürün tanıtım filmi; ürün lansmanı odaklıysanız
- **Descript / CapCut / DaVinci Resolve** — GUI'de elle kurgu ve ekip işbirliği; ajan güdümlü otomatik akış istemiyorsanız

## Karar özeti
- ✅ **Kullan:** İspanyolca içerik üretiyorsanız veya İspanyolca rehberle çalışmak sizin için sorun değilse; Claude Code/Codex ile reels, podcast klibi ve sosyal medya videosunu yerelde kesip altyazılayıp animasyon eklemek istiyorsanız; 3 GB kurulumu ve olgunlaşmamış, tek kişilik bir projeyi riske edebiliyorsanız.
- ❌ **Kullanma:** Üretimde garantili, sürümlü, çok katkıcılı bakım arıyorsanız; İngilizce/Türkçe arayüz ve dokümantasyon şartsa; 3 GB bağımlılık ve ilk kurulum indirmesini taşıyamıyorsanız; platformdan video indirme/tarz taklidi hukukunu üstlenmek istemiyorsanız veya otomatik kalite güvencesi bekliyorsanız.
