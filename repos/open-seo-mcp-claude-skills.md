# open-seo-mcp-claude-skills — Claude için SEO/GEO denetim, anahtar kelime ve sıralama becerileri (canlı veri Ryze'ın ücretli MCP bağlayıcısından gelir)

**Repo:** https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills · **Dil:** Shell · **Lisans:** MIT

## Ne işe yarar?
Ryze AI'nın yayınladığı 8 adet Claude "skill" (SKILL.md talimat dosyası): site denetimi, anahtar kelime araştırması, sıralama takibi, rakip kelime farkı, backlink kontrolü, içerik brief'i, SEO vs reklam karşılaştırması ve AI kaynaklı trafik analizi. Beceriler MIT lisanslı ve Search Console/GA4 CSV dışa aktarmalarıyla çevrimdışı da çalışabiliyor; ancak canlı Google Search Console, GA4, Google Ads ve DataForSEO verisi yalnızca `https://connector.get-ryze.ai/mcp` adresindeki **barındırılan Ryze MCP bağlayıcısı** ve aktif bir Ryze planı/denemesiyle geliyor. Repo bir uygulama değil; 8 Markdown talimatı, 420 baytlık `install.sh` ve Claude Code eklenti/arket dosyalarından oluşuyor.

## Kullanım alanları
- Claude Code içinde "sitemde SEO denetimi yap" diyerek Search Console + GA4 verisinden indeksleme, CTR anomalisi, düşen sayfa ve hızlı kazanım raporu çıkarmak
- Rakibin sıralandığı ama sizin sıralanmadığınız kelimeleri (competitor-gap) ve backlink profilini karşılaştırmak
- GA4'teki ChatGPT/Perplexity/Claude/Gemini yönlendirmelerinden AI görünürlüğü (GEO) ölçmek
- Organik sıralandığınız kelimelere reklamda fazla ödeme yapıp yapmadığınızı `seo-vs-ads` ile bulmak
- Ryze hesabı olmadan yalnızca Search Console/GA4 CSV çıktılarıyla "kanıta dayalı" denetim yapmak

## Avantajlar
- Beceriler sade Markdown: MIT lisanslı, okunabilir, başka istemcilere (Cursor, Claude Desktop, ChatGPT) kopyalanabilir; kilitli bir kod tabanı değil
- Akışlar somut MCP araç adları ve adım listesi içeriyor (`google_search_console__runRawSearchAnalytics`, `getIndexationSummary` vb.); "veri yoksa tahmin etme" kuralı ve CSV yedeği README'de açıkça var
- Claude Code'da tek komutla eklenti kurulumu (`claude plugin install open-seo-mcp-skills@ryze-open-seo`), MCP bağlayıcısı eklentiyle birlikte geliyor
- Yalnızca talimat dosyaları olduğu için tedarik zinciri riski düşük (çalıştırılabilir kod neredeyse yok; bağımsız SkillAttest taramasında yüksek/kritik bulgu çıkmamış)
- Tüm veri yerine kullanıcının kendi Ryze çalışma alanı ve kendi bağlı hesapları üzerinden okunuyor; yazma işlemleri onay istiyor

## Dezavantajlar
- **Asıl iş parçası ücretli:** "Open source" etiketi yalnızca prompt dosyaları için; canlı araçlar Ryze planı/triali istiyor. Bağımsız incelemeye göre SEO planı $129/ay, reklam planı $89/ay (Aralık 2026 fiyatları; ikincil kaynak)
- Gerçek kod neredeyse yok (dil istatistiği Shell = 420 baytlık `install.sh`); "repo" 8 talimat dosyası + tanıtım GIF/PNG'leri ve pazarlama bağlantılı README'den ibaret. Kütüphane/araç olarak katkı alanı dar
- Yıldız/çatal sayısıyla orantılı topluluk kanıtı yok: 13 bin yıldıza karşılık 18 commit, 2 katkıcı, sadece 10 issue/PR ve 0 sürüm etiketi; büyüme büyük ölçüde README içi kampanya bağlantıları ve listeleme siteleri üzerinden gelmiş görünüyor
- Veri bir üçüncü taraf (Ryze MCP) üzerinden akıyor; Search Console/GA4/Ads hesaplarınızı barındırılan bir bağlayıcıya yetkilendirmeniz gerekiyor
- Ürünün kendisine dair bağımsız geri bildirim zayıf: Trustpilot'ta 19 incelemede 4.0/5, olumsuz yorumlar "sayılar tutmuyor", "AI unutuyor", "bağlantı kopuyor" şikâyetleri (küçük örneklem, kısmen rakip blogundan)
- Bakım sinyali zayıf: sürüm etiketi yok, `plugin.json` "0.2.0" diyor; README'deki kurulum komutu eski repo adını (`ryze-open-seo-mcp-claude-skills`) kullanıyor, GitHub yönlendirmesi olmadan kırılır

## Repo sağlığı
- Son commit: 2026-12-03 · Yıldız: **13.082** · Fork: **431** · Açık issue/PR: **5** · Son sürüm: **yok** (release/tag 0; plugin.json 0.2.0) · Dil: Shell · Lisans: MIT
- Değerlendirme: **bakımda** — 2026-08-29'da açıldı, toplam 18 commit ve 2 katkıcı; son commit 3 Aralık 2026, sürüm/CI yok, issue trafiği büyük ölçüde dışarıdan tanıtım/PR talepleri.

## Best practices
- **Ücretsiz deneme senaryosu:** Claude Code'da `claude plugin install open-seo-mcp-skills@ryze-open-seo` kurun, ama önce yalnızca `seo-audit` becerisini kendi Search Console CSV dışa aktarmalarınızla çalıştırın; canlı bağlayıcıyı ancak tek bir mülk (property) için deneme süresinde açın.
- **Hesap erişimi:** Bağlayıcıya yalnızca test amaçlı bir GA4/Search Console mülkü bağlayın; kurumsal veya müşteri hesaplarını bağlamadan önce Ryze çalışma alanın izinlerini ve onay akışını gözden geçirin.
- **Veri doğrulama:** `seo-audit` raporundaki tıklama/izlenme sayılarını ilk seferde Search Console arayüzüyle manuel karşılaştırın (olumsuz yorumların odağı "yanlış sayı").
- **Kurulum komutu tuzağı:** README'deki `ryze-open-seo-mcp-claude-skills` adı eski; doğru güncel ad `Ryze-AI-Adgent/open-seo-mcp-claude-skills`. `git clone` edip `bash install.sh` yolunu veya güncel adı kullanın.
- **Kendi bağlayıcınızla karma:** Becerileri yalnızca talimat olarak tutup kendi DataForSEO/GSC MCP sunucunuzla eşleştirmek teknik olarak mümkün; böylece Ryze aboneliğine bağlı kalmazsınız.

## Alternatifler
- **google-search-console MCP / GA4 resmi veya açık kaynak MCP sunucuları** — kendi Google kimliğinizle doğrudan, aracı abonelik olmadan çalışmak istiyorsanız
- **claude-seo (AgriciDaniel)** — MCP bağlayıcısına/aboneliğe bağlı kalmadan daha geniş SEO denetim talimatları ve araçları arıyorsanız
- **DataForSEO MCP + kendi anahtarınız** — anahtar kelime/backlink/SERP verisini kendi API hesabınızla, aracı markajı olmadan çekmek istiyorsanız
- **Semrush / Ahrefs** — hazır arayüz, rakip takibi ve ekiple paylaşım öncelikliyse (daha pahalı, Claude içine gömülü değil)
- **Ryze AI'nın diğer repoları** (`ryze-ai-agent-seo-skills`, `ryze-ai-agent-google-search-console-mcp`) — aynı sağlayıcıdan yalnızca Search Console odaklı daha dar beceri seti yeterliyse

## Karar özeti
- ✅ **Kullan:** Claude Code ile SEO/GEO analizi yapıyorsan ve Ryze ekosistemine (veya deneme planına) zaten erişimin varsa; ya da becerileri yalnızca Markdown talimatı olarak kendi göstergelerinizle/CSV çıktılarınızla kullanmak istiyorsan. Hazır, okunabilir ve MIT lisanslı akış şablonları arıyorsan.
- ❌ **Kullanma:** Ücretsiz, aracısız ve bağımsız bir açık kaynak SEO aracı bekliyorsan; canlı veri için üçüncü taraf MCP'ye hesap yetkilendirmek istemiyorsan; yıldız sayısını olgunluk göstergesi sayıp üretim/kurumsal iş akışına gömmeyi planlıyorsan; sürümlü sürümler, CI ve geniş katkı topluluğu şartın varsa.
