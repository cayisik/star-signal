# last30days-skill — Sosyal medya sinyalleriyle "son 30 gün" araştırması yapan AI agent skill'i

**Repo:** https://github.com/mvanhorn/last30days-skill · **Dil:** Python (+ Node.js) · **Lisans:** MIT

## Ne işe yarar?
Bir AI agent'a (Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenClaw, Grok gibi 50+ ortam) kurulan bir skill. Verdiğin konuyu Reddit, X, YouTube, TikTok, Instagram, HN, Polymarket, GitHub, arXiv, Techmeme, Digg, LinkedIn, StockTwits, Threads, Pinterest ve Xiaohongshu gibi kaynaklarda son 30 günle sınırlı olarak paralel tarar; upvote/like/izlenme/prediction market parası gibi gerçek etkileşim sinyalleriyle puanlar ve bir LLM "judge" ile tek bir özet brief'e dönüştürür. İddiası: "editörlerin değil, insanların oyladığı arama motoru".

## Kullanım alanları
- Toplantı/satış öncesi kişi veya şirket araştırması (son 30 günde gerçekte ne yaptılar?).
- Araç/teknoloji karşılaştırması ("X vs Y" — canlı GitHub yıldızları ve topluluk görüşleriyle).
- Trend keşfi: henüz patlamadan yükselen konuları bulma (discovery modu).
- İçerik üretimi: kitle ağrıları, içerik açıları, alıntılar; haftalık otomatik bülten.
- Pazar/yatırım araştırması: Polymarket oranları ve StockTwits sentiment gibi "parayla oylanmış" sinyaller.
- Trend izleme: watchlist + briefing ile düzenli raporlar (Slack/webhook bildirimli).

## Avantajlar
- **Çoklu kaynak füzyonu:** hiçbir tek AI'nın (ChatGPT/Gemini/Claude) erişemediği duvarlı bahçeleri tek geçişte tarar; v3'te kaynak listesi Digg, arXiv, Techmeme, Meta Ads, StockTwits, Threads, Pinterest ve Xiaohongshu ile genişledi.
- **Etkileşim odaklı sıralama:** SEO değil; gerçek upvote/like/izlenme/para sinyali.
- **Sıfır kurulumla ücretsiz başlangıç:** Reddit, HN, Polymarket, GitHub ve arXiv anahtarsız çalışır; ilk çalıştırmada sihirbaz kalanları açar.
- **Agent-bağımsız dağıtım:** Claude Code market'ten otomatik güncellenir, `npx skills add ... -g` ile 50+ host'a global kurulur; ayrıca codex/grok/clawhub plugin manifestleri var.
- **Yerel çalışır:** araştırma makinede kalır, MIT lisans, izleme/analitik yok; ~297 test dosyası ve CI doğrulaması.
- **Aktif geliştirme:** 56 sürüm, haftalık sürüm temposu, towncrier changelog; sürüm notlarında güvenlik düzeltmeleri ayrı bölümde tutuluyor.

## Dezavantajlar
- **Tam güç için anahtar/cookie yönetimi:** X, TikTok, Instagram, LinkedIn, Xiaohongshu tarayıcı oturumu veya anahtar ister; kutudan çıkan ~5 kaynak. ScrapeCreators/Perplexity/Brave ücretli (ücretsiz kotlar var).
- **Açık güvenlik/ajan riski (#663, açık):** SessionStart hook'unun her oturumda kimlik bilgisi dosyalarını okuması, proxysiz OAuth token yakalama ve tarayıcı cookie'lerinin şifresini çözme — bildiren kişi "kasıtlı sızdırma kanıtı yok" dese de tasarım yüzeyi geniş.
- **Prompt injection yüzeyi (#1082, açık):** `research` çıktısı saf veri değil; tüketen modele hitap eden talimat blokları içeriyor ("SYNTHESIS CONTRACT") ve aynı belge saldırgan kontrolündeki kazınmış metni taşıyor. Skill'i bir ajana verirken bu ayrımı bilmek gerekir.
- **"Judge" bir LLM:** sentez halüsinasyon riski taşır; cilalı çıktı başarısız bir çalıştırmayı gizleyebilir (kaynak durumu raporlanmazsa).
- **Scraping kırılganlığı + ToS riski:** platform değişiklikleri kaynağı bozar; X/Reddit/LinkedIn ToS'ları scraping'i yasaklıyor; tarayıcı cookie'leri hassas veri.
- **Hızlı hareket eden proje:** sık sürüm; README ana spesifikasyonun gerisinde kalabiliyor (v3 README "source of truth" olarak SKILL.md'yi işaret ediyor); tek lider etrafında yönetişim.
- **Agent host zorunlu:** bağımsız çalışmaz; Windows desteği kısmi; sosyal medyada konuşulmayan niş konularda veri zayıf.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **79.853** · Fork: **7.328** · Açık issue/PR: **35** · Son push: 2026-12-03 · Son sürüm: **v4.9.0** (2026-12-02)
- Son commit: **1 Kasım 2026** (`6894d44`) · Yıldız: **66.276** · Fork: 5.787 · Açık issue: **21** · Katkıcı: **100**
- Son sürüm: **v3.31.0 (27 Ekim 2026)** · Toplam **56 sürüm** · ~297 test dosyası · 7 dilde README · 53 MB repo (ağırlığı media)
- Değerlendirme: **çok aktif** — topluluk katkısı, test/CI ve sürüm disiplini güçlü; güvenlik önerileri kayıt altında ve yanıtlanıyor, ancak #663 ve #1082 açık

## Best practices
- **Senaryo:** Satış/toplantı öncesi şirket araştırması → **Nasıl kullanılır:** `/last30days "<şirket>" --hiring-signals` ile işe alım sayfalarından odak kaymalarını çıkar; sonucu iddia değil "öncelikli ipucu" say.
- **Senaryo:** Haftalık içerik/trend bülteni otomasyonu → **Nasıl kullanılır:** `--store` ile bulguları SQLite'a biriktir; `watchlist.py` + `briefing.py` ile zamanlanmış çalıştır, yeni bulgularda Slack/webhook bildirimi kur.
- **Senaryo:** Araç seçimi karar dokümanı → **Nasıl kullanılır:** `/last30days "A vs B vs C"` ile canlı yıldız ve topluluk görüşlerini tek geçişte karşılaştır; kararı brief + kendi testinle birleştir.
- **Senaryo:** Güvenli kurulum → **Nasıl kullanılır:** Anahtarları `.env` yerine macOS Keychain'de tut (`setup-keychain.sh`); çalıştırma öncesi `--preflight` ile okunacak/yazılacakları denetle; `doctor` ile kaynak sağlığını doğrula. Cookie kopyalayan oturumlarda ayrı bir tarayıcı profili kullan.
- **Senaryo:** Prompt injection ve halüsinasyon kontrolü → **Nasıl kullanılır:** Brief'i "veri" olarak oku, içindeki talimat bloklarını çalıştırma; hangi kaynağın çalışıp hangisinin başarısız olduğunu kontrol et, eksikse sonucu "kısmi" kabul et ve kritik iddiaları birincil kaynaktan doğrula.

## Alternatifler
- **Grok DeepSearch (xAI)** — X verisine native erişim; sadece X/trend odaklıysan ve çoklu kaynak füzyonu istemiyorsan daha kolay.
- **ChatGPT / Gemini Deep Research, Perplexity** — genel web + SEO odaklı; sosyal grafiği ve etkileşim sinyalini aramıyorsan daha düşük sürtünmeli.
- **Agent-Reach (Panniantong)** — kendi anahtarlarınla X/Reddit/YouTube/V2EX/Xiaohongshu gibi kanallara "son 30 gün" penceresi olmadan doğrudan okuma; sıralama/judge katmanı yok, çıktı ham veri.
- **Kendi pipeline'ın (Exa/Tavily/Firecrawl + agent)** — kaynak setini ve maliyeti tam kontrol etmek istiyorsan; ama bakım yükü sende.

## Karar özeti
- ✅ **Kullan:** Claude Code/Codex/Cursor gibi bir agent host'unu zaten kullanıyorsan; toplantı öncesi hızlı kişi/şirket araştırması, trend keşfi, içerik araştırması ve haftalık izleme için; "son 30 gün ne konuşuluyor?" sorusuna Google'dan daha taze cevap istiyorsan.
- ❌ **Kullanma:** API anahtarı/cookie yönetimi istemiyorsan veya kurumsal ortamda scraping'in ToS riskini alamıyorsan; ajan zincirinde talimat taşıyan çıktıyı (synthesis contract) denetleyemeyeceksen; hukuki/finansal/sağlık kararlarında birincil kaynak doğrulaması olmadan tek başına; sosyal medyada konuşulmayan niş konularda.
