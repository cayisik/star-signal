# cinetic — kodlama ajanına brief verin, film + düzenlenebilir kod alın

**Repo:** https://github.com/Leonxlnx/cinetic · **Dil:** TypeScript + JavaScript + Python · **Lisans:** MIT (kod; ses kayıtları kendi şartlarında)

## Ne işe yarar?
Kodlama ajanınızın (Claude Code, Codex) içine kurulan bir motion design (hareketli grafik/tasarım) becerisi. Kısa bir brief yazıyorsunuz: ürün lansmanı, özellik demosu, ürün güncellemesi ya da açıklayıcı film. Cinetic Studio senaryoyu, zamanlanmış çalışmayı, animasyonu, müzik kurgusunu ve dışa aktarım kontrolünü yürütüyor; sonunda filmin kendisiyle birlikte onu üreten düzenlenebilir kod da elinizde kalıyor. v3 (16 Aralık 2026) Remotion'a bağlı olmaktan çıkıp taşınabilir tek klasörlük bir skill oldu; eski Remotion kiti (v2) repoda ayrıca duruyor.

## Kullanım alanları
- 20–60 saniyelik ürün lansman ve özellik filmleri (varsayılan 1920×1080, 60 fps).
- Ürün güncelleme duyuruları, teaser ve logo sting'leri (kısa kapanış animasyonu).
- Ses olmadan da anlaşılan açıklayıcılar (ör. "Ay gölgesi her ay tutulma yapmıyor çünkü…" demosu).
- Döngüsel sosyal medya klipleri ve dikey kesimler.
- Referans klibin ritmini/hareketini ölçüp ondan ilhamla özgün, düzenlenebilir iş üretme.
- Mevcut React/Remotion projelerinde v2 kitini (`cinetic`) sürdürme.

## Avantajlar
- **Yönetim önce, efekt sonra:** launch direction + zamanlanmış senaryo çalışması, 8 birleştirme efekti, ölçüde tipografi araçları ve tempo/pace incelemesi; ajan "önce ne kıpırdasın" kararını ölçüyle veriyor.
- **Ses ciddiye alınmış:** 70 müzik + 57 ses kaynağı kataloğu (çevrimdışı öneri), aynı ses düzeyinde iki parçayı karşılaştıran yerel dinleme odası, ritim ızgarası ve kredi kaydı birlikte geliyor.
- **Düzenlenebilir teslim:** Film + kaynak kod; bir kelime, fiyat ya da renk değişince yeniden üretim yerine kodu editleyip render ediyorsunuz ("ink = Coral" örneği).
- **Dürüst değerlendirme:** Repo kendi `docs/evaluation.md`'sinde kayıplarını da yayınlıyor: kontrol listesinde %96'ya %73, ev stili yargıcında hep galip; ama tarafsız kör yargıçta 23 karşılaşmanın yalnızca 7'sini kazanmış, yaklaşık 3 kat zaman/token harcamış. Çoğu araç bunu gizler.
- **Taşınabilir kurulum:** `npx skills add Leonxlnx/cinetic --skill cinetic-studio`, Codex/Claude Code pluginleri ya da ZIP/`.skill` dosyası; yerel render, telemetri yok.
- **Hızlı benimsenme ve sürüm disiplini:** 3 ayda v1.1→v3.0 çizgisinde 5+ sürüm, CI'da Studio ve Remotion kiti testleri, her sürümde `.skill` paketi + SHA-256.

## Dezavantajlar
- **Tek bakımcı riski:** 1.205 commit'in sahibi Leonxlnx; diğer iki katkıcı toplam 4 commit. Yıldız sayısı (5.687) bakımı tek başına üstlenen kişiye bağlı.
- **Maliyet ve "parlatma" tuzağı:** Bağımsız testlerde 15 saniyelik film ~18 dakika ve $3,60–$6,26 sürdü; kendi değerlendirmesi de ~3 kat token diyor. v3'ü beş modelle deneyen bağımsız testte yalnızca ikisi kendi başına bitirebilmiş, diğerleri harcama sınırına takılmış.
- **Kör test uyarısı:** Yukarıdaki dürüst tablo v3 öncesi sürümlere ve yapay zekâ yargıçlarına dayanıyor; v3 henüz tarafsız kör teste girmedi. Lansman filminin ne kadarının insan yönetiminde yapıldığı da belirsiz.
- **Bağımlılıklar hafif değil:** Studio için Python 3.10+ ve FFmpeg (libx264/ffprobe) şart; tam set için `numpy scipy skia-python uharfbuzz opencv-python-headless`. v2 kiti Node 22+ ister ve ilk render'da ~300 MB headless Chromium indirir.
- **Lisans katmanları:** Kod MIT ama ses kataloğu kayıtların kendi şartlarında (kredi/koşul kontrolü sizde); v2 Remotion motoru ücretsiz yalnızca bireyler ve 3 kişiye kadar şirketler için, büyüğüne ücretli şirket lisansı gerekir.
- **İnce kenarlar:** Yeni açık kayıtlar arasında boşluksuz dillerde (Çince/Japonca/Tayca) kelime gruplama, `review.py`'nin girdi üzerine yazması ve macOS'ta Skia hizalama sorunları var; hepsi Aralık'ta, düzeltme hızı yüksek ama kuyruk taze.
- **Görsel tavan:** Her şey kodla çizildiği için gerçekçi insan/yüz ve fotoğrafik görüntü yok; marka/ref görseli vermezseniz sonuç stilize kalır.

## Repo sağlığı
- Son commit: 19 Aralık 2026 · Yıldız: **5.687** · Açık issue: **17** · Son sürüm: **v3.0.0 (16 Aralık 2026)**
- Açılış 28 Eylül 2026; ~3 ayda 5.687 yıldız, 369 fork. Son içerik commit'i 16 Aralık ("Codex plugin + 60 saniyelik kesit"), 19 Aralık yalnızca sponsor dokümanı.
- Katkı: Leonxlnx 1.205 commit; ThomasKirst 3, mogheess 1 — fiilen tek kişi.
- Sürüm çizgisi: v1.1.0 (18 Eki) → v1.5.1 (4 Kas) → v2.0.0 (29 Kas) → v3.0.0 (16 Ara). 498 dosya; konu etiketleri: agent-skills, claude-code, launch-video, motion-design, remotion.
- **Değerlendirme: aktif ve hızlı, ama tek kişilik.** Lansman haftasında viral ivme var; üretim bağımlılığı kurmadan önce yalnız bakımcı ve taze hata kuyruğu hesaba katılmalı.

## Best practices
- **Senaryo:** 20 saniyelik özellik filmi (çevirmen örneği) → **Nasıl kullanılır:** Brief'e değişen şeyi açıkça yazın ("resmî Almanca yerine arkadaş tonu"), boyutu ve süreyi belirtin, filmin yanında düzenlenebilir kaynağı ve kredi dosyasını isteyin.
- **Senaryo:** İlk deneme ve öğrenme → **Nasıl kullanılır:** `examples/jump` ile başlayın; `ink = "Cobalt"` satırını `"Coral"` yapıp tek kare render'la paletteyi kontrol edin. Bu, çevrimi (edit → render) bir dakikada gösterir.
- **Senaryo:** Referanslı iş → **Nasıl kullanılır:** "Şu anı incele" deyip yerel klibi gösterin; ajan zamanlama/hareketi ölçüp özgün çizim üretir. Sesli/sessiz varyantı brief'te belirtin (tutulma örneğinde ses olmadan anlatım).
- **Senaryo:** Müzik seçimi → **Nasıl kullanılır:** Kataloğdan en az iki farklı parçayı aynı sahnede aynı düzeyde dinleyin; `sound.py suggest` ve `rhythm.py` ızgarasıyla kesmeyi ölçüye oturtun, lisans/krediyi proje klasöründe saklayın.
- **Senaryo:** Teslim öncesi kontrol → **Nasıl kullanılır:** Kaba kesimde `tempo.py` ile sessiz/durgun saniyeleri bulun; yan yana oynatma ve `review.py` dışa aktarım kontrolünü çalıştırın. Harcama sınırı koyun: parlatma döngüsü token yakar.
- **Senaryo:** Mevcut Remotion projesi → **Nasıl kullanılır:** v3 Studio her renderer'la çalışır ama eski projeyi bozmayın; v2 kitini (`cinetic` skill) sürdürün, yeni filmlerde Studio isteyin.

## Alternatifler
- **Remotion (doğrudan)** — React ekibiniz var ve videoyu ürün kodunuza gömmek istiyorsanız; ajan yönlendirmesi ve hazır onay/tempo incelemesi yok.
- **HyperFrames** — Sayfadan/HTML'den video üretiyorsanız; brief'ten yönetmenlik yerine HTML sahnesini makineye çevirir.
- **cinecode** — Tek `film.html` ile hızlı, onay kapılı, Türkçe birinci sınıf hat istiyorsanız; sürekli seri üretimde (STATE.md'li uzun işler) daha uygun.
- **Manim / Motion Canvas** — Matematik/teknik animasyonda programatik kesinlik; hikaye, ses ve kredi akışını siz kurarsınız.
- **After Effects + şablon** — Teslim tarihi ve öngörülebilir kalite garanti ise hâlâ en güvenli üretim hattı.
- **Runway / Kling / Sora** — Gerçekçi insan ve fotoğrafik görüntü gerekiyorsa; Cinetic bunu bilerek yapmıyor.

## Karar özeti
- ✅ **Kullan:** Claude Code/Codex günlük aracınızsa; kodla üretilen, düzenlenebilir lansman/açıklayıcı film yapıyorsanız; tempo, ses ve kredi disiplinini hazır istiyorsanız; bir kelime/palette değişiminde filmi yeniden üretmek yerine kodu editlemek istiyorsanız.
- ❌ **Kullanma:** 4+ kişilik şirkette v2 Remotion kitini lisanssız kullanacaksanız; gerçekçi yüz/fotoğrafik görüntü şartsa; token bütçesi kısıtlıysa (kör testte ~3 kat maliyet); tek bakımcı riskini üretim bağımlılığında kabul edemiyorsanız; her kayda kredi incelemesi yapacak vaktiniz yoksa.
