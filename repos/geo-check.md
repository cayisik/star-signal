# geo-check — Siteyi arama motorları ve yapay zekâ botları için puanlayan, bağımlılıksız denetim aracı

**Repo:** https://github.com/DevBruceWayne/geo-check · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
geo-check, bir sitenin Google ve yapay zekâ aramalarınca (ChatGPT, Perplexity, Claude) okunup okunamadığını denetler ve 100 üzerinden puan verir. Bot izinleri, ham HTML, JSON-LD (yapılandırılmış veri), site haritası ve `llms.txt` gibi dosyalara bakar, eksikleri sıralar ve hazır düzeltme dosyaları üretir. Komut satırı, 19 araçlı MCP sunucusu, yerel web paneli, GitHub Action ve 10 ajan becerisi (9 uzman + 1 yönlendirici) olarak gelir.

## Kullanım alanları
- Yayındaki bir sitede engellenen botları, eksik canonical/description etiketlerini ve boş gelen SPA sayfalarını bulmak.
- Next.js, Astro, Nuxt veya statik bir projeyi yayına almadan önce yerelde taramak.
- Kendi siteni rakiple yan yana ya da toplu listede karşılaştırmak.
- Siteyi gezip kırık link, yönlendirme zinciri ve yinelenen başlıkları çıkarmak.
- CI'da puan eşiğin altına düşünce dağıtımı durdurmak.
- Kendi API anahtarınla markanın Perplexity veya OpenAI yanıtlarında geçip geçmediğini yoklamak.

## Avantajlar
- **Sıfır bağımlılık doğru:** çalışma zamanı paketi yok, Node 18+ yetiyor. Yerelde 93 testin 93'ü geçti, `doctor` kontrolü temiz.
- **Anahtarsız ve hızlı başlangıç:** Star Signal sitesinde tek komutla denendi; 87/100 ve üç somut eksik (`sameAs`, `llms-full.txt`, `agent-card.json`) döndürdü.
- **Kanıt düzeyini ayırıyor:** görünürlük matrisi sonuçları "canlı API", "açık API", "yalnız tarama uygunluğu" ve "elle kontrol" diye etiketliyor.
- **Sahte 200'ü yakalıyor:** `llms.txt` yerine HTML dönen SPA'lar puan alamıyor.
- **Türkçe desteği var:** raporlar `--lang tr` ile Türkçe; anahtar kelime ve Search Console CSV çözümü Türkçeyi de tanıyor.
- **Temkinli varsayılanlar:** MCP üzerinden IndexNow gönderimi kuru çalıştırmada, `--apply` var olan dosyanın üzerine yazmıyor.

## Dezavantajlar
- **Puan görünürlüğü ölçmez:** 100 puanın 15'i `llms.txt`, `llms-full.txt` ve `agent-card.json` dosyalarına ait. [Google'ın kendi rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) bu tür dosyaları Google Arama'nın kullanmadığını, üretken arama için özel şema da gerekmediğini söylüyor.
- **Bazı ölçütler yüzeysel:** "alıntılanabilirlik" puanının yarısı sayfada tek bir liste, tablo veya soru başlığı bulunmasıyla, öteki yarısı görsel alt metinleriyle geliyor; hiç görsel yoksa o yarı da tam veriliyor.
- **Bot erişimi taklitle sınanıyor:** istekler yalnız User-Agent değiştirilerek atılıyor. IP doğrulayan bir güvenlik duvarında gerçek bot farklı sonuç alabilir.
- **Becerilerdeki komut çalışmayabilir:** beceri dosyalarının çoğu `npx geo-check` diyor, ancak npm'de bu adda paket yok (30 Aralık'ta 404). Doğrusu `npx github:DevBruceWayne/geo-check`; düzeltme [PR #1](https://github.com/DevBruceWayne/geo-check/pull/1)'de bekliyor.
- **Sürümler dağınık:** kod 4.5.0, npm paketi 4.0.3, son GitHub Release v4.2.0; README bir yerde 19, başka yerde 16 MCP aracı sayıyor.
- **GitHub Action'da boşluk:** `compare` modu `min-score` girdisini yok sayıyor; bu modda eşik dağıtımı durdurmaz.
- **Yerel panelde Host/Origin denetimi yok:** yalnız 127.0.0.1'i dinliyor ama istekte verilen proje klasörlerini okuyabiliyor; işin bitince kapat.
- **Çok genç ve tek kişilik:** üç günde 2.0'dan 4.5'e çıkmış; bağımsız kullanıcı yorumu bulunamadı.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **5** · Fork: **1** · Açık issue/PR: **1** · Son commit: [2026-12-29](https://github.com/DevBruceWayne/geo-check/commit/5d3264813fd6bedc4cbadcb3848ff27109d0f7c9) · Son sürüm: [v4.2.0](https://github.com/DevBruceWayne/geo-check/releases/tag/v4.2.0) (2026-12-27; son etiket v4.5.0) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/DevBruceWayne/geo-check)
- Değerlendirme (2026-12-30): **aktif** — repo 25 Aralık 2026'da açıldı, 44 commit'in 43'ü tek geliştiriciden; son CI çalışması başarılı. Uzun vadeli bakım henüz kanıtlanmadı.

## Best practices
- **Senaryo:** Yayındaki siteye ilk bakış → **Nasıl kullanılır:** `npx -y github:DevBruceWayne/geo-check audit https://site.com --lang tr` çalıştır; önce bot erişimi, ham HTML ve teknik başlıkları düzelt, `llms.txt` ailesini en sona bırak.
- **Senaryo:** CI kapısı → **Nasıl kullanılır:** `audit`, `project` veya `batch` modunda `min-score` kullan; eşiği bugünkü puanın biraz altına koy ve Action'ı hareketli `v4` yerine commit SHA'sına sabitle.
- **Senaryo:** MCP ile ajana bağlama → **Nasıl kullanılır:** Yapılandırmada `github:DevBruceWayne/geo-check#v4.5.0` yaz; böylece ajan her açılışta denetlenmemiş son kodu çalıştırmaz.
- **Senaryo:** SPA'dan sunucu taraflı HTML'e geçiş → **Nasıl kullanılır:** Öncesinde ve sonrasında `audit` alıp ham HTML kelime sayısını karşılaştır; sonucu Search Console'daki indeksleme verisiyle doğrula.
- **Senaryo:** Yapay zekâda marka takibi → **Nasıl kullanılır:** `cite` komutunu kendi anahtarınla aynı sorularla düzenli çalıştır; her soru bir kez sorulduğu için tek sonucu eğilim sayma.

Aynı sitede ana sayfayı, bir ürün sayfasını ve bir yazıyı ayrı değerlendirin. Üçünde de tekrarlanan eksikleri ortak şablonda arayın. Tek sayfada görülen bir sorunu düzeltirken diğer iki sayfayı kontrol grubu olarak saklayın.

## Alternatifler

- **[claude-seo](https://star-signal.winternai.workers.dev/repos/claude-seo/)** — Claude Code içinde 26 alt-skill ve 19 ajanla teknik SEO, GEO/AEO ve site denetimi.
- **[open-seo-mcp-claude-skills](https://star-signal.winternai.workers.dev/repos/open-seo-mcp-claude-skills/)** — Claude için SEO/GEO denetim, anahtar kelime ve sıralama becerileri (canlı veri Ryze'ın ücretli MCP bağlayıcısından gelir).

## Karar özeti
- ✅ **Kullan:** Kurulumsuz, ücretsiz ve Türkçe bir teknik SEO/bot erişimi kontrol listesi istiyorsan ve puanı hedef değil ipucu olarak okuyacaksan.
- ❌ **Kullanma:** Yapay zekâ yanıtlarında gerçekten ne kadar göründüğünü ölçmek, sıralama garantisi almak veya oturmuş, ekip destekli bir araca bağlanmak istiyorsan.
