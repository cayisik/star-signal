# last30days-skill — Sosyal medya sinyalleriyle "son 30 gün" araştırması yapan AI agent skill'i

**Repo:** https://github.com/mvanhorn/last30days-skill · **Dil:** Python (+ Node.js) · **Lisans:** MIT

## Ne işe yarar?
Bir AI agent'a (Claude Code, Codex, Cursor, Gemini CLI, OpenClaw gibi 50+ ortam) kurulan bir skill. Verdiğin konuyu Reddit, X, YouTube, TikTok, HN, Polymarket, GitHub, LinkedIn, arXiv gibi kaynaklarda son 30 günle sınırlı olarak paralel tarar; upvote/like/izlenme/prediction market parası gibi gerçek etkileşim sinyalleriyle puanlar ve tek bir özet brief'e dönüştürür. İddiası: "editörlerin değil, insanların oyladığı arama motoru".

## Kullanım alanları
- Toplantı/satış öncesi kişi veya şirket araştırması (son 30 günde gerçekte ne yaptılar?)
- Araç/teknoloji karşılaştırması ("X vs Y" — canlı GitHub yıldızları ve topluluk görüşleriyle)
- Trend keşfi: henüz patlamadan yükselen konuları bulma (discovery modu)
- İçerik üretimi: kitle ağrıları, içerik açıları, alıntılar; haftalık otomatik bülten
- Pazar/yatırım araştırması: Polymarket oranları gibi "parayla oylanmış" sinyaller
- Trend izleme: watchlist + briefing ile düzenli raporlar (Slack/webhook bildirimli)

## Avantajlar
- Çoklu kaynak füzyonu: hiçbir tek AI'nın (ChatGPT/Gemini/Claude) erişemediği duvarlı bahçeleri tek geçişte tarar
- Etkileşim odaklı sıralama: SEO değil; gerçek upvote/like/izlenme/para sinyali
- Sıfır kurulumla ücretsiz başlangıç: Reddit, HN, Polymarket, GitHub anahtarsız çalışır
- Agent-bağımsız: Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenClaw, Grok dahil 50+ ortam
- Yerel çalışır: araştırma makinede kalır, MIT lisans, izleme/analitik yok; 2.700+ test, %84 kapsam
- Aktif geliştirme + zengin özellikler: JSON/HTML çıktı, kütüphane arama, doctor teşhis, ELI5 modu

## Dezavantajlar
- Tam güç için anahtar/cookie yönetimi: X, TikTok, Instagram, Perplexity, Brave ayrı ayrı kurulum ister; kutudan çıkan ~5 kaynak
- Maliyet: her çalıştırma 10+ API çağrısı açabilir; ScrapeCreators/Perplexity/Brave ücretli (ücretsiz kotalar var)
- Scraping kırılganlığı + ToS riski: platform değişiklikleri kaynağı bozar; X/Reddit/LinkedIn ToS'ları scraping'i yasaklıyor (hukuki gri alan); tarayıcı cookie'leri hassas veri
- "Judge" bir LLM: sentez halüsinasyon riski taşır; cilalı çıktı başarısız bir çalıştırmayı gizleyebilir (kaynak durumu raporlanmazsa)
- Hızlı hareket eden proje: sık sürüm; README versiyonun gerisinde kalabiliyor; tek lider etrafında yönetişim
- Agent host zorunlu: bağımsız çalışmaz; Python 3.12+ gerekir (Windows desteği kısmi); sosyal medyada konuşulmayan niş konularda veri de zayıf

## Repo sağlığı
- Son commit: 13 Eki 2026 (2 gün önce) · Yıldız: ~64,3k · Fork: ~5,6k · Açık issue: 11 · Açık PR: 20
- Son sürüm: v3.28.0 (11 Eki 2026) · 1.364 commit · 52 topluluk katkıcısı
- Değerlendirme: **çok aktif** (topluluk katkısı ve test/CI altyapısı güçlü; hızlı sürüm temposu ve README gecikmesi dikkat notu)

## Best practices
- **Senaryo:** Satış/toplantı öncesi şirket araştırması → **Nasıl kullanılır:** `/last30days "<şirket>" --hiring-signals` ile işe alım sayfalarından odak kaymalarını çıkar; sonucu iddia değil "öncelikli ipucu" say
- **Senaryo:** Haftalık içerik/trend bülteni otomasyonu → **Nasıl kullanılır:** `--store` ile bulguları SQLite'a biriktir; `watchlist.py` + `briefing.py` ile zamanlanmış çalıştır, yeni bulgularda Slack/webhook bildirimi kur
- **Senaryo:** Araç seçimi karar dokümanı → **Nasıl kullanılır:** `/last30days "A vs B vs C"` ile canlı yıldız sayıları ve topluluk görüşlerini tek geçişte karşılaştır; kararı brief + kendi testinle birleştir
- **Senaryo:** Güvenli kurulum → **Nasıl kullanılır:** Anahtarları `.env` yerine macOS Keychain'de tut (`setup-keychain.sh`); çalıştırma öncesi `--preflight` ile okunacak/yazılacakları denetle; `doctor` ile kaynak sağlığını doğrula
- **Senaryo:** Güvenilirlik kontrolü → **Nasıl kullanılır:** Brief'te hangi kaynağın çalışıp hangisinin başarısız olduğunu kontrol et; eksikse sonucu "kısmi" kabul et; kritik iddiaları birincil kaynaktan doğrula

## Alternatifler
- **Grok DeepSearch (xAI)** — X verisine native erişim; sadece X/trend odaklıysan ve çoklu kaynak füzyonu istemiyorsan daha kolay
- **ChatGPT / Gemini Deep Research, Perplexity** — genel web + SEO odaklı; sosyal grafiği ve etkileşim sinyalini aramıyorsan daha düşük sürtünmeli
- **Kendi pipeline'ın (Exa/Tavily/Firecrawl + agent)** — kaynak setini ve maliyeti tam kontrol etmek istiyorsan; ama bakım yükü sende

## Karar özeti
- ✅ **Kullan:** Claude Code/Codex/Cursor gibi bir agent host'unu zaten kullanıyorsan; toplantı öncesi hızlı kişi/şirket araştırması, trend keşfi, içerik araştırması ve haftalık izleme için; "son 30 gün ne konuşuluyor?" sorusuna Google'dan daha taze cevap istiyorsan
- ❌ **Kullanma:** API anahtarı/cookie yönetimi istemiyorsan veya kurumsal ortamda scraping'in ToS riskini alamıyorsan; hukuki/finansal/sağlık kararlarında birincil kaynak doğrulaması olmadan tek başına; sosyal medyada konuşulmayan niş konularda
