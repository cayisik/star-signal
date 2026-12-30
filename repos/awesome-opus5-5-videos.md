# awesome-opus5-5-videos — Claude Opus 5.5 ile üretilmiş viral videoların prompt arşivi

**Repo:** https://github.com/yihui-dev/awesome-opus5-5-videos · **Dil:** yok (Markdown + JSON) · **Lisans:** MIT

## Ne işe yarar?
İnsanların Claude Opus 5.5'e kod yazdırarak ürettiği kısa videoların (motion graphic, explainer, 3D sahne, oyun) promptlarını tek yerde topluyor. Her kayıt yaratıcının orijinal X gönderisine, çoğu da Skillry'deki canlı yeniden yapımına (remake) bağlanıyor. Amaç basit: promptu kopyala, kendi ajanında çalıştır, videoyu üret.

**Depo yapısı.** [İncelenen sürümde](https://github.com/yihui-dev/awesome-opus5-5-videos/tree/100c705e2c724a3133ab9ed73326f15c6a2a769b) GitHub tarafından listelenen 712 dosyanın 3 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `prompts/` (703), `assets/` (5) ve `data/` (1). `prompts/` altında en sık görülen uzantıların dağılımı 703 `.md`.

## Kullanım alanları
- Kod tabanlı motion graphic ve explainer video üretimi için hazır prompt şablonları
- Three.js, Canvas, SVG, GSAP öğrenmek için gerçek örnekler ve ilham
- Kendi AI ajanı/uygulaması için prompt veri seti (`data/videos.json`)
- Sosyal medya ve ürün tanıtım videosu prototipleme
- Farklı modellerin aynı prompta verdiği sonuçları karşılaştırma

## Avantajlar
- 703 hazır prompt; kategorilere ayrılmış (motion graphics, explainer, 3D, oyun) ve tek tıkla kopyalanabilir.
- Her girdi orijinal yaratıcıya ve gönderiye atıf veriyor; 418 videonun canlı remakesi var.
- Hem Markdown dosyaları hem tek bir JSON dosyası var; script veya ajanla programatik kullanım kolay.
- MIT lisanslı, ücretsiz, kurulum gerektirmiyor; "tek HTML dosyası olarak render et" rehberi pratik.
- Hızlı büyüyor ve güncel: 8.1k yıldız, 828 fork, açılıştan ~3 hafta sonra 10 commit.
- README'deki görsel mozaik, ne arayacağını bilmeyenler için iyi bir keşif yüzeyi.

## Dezavantajlar
- Küratörlük hacme dayalı: "viral" iddiası doğrulanmıyor, kalite/başarı ölçütü yok; 703 girdinin tamamı iyi örnek değil.
- Promptların bir kısmı kısmi (`prompt_partial: true`) ya da yalnızca sonucu tarif ediyor; birebir yeniden üretilebilirlik düşük.
- Ticari huni: tüm bağlantılar UTM'li Skillry'ye gidiyor, görseller Skillry CDN'inde ve site aylık abonelik satıyor. MIT yalnızca repo derlemesi için; video/prompt telifi yaratıcılarda, ticari kullanım belirsiz.
- Tek bakımcı, 10 commit, 1 katkıcı; dış katkılar fiilen sınırlı (açık PR bekliyor) — otobüs faktörü 1.
- Video dosyaları repoda yok; X ve CDN linklerine bağımlı. Gönderi silinirse veya CDN değişirse arşiv delinir.
- Opus 5.5 sürümüne bağlı; model emekliye ayrıldığında promptların davranışı yeni modellerde değişebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **18.073** · Fork: **1.961** · Açık issue/PR: **14** · Son commit: **2026-12-19** · Son sürüm: **yok** · Son push: 2026-12-19 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — 13 Ekim 2026'dan beri sessizdi, 2026-12-19 tarihli commit ile iki aylık aranın ardından yeniden hareket etti; yıldız 17.052'den 18.073'e çıktı, hâlâ release yok.

**Geliştirme geçmişi.** [Ana dalda incelenen 15 kayıt](https://github.com/yihui-dev/awesome-opus5-5-videos/commits/100c705e2c724a3133ab9ed73326f15c6a2a769b/) 2026-09-27 ile 2026-12-28 arasındaki 10 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-28 · 100c705](https://github.com/yihui-dev/awesome-opus5-5-videos/commit/100c705e2c724a3133ab9ed73326f15c6a2a769b) — 5 dosyada 12 satır eklenmiş, 12 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `README.md` ve `assets/cta-free-en.png`.

- [2026-12-22 · e6b86de](https://github.com/yihui-dev/awesome-opus5-5-videos/commit/e6b86de9ec65d39bf8b48c6990d78288797cbbae) — 1 dosyada 2 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `README.md`.

## Best practices
- **Senaryo:** 30 saniyelik motion graphic prototipi → **Nasıl kullanılır:** Promptu kopyala, sonuna "tek HTML dosyası, 1920×1080, 30 fps, deterministik; MediaRecorder ile kaydet" ekle ve tarayıcıda çalıştır.
- **Senaryo:** Kendi ajanın için prompt veri seti → **Nasıl kullanılır:** `data/videos.json` dosyasını çek; `prompt_partial: true` olanları ele, `category` ve `tech_tags` ile filtrele, kaynak URL'yi metadata olarak sakla.
- **Senaryo:** Model karşılaştırması → **Nasıl kullanılır:** Aynı promptu Opus 5.5 ve kendi modelinde çalıştır; Skillry'deki remake ile yan yana koyup sapmayı not et.
- **Senaryo:** Ekip içi prompt kütüphanesi → **Nasıl kullanılır:** Yalnızca atıf koruyarak al; her dosyaya yaratıcı, X linki ve erişim tarihi ekle; ticari kullanım öncesi yaratıcıdan izin al.
- **Senaryo:** Trend takibi → **Nasıl kullanılır:** Haftalık "Latest prompts" bölümünü ve son commit'i kontrol et; X gönderilerini yerel arşive al, çünkü linkler kalıcı değil.

**Uygulama örneği.** Aynı istemin iki uyarlamasında yalnız kamera hareketini değiştirin. Sonuçları karşılaştırırken kaynak videoda olup istemde anlatılmayan kurgu, ses ve son işlem kararlarını işaretleyin. Arşivde başarılı örnekleri görmek kaç başarısız denemenin elendiğini söylemez.

İlgili kaynak — [data/videos.json](https://github.com/yihui-dev/awesome-opus5-5-videos/blob/100c705e2c724a3133ab9ed73326f15c6a2a769b/data/videos.json).

## Alternatifler
- **athemeroy/awesome-opus-5-5-videos** — 1.000+ videoyu yöntem ve analiz dokümanlarıyla inceliyor; araştırma/rapor istiyorsan bunu seç.
- **Skillry (skillry.dev)** — Orijinal ile remake'i yan yana izlemek ve tıklayarak denemek için repo yerine doğrudan siteyi kullan.
- **X/Twitter arama + kendi arşivin** — En güncel ve lisansı en net içerik için; özellikle ticari kullanım planlıyorsan.
- **gdl11/awesome-videos-prompt ve fork'lar** — Aynı içeriğin kopyaları; alternatif değil, arama sonucu gürültüsü.

## Karar özeti
- ✅ **Kullan:** Hızlı ilham, hazır prompt, kod tabanlı animasyon öğrenme ve kendi ajanın için ham veri seti arıyorsan.
- ❌ **Kullanma:** Üretim kalitesi doğrulanmış, lisansı net, uzun vadeli ve bağımsız bir arşiv gerekiyorsa; tek bakımlı ve ticari huniye bağlı bir liste bunu karşılamaz.
- ↻ **2026-12-03 kontrolü:** «aktif» etiketi yanıltıcı: 13 Ekim'den beri push yok (51 gün), release yok. Yıldız 8.143 → **17.052** — liste büyüyor ama içerik güncellenmiyor. Karar aynı; arşivi «yaşayan» değil «donmuş» say.
