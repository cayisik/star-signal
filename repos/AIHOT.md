# AIHOT — kendi kaynaklarınla LLM destekli günlük sektör bülteni üreten, kendine barındırılan haber sitesi çatısı

**Repo:** https://github.com/KKKKhazix/AIHOT · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
AIHOT, Çinli içerik üreticisi "数字生命卡兹克"ın işlettiği aihot.news AI haber sitesinin motoru. Altı tür kaynaktan (RSS, web listesi, JSON API, X hesabı, WeChat hesapları, betikle itilen içerik) haber toplar; her haberi önce ön elemeden geçirir, sonra aynı puanlama ölçütüyle bağımsız iki kez LLM'e puanlatır, eşiği geçeni seçip Çince başlık/özet yazdırır. Aynı olayı anlatan farklı kaynakları tek "olay"da birleştirir, sıcaklığı bağımsız kaynak sayısına göre hesaplar ve her sabah 08:00'de günlük bülten (ayrıca haftalık/aylık) yayımlar. `industry/` klasöründeki kaynak listesi, taksonomi, tüm istemler ve seçim eşikleri değiştirilerek başka bir sektöre uyarlanır; kod tarafına dokunmak gerekmez. Yığın: Node.js 24, Fastify, React Router SSR, PostgreSQL 17, pg-boss, Docker Compose.

## Kullanım alanları
- Hukuk, İK, finans, madencilik gibi bir alanda kendi günlük "sektör nabzı" bülten sitesini kurmak
- Bir takımın sabah toplantısı öncesi otomatik hazırlanan günlük özet sayfası (web + RSS + e-posta/Feishu/DingTalk/GitHub tarzı push kancaları)
- Ajana beslenecek temiz, kaynağı izlenebilir sektör haberi akışı: MCP sunucusu, `/api/v1`, RSS, `llms.txt` ve Agent Markdown çıktıları
- Rakip/ürün takibi: seçili şirket sayfaları ve konu sayfalarıyla (şirket, yön, içerik türü) odaklı izleme
- Editöryal filtreyi sayısallaştırmak: kendi etiketlediğin 100–200 örnekle SelectBench/`eval-selection.ts` üzerinden puanlama standardını kalibre etmek
- Mevcut bir RSS okuyucudan fazlasını isteyen, "ne önemli" sorusunu LLM'e sordurtmak isteyen içerik ekipleri

## Avantajlar
- Editöryal karar şeffaf ve değiştirilebilir: tüm puanlama istemleri (`industry/prompts/`), eşikler (`industry/selection.ts`), kaynak listesi ve taksonomi tek klasörde; istem değiştirmek için kod yazmak gerekmiyor
- Ciddi mühendislik disiplini: iki bağımsız puanlama, kaynak seviyesine göre eşik (T1 60 / T1.5 65 / T2 76), 48 saatlik pencerede bağımsız kaynak başına tek sayım ve 24 saatte yarılanma ile olay bazlı sıcaklık, görsel/insan düzeltmesinin üzerine yazılmayan olay ataması
- Maliyet frenleri hazır: her ücretli istek (model, X, WeChat, Jina) için önce "makbuz" yazıp çökmede tekrar para harcamayan idempotent akış + dakika/saat/gün bazlı bütçe sigortası
- Ajana hazır API yüzeyi: MCP, OpenAPI (`/openapi-v1.json`), RSS, `llms.txt`, Agent Markdown; okuma katmanı tek yerden geliyor
- Çok hızlı topluluk ilgisi: 3 ayda 12.3K yıldız, 2.8K fork; 557 PR açılmış (açık PR 0), 9 issue açılmış ve kapatılmış
- Türkçe/İngilizce dışına da uyarlanabilir: README.en.md ve README.ja.md var; arayüz dilini değiştirme adımı dokümante (kod ve arayüz varsayılan Çince)

## Dezavantajlar
- Yazar açıkça "profesyonel geliştirici değilim, kodu AI ile yeniden yazdım" diyor; repo canlı siteden alınan bir **anlık görüntü**, cilalanmış genel çatı değil. Üst sürümlerle senkron garanti edilmiyor
- Sürüm disiplini yok: hiç tag/release yok, sürüm notu yerine repodaki `changelog.json` ve commit'ler var; güncellemeyi merge etmek sende
- Dil engeli: README (İngilizce/Japonca özetleri olsa da) dokümantasyon, arayüz, istemler ve üretilen içerik varsayılan olarak Çince
- Token maliyeti kullanıcıya bağlı: yazarın 152 haberlik demo koşusu ~930 model çağrısı. Geniş kaynak havuzuyla çalışan bir uluslararası haber sitesi sahibi günlük ~90 USD maliyetten söz etmiş (Panda AI derlemesi); düşük verimli kaynakları budamazsan fatura büyür
- Sektör değiştirmek "site adını değiştir" değil: 5 eksen × 7 içerik türü ağırlık tablosu ve gürültü eşikleri AI haberlerine göre yazılmış; yeni sektörde sıfırdan kaynak bulma + 100–200 örnekle kalibrasyon gerçek emek istiyor
- Marka lisansı: kod MIT ama AIHOT adı ve logosu lisans dışı; fork yayına alınacaksa isim, logo, `mcpPrefix`, paylaşım görselleri dahil her yerde değiştirilmeli
- Ücretli üçüncü servislere bağımlılık: X (SocialData), WeChat (ücretli arama servisi), Jina Reader — kaynakların yarısı dış servislerin kotasına/koşullarına bağlı
- Kendi kendine barındırma gerçek: 2 çekirdek/4 GB başlangıç, PostgreSQL yedeği, Docker/Compose, tek yönetici hesabı, çok kiracılı değil; sıfır bakım isteyen okuyucu uygulaması değil

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **12.394** · Fork: **2.830** · Açık issue: **0** · Açık PR: **0** (toplam 557 PR açılmış) · Son commit: **2026-12-21** · Son sürüm: **yok (tag/release yok)** · Son push: 2026-12-21 · Oluşturulma: 2026-09-28 · Ana sayfa: aihot.news
- Değerlendirme: **aktif** — 12 Aralık–21 Aralık arasında 100'den fazla commit (gün içi sık push); 9 issue'nun tamamı kapatılmış; ancak sürüm etiketi yayımlanmıyor ve üst sürüm senkronu garanti edilmiyor.

## Best practices
- **Sıfır maliyetli deneme:** `git clone … && node scripts/init-env.ts --llm-key <anahtar> && docker compose up -d --build` → `localhost:3000`. İlk 1-2 dakikada içerik gelir, ilk 100+ haber ~30 dakikada işlenir. Model olarak DeepSeek/Qwen/Zhipu (OpenAI uyumlu) seç; akıl yürütme modunu kapat veya `LLM_REASONING_TOKENS` ayır.
- **Dar başla:** 18 demo AI kaynağıyla çalıştır, sonra kendi sektöründen yalnızca 15–20 yüksek kaliteli kaynakla değiştir. Kaynak ekledikçe maliyet doğrusal artar; "her şeyi toplayan" siteleri kaynak yapma.
- **Kalibrasyon döngüsü:** 100–200 haberi "seçilmeli / seçilmemeli / kararsız" diye etiketle → `node scripts/eval-selection.ts --gold …` ile eşik 40–90 arası hassasiyet/geri çağırma eğrisine bak → hataları istemdeki standart/gürültü kurallarına yaz → sonra eşiğe dokun. "Önce standart, sonra eşik."
- **Maliyet gözlemi:** Admin → "Model ve değerlendirme" sayfasından adım başına çağrı/token sayımına bak; `PREFILTER_MODEL`, `SCORE_MODEL` gibi değişkenlerle pahalı adımı ucuza al. "Ayarlar → Ücretli istek limitleri"nde X/WeChat/Jina için 0 yazarak kapat veya günlük tavan koy.
- **Marka temizliği:** Yayına almadan önce `site/site.ts` (ad, sektör sözcükleri, yayın saatleri), `site/brand/`, `site/pages/`, `mcpPrefix` ve paylaşım görsellerini kendi markanla değiştir; aksi halde MIT marka istisnasını ihlal edersin.
- **Ajana devretme:** Claude Code/Codex'e "AGENTS.md ve docs/customize.md'yi oku, siteyi X sektörüne çevir, sonra `npm run typecheck`, `npm test`, `node scripts/smoke.ts` çalıştır" komutunu ver; `industry/prompts/selection-score.md` en çok zaman ayıracağın dosya.

## Alternatifler
- **Feedly / Inoreader / Google News** — sadece takip ve okuma istiyorsan; LLM maliyeti ve seçim kalibrasyonu derdi yok
- **NewsNow** — sırf kişisel "her şeyden biraz" güncel akış istiyorsan; AIHOT'un hedef kitlesi değil
- **GPT Researcher** — tek seferlik derin araştırma raporu yeterliyse; sürekli yayın yapan site çatısına ihtiyaç yoksa
- **n8n / Dify + RSS + LLM** — düşük kodlu, küçük bir günlük özet akışı yeterliyse; tam site/SSR/Admin yükünü almak istemiyorsan
- **Kendi Node/Python betiğin + statik site** — 3-5 kaynak, tek biçimli özet, düşük bakım istiyorsan; AIHOT'un 4 konteynerine ve kalibrasyon döngüsüne ihtiyacın yoksa

## Karar özeti
- ✅ **Kullan:** Bir sektörde düzenli yayın yapan içerik/intel ekibiysen; kaynak listesi ve "neyin önemli olduğu" bilgisi sende varsa; LLM API maliyetini karşılayabiliyor, Docker/PostgreSQL işletebiliyor ve puan kalibrasyonuna emek verebiliyorsan; ajanların da okuyacağı tek kaynaklı bir yayın katmanı istiyorsan.
- ❌ **Kullanma:** Sıfır bakımlı bir haber okuyucu uygulaması arıyorsan; LLM maliyeti/anahtar bağımlılığı istemiyorsan; Çince arayüz/dokümantasyonla uğraşmak istemiyorsan; üst sürüm güncellemelerinin düzenli yayımlandığı, sürümlü ve garantili bir kütüphane bekliyorsan; yalnızca 3-5 RSS'i statik olarak özetlemek yeterliyse.
