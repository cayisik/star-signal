# claude-seo — Claude Code içinde 26 alt-skill ve 19 ajanla teknik SEO, GEO/AEO ve site denetimi

**Repo:** https://github.com/AgriciDaniel/claude-seo · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Claude Code için yazılmış, SEO denetimi yapan bir eklenti/skill paketi. 26 alt beceri ve 19 uzmanlaşmış ajandan oluşuyor; teknik SEO, Core Web Vitals, E-E-A-T, Schema.org, yapay zeka aramaları (GEO/AEO), yerel SEO, e-ticaret ve uluslararası SEO başlıklarını kapsıyor. Agent readiness (Lighthouse) tarafına da bakıyor. Amaç hem Google'da sıralamayı hem de ChatGPT/Perplexity/Gemini gibi arayüzlerde alıntılanmayı iyileştirmek.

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
- **Canlı (2026-12-03):** Yıldız: **34.352** · Fork: **4.263** · Açık issue/PR: **57** · Son push: 2026-12-01 · Son sürüm: **v2.7.1** (2026-12-01)
- Son commit: **22 Ekim 2026** (`6be93f4`) · Yıldız: **25.637** · Fork: 3.365 · Açık issue: **79** · Son sürüm: **v2.5.0 (22 Ekim 2026)**, toplam 30
- Oluşturulma: 7 Şubat 2026 · 467 dosya · ~6,9 MB
- Değerlendirme: **aktif** — sürümlü ve düzenli; tek kişilik bakım ve ticari katman dikkat notu

## Best practices
- **Senaryo:** İlk denetim → **Nasıl kullanılır:** Tek bir alt dizinde (ör. blog) başlat, çıkan bulguları Search Console ve PageSpeed Insights ile çapraz doğrula; raporu olduğu gibi müşteriye gönderme.
- **Senaryo:** Schema önerileri → **Nasıl kullanılır:** Üretilen JSON-LD'yi Google Rich Results Test ve Schema Markup Validator'da test et; hatalı şema, hiç şema olmamasından kötüdür.
- **Senaryo:** İçerik değişikliği → **Nasıl kullanılır:** Önce 5–10 URL'de pilot uygula, 2–4 hafta indeksleme ve trafik etkisini izle, sonra yay.
- **Senaryo:** GEO/AEO → **Nasıl kullanılır:** Önerileri deney olarak ele al; alıntılanma takibi için marka+konu sorgularını düzenli ölç, tek seferlik sonuca güvenme.
- **Senaryo:** Ekip kullanımı → **Nasıl kullanılır:** Sürümü sabitle, ücretli katmanın kapsamını netleştir, çıktıyı iç kontrol listesine bağla.

## Alternatifler
- **Screaming Frog / Sitebulb** — crawl tabanlı teknik SEO denetimi; deterministik ve olgun.
- **Ahrefs / Semrush** — backlink, keyword ve rakip analizi; ajan değil platform.
- **Lighthouse CI** — performans/erişilebilirlik kapısı; SEO dışı ama ölçülebilir.
- **Google Search Console API** — gerçek indeksleme ve sorgu verisi; her denetimde birincil kaynak olmalı.
- **Kendi Python script'lerin + GSC API** — dar kapsamlı, tam kontrol istiyorsan.

## Karar özeti
- ✅ **Kullan:** Claude Code kullanıyorsan ve tekrarlanabilir SEO denetim listesi istiyorsan; bulguları birincil araçlarla doğrulayacak vaktin varsa.
- ❌ **Kullanma:** Sıralama garantisi veya otomatik iyileştirme bekliyorsan; GEO/AEO'yu kanıtlanmış kanal sayıyorsan; denetim çıktısını doğrulamadan sitede toplu değişiklik yapacaksan.
