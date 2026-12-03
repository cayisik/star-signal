# Scrapling — tek istekten tam ölçekli taramaya kadar her şeyi tek Python kütüphanesinde toplayan, kendini onaran seçicileri olan kazıma çerçevesi

**Repo:** https://github.com/D4Vinci/Scrapling · **Dil:** Python · **Lisans:** BSD-3-Clause

## Ne işe yarar?
Hızlı HTTP istekleri, gizlenen (stealth) tarayıcılar, güçlü seçiciler ve eşzamanlı tarayıcı (spider) altyapısını tek pakete toplayan bir web kazıma çerçevesi. `Fetcher` ile TLS parmak izi taklit eden hızlı istekler yapılıyor, `StealthyFetcher` ile Playwright/Chrome üzerinden Cloudflare Turnstile gibi engeller aşılıyor, `Spider` ile Scrapy benzeri eşzamanlı tarama kuruluyor (proxy rotasyonu, AutoThrottle, duraklat/devam et, JSON/CSV/XML çıktı). Ayırt edici tarafı **uyarlanabilir seçiciler**: sayfa yapısı değişince kaydedilmiş öğeyi benzerlik algoritmasıyla yeniden buluyor. Üstüne MCP sunucusu, agent skill, hazır Markdown üretimi (`page.markdown()`) ve Docker imajı var.

## Kullanım alanları
- **Tek sayfa, hızlı:** 50 satırla fiyat/başlık tablosu çekmek; tarayıcı açmadan.
- **JavaScript ağırlıklı siteler:** Sonsuz kaydırma, oturum açma, dinamik içerik; CDP üzerinden var olan tarayıcıya bağlanarak.
- **Ölçekli tarama:** Kural tabanlı (`CrawlSpider`), site haritası (`SitemapSpider`), RSS/CSV akışı veya Shopify mağazası şablonlarıyla; Ctrl+C ile durup aynı klasörden devam etmek.
- **Değişen tasarımlar:** Aylık kazıma işinin seçicileri kırıldığında, uyarlanabilir takip ile elle yama yapmadan devam etmek.
- **Ajan iş akışı:** MCP sunucusu üzerinden ajanın gezinmesi, ekran görüntüsü alması, arka plandaki API yanıtlarını okuması.
- **RAG besleme:** Bir sayfayı (ya da `ContentSpider` ile tüm siteyi) temiz Markdown'a çevirmek; model çağrısı olmadan.

## Avantajlar
- **Uçtan uca:** İstek + gizlenme + ayrıştırma + tarama + çıktı tek kütüphanede; Scrapy + Playwright + BeautifulSoup yığınını kurmaya gerek yok.
- **Uyarlanabilir seçiciler gerçek fark:** Site yapısı değişince öğeyi benzerlikle yeniden bulan az sayıda araçtan biri — bakım maliyetini düşürüyor (kendi olçümünde AutoScraper'dan 5,5 kat hızlı).
- **Hız:** 5.000 iç içe öğede 1,99 ms; BS4+lxml ~1.562 ms, html5lib ~3.413 ms. Parsel/lxml ile başa baş, üstüne zengin API.
- **Ajan dostu:** MCP sunucusu + kurulabilir Agent Skill; prompt-injection'a karşı önlem ve modele giden içeriği kısma iddiası var.
- **Operasyonel kolaylıklar:** `robots_txt_obey`, alan adı bazlı gecikme, engellenme tespiti + yeniden deneme, kaydedilmiş yanıtla çevrimdışı geliştirme modu, hazır Docker imajı.
- **BSD-3-Clause + olgun:** 53 katkıcı, 55 sürüm, 17 Kasım 2026'ya kadar commit, 92% test kapsamı iddiası, tam tip ipuçları.

## Dezavantajlar
- **Bağımlılık ağırlığı:** `pip install scrapling` yalnızca ayrıştırıcıyı kuruyor; `fetchers` için ayrı ekstra + `scrapling install` ile tarayıcı ve sistem bağımlılıkları indiriliyor. Docker imajı büyük.
- **Yalnızca Python:** Node/Go hattında kullanmak için ayrı servis gerekir.
- **Engel aşma yarışı:** Cloudflare/Turnstile çözümü bugün çalışan bir yarış; site tarafı değiştiğinde kırılır ve "aşma" iddiası hukuken/etik olarak site kurallarına bağlı (README'de de uyarı var).
- **Açık hatalar uyarlanabilirliği vuruyor:** #574 hedef öğe silindiğinde benzerlik skorunun yanlış öğeyi seçmesi; #577 sunucudan gelen `euc_kr` kodlamasının normalize edilmemesi; #563 `<base href>` yok sayılması.
- **README sponsor reklamı dolu:** Gerçek doküman readthedocs'ta; ilk kez bakan için "bu bir proxy reklamı mı, kütüphane mi" belirsizliği var.
- **Benchmark'lar kendi ölçümü:** Karşılaştırma tabloları yazarın testi; bağımsız doğrulama yok.
- **Öğrenme eğrisi:** Spider + oturum + proxy + seçici katmanlarını birlikte öğrenmek, `requests` + basit seçici alışkanlığından belirgin sıçrama.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **107.768** · Fork: **11.350** · Açık issue/PR: **21** · Son push: 2026-12-03 · Son sürüm: **v0.5.2** (2026-11-29)
- Son commit: **17 Kasım 2026** (`docs: remove a sponsor`) · Yıldız: **103.834** · Açık issue: **4** · Son sürüm: **v0.5.1 (4 Kasım 2026)**, 55 sürüm
- Kuruluş: 13 Ekim 2024 · ~16 MB · 53 katkıcı · BSD-3-Clause · PyPI + Docker (pyd4vinci/scrapling)
- Değerlendirme: **çok aktif** — 2 yıllık geçmiş, düzenli sürüm, düşük açık issue; risk kütüphanede değil, kazıma hedeflerinin kendisinde

## Best practices
- **Senaryo:** İlk iş → **Nasıl kullanılır:** `pip install scrapling` ile başla, yalnızca HTTP gerekiyorsa `Fetcher` kullan (tarayıcı indirmeden). JS gerektiğini görünce `pip install "scrapling[fetchers]"` + `scrapling install` ekle.
- **Senaryo:** Kırılgan seçici → **Nasıl kullanılır:** Seçiciyi bulurken `auto_save=True` ile kaydet; sonraki çalıştırmada `adaptive=True` ver, böylece yapı değişince benzerlikle yeniden bulur. Yine de dönen öğeyi şema kontrolünden geçir — #574 yanlış eşleşme örneği.
- **Senaryo:** Uzun tarama → **Nasıl kullanılır:** `crawldir` ver (duraklat/devam), AutoThrottle ve `robots_txt_obey` açık kalsın, sonuçları `to_jsonl()` ile akıt; ilk geliştirmede kaydedilmiş yanıt modunu kullanıp hedef siteyi yorma.
- **Senaryo:** Ajan entegrasyonu → **Nasıl kullanılır:** `pip install "scrapling[ai]"`, MCP sunucusunu başlat ve ajana tool olarak tanıt; tarayıcıyı her ajan çağrısında yeniden açmamak için CDP (`cdp_url`) ile var olan oturuma bağlan.
- **Senaryo:** RAG → **Nasıl kullanılır:** Tek sayfa için `page.markdown()`, site geneli için `ContentSpider` ile Markdown korpusu üret; temizliği kendi eşiklerinle doğrula, çıktıyı doğrudan indekse basma.

## Alternatifler
- **Scrapy** — yalnızca tarama hattı ve olgun ekosistem (middleware, item pipeline) istiyorsan; ama JS/stealth için ayrı Playwright eklentisi gerekir.
- **Playwright (doğrudan)** — tek bir senaryoyu, birkaç sayfa için otomatikleştiriyorsan; tarama çerçevesi fazlalık.
- **Crawlee (Node/Python)** — Node tarafında kalıyorsan; Scrapling'in Python dışına çıkmayan kısmını karşılar.
- **Arşivdeki Agent Reach / playwright-mcp** — asıl ihtiyaç "ajanın sayfayı okuması" ise, genel amaçlı tarayıcı aracı daha az kurulumla yeter.
- **BeautifulSoup + requests** — beş sayfalık tek seferlik işlerde Scrapling'in bağımlılık yükü gereksiz.

## Karar özeti
- ✅ **Kullan:** Düzenli kazıma işin varsa, siteler JS ağırlıklıysa ve seçici bakımından yorulduysan; ajanına kazıma yeteneği vermek istiyorsan; Python hattında kalıyorsan.
- ❌ **Kullanma:** Site kuralları nedeniyle engel aşma kullanmayacaksan (o zaman Scrapy/Playwright daha hafif); tek seferlik küçük işler için; prodüksiyonda sürüm dondurma ve yasal gözden geçirme yapmayacaksan.
