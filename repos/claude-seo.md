# claude-seo — Claude Code içinde 26 alt-skill ve 19 ajanla teknik SEO, GEO/AEO ve site denetimi

**Repo:** https://github.com/AgriciDaniel/claude-seo · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Claude Code için yazılmış, SEO denetimi yapan bir eklenti/skill paketi. 26 alt beceri ve 19 uzmanlaşmış ajandan oluşuyor; teknik SEO, Core Web Vitals, E-E-A-T, Schema.org, yapay zeka aramaları (GEO/AEO), yerel SEO, e-ticaret ve uluslararası SEO başlıklarını kapsıyor. Agent readiness (Lighthouse) tarafına da bakıyor. Amaç hem Google'da sıralamayı hem de ChatGPT/Perplexity/Gemini gibi arayüzlerde alıntılanmayı iyileştirmek.

**Kurulum notu.** [pyproject.toml](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.11`. Bağımlılık bildiriminde `beautifulsoup4`, `requests`, `idna`, `lxml` ve `lxml_html_clean` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/AgriciDaniel/claude-seo/tree/63e1a5905c709e2149f0143d6c29b67892baa140) GitHub tarafından listelenen 646 dosyanın 20 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (232), `skills/` (176) ve `scripts/` (73). `tests/` altında en sık görülen uzantıların dağılımı 230 `.py`, 1 `.txt` ve 1 `.json`. Test adlandırmasına uyan 230 kaynak dosyası arasında [tests/conftest.py](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/tests/conftest.py) ve [tests/test_agentic.py](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/tests/test_agentic.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/.github/workflows/ci.yml) ve [.github/workflows/v2.yml](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/.github/workflows/v2.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Bir sitenin teknik SEO denetimi: crawl, indeksleme, site hızı, canonical, hreflang.
- Core Web Vitals sorunlarını tespit edip önceliklendirmek.
- Schema.org / yapılandırılmış veri önerileri üretmek ve doğrulamak.
- AI arama görünürlüğü (GEO/AEO): içeriğin alıntılanabilirliği için öneriler.
- Yerel SEO (Google Business) ve e-ticaret kategori sayfası denetimi.
- Çok dilli/çok ülkeli sitelerde uluslararası SEO kontrolü.
- Ajans/iç ekip iş akışında tekrarlanabilir denetim raporu üretmek.

## Avantajlar
- **Kapsam geniş:** 26 alt beceri + 19 ajan; teknik SEO'dan GEO/AEO'ya kadar tek paket.
- **Hafif repo:** ~6,9 MB, 467 dosya — klonlaması ve ajan bağlamına alması kolay.
- **Sürüm disiplini:** 30 release, son sürüm v2.5.0 (22 Ekim 2026); değişiklik takibi mümkün.
- **MIT lisans:** ticari ajans işlerinde kullanılabilir.
- **Uzmanlaşmış ajanlar:** tek bir dev prompt yerine iş bölümü yapılmış; her ajan dar kapsamlı.
- **Somut çıktı:** "şunu iyileştir" yerine madde madde bulgu listesi üretmeye yönelik.

## Dezavantajlar
- **Çıktı tavsiyedir, sıralama garantisi değil:** SEO sonuçları algoritmaya, rakip içeriğe ve zamana bağlı; "audit geçti" demek "sıralama yükseldi" demek değil.
- **GEO/AEO yeni ve kanıtsız alan:** AI aramalarında alıntılanma mekanizması hâlâ değişken; bu başlıktaki öneriler deneysel kabul edilmeli.
- **Ticari katman var:** README'de "Pricing" bölümü bulunuyor; ücretsiz çekirdek ile ücretli hizmet ayrımını kullanmadan önce netleştir.
- **Tek geliştirici ağırlıklı:** 79 açık issue ve sürdürülebilirlik belirsiz; kurumsal SLA yok.
- **Claude Code'a bağımlı:** başka ajanlarda çalıştırmak için uyarlama gerekir; Python araçları ayrı kurulum isteyebilir.
- **Denetim ≠ uygulama:** bulguları siteye uygulamak, test etmek ve geri alma planı yapmak sende.
- Toplu değişiklik önerileri tehlikeli olabilir: yüzlerce URL'de otomatik düzenleme, indeksleme kaybına yol açabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **36.520** · Fork: **4.779** · Açık issue/PR: **58** · Son commit: **2026-12-16** · Son sürüm: **v3.0.0** (2026-12-14) · Son push: 2026-12-16 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-16, son sürüm v3.0.0 2026-12-14'te yayımlandı; 36.520 yıldızla büyüme sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/AgriciDaniel/claude-seo/commits/63e1a5905c709e2149f0143d6c29b67892baa140/) 2026-12-01 ile 2026-12-24 arasındaki 6 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Senaryo:** İlk denetim → **Nasıl kullanılır:** Tek bir alt dizinde (ör. blog) başlat, çıkan bulguları Search Console ve PageSpeed Insights ile çapraz doğrula; raporu olduğu gibi müşteriye gönderme.
- **Senaryo:** Schema önerileri → **Nasıl kullanılır:** Üretilen JSON-LD'yi Google Rich Results Test ve Schema Markup Validator'da test et; hatalı şema, hiç şema olmamasından kötüdür.
- **Senaryo:** İçerik değişikliği → **Nasıl kullanılır:** Önce 5–10 URL'de pilot uygula, 2–4 hafta indeksleme ve trafik etkisini izle, sonra yay.
- **Senaryo:** GEO/AEO → **Nasıl kullanılır:** Önerileri deney olarak ele al; alıntılanma takibi için marka+konu sorgularını düzenli ölç, tek seferlik sonuca güvenme.
- **Senaryo:** Ekip kullanımı → **Nasıl kullanılır:** Sürümü sabitle, ücretli katmanın kapsamını netleştir, çıktıyı iç kontrol listesine bağla.

**Uygulama örneği.** Bir sayfada görünen ürün adını, yapılandırılmış veriyi ve başlığı ayrı kaydedin. Denetim aynı tutarsızlığı üç bölümde bildiriyorsa tek düzeltmeye bağlayın. Değişiklikten sonra oluşturulmuş HTML’yi tekrar inceleyin. Şablon kaynak dosyasındaki düzenleme canlı sayfaya yansımamış olabilir.

İlgili kaynak — [PRIVACY.md](https://github.com/AgriciDaniel/claude-seo/blob/63e1a5905c709e2149f0143d6c29b67892baa140/PRIVACY.md).

## Alternatifler

- **[geo-check](https://star-signal.winternai.workers.dev/repos/geo-check/)** — Siteyi arama motorları ve yapay zekâ botları için puanlayan, bağımlılıksız denetim aracı.
- **[open-seo-mcp-claude-skills](https://star-signal.winternai.workers.dev/repos/open-seo-mcp-claude-skills/)** — Claude için SEO/GEO denetim, anahtar kelime ve sıralama becerileri (canlı veri Ryze'ın ücretli MCP bağlayıcısından gelir).
- **[openaeo](https://star-signal.winternai.workers.dev/repos/openaeo/)** — Yapay zekâ yanıtlarında ürün önerilerini ve kaynaklarını denetleyen ajan becerisi.

## Karar özeti
- ✅ **Kullan:** Claude Code kullanıyorsan ve tekrarlanabilir SEO denetim listesi istiyorsan; bulguları birincil araçlarla doğrulayacak vaktin varsa.
- ❌ **Kullanma:** Sıralama garantisi veya otomatik iyileştirme bekliyorsan; GEO/AEO'yu kanıtlanmış kanal sayıyorsan; denetim çıktısını doğrulamadan sitede toplu değişiklik yapacaksan.
