# claude-youtube — Claude Code'u 14 komutluk bir YouTube büyüme danışmanına çeviren skill paketi

**Repo:** https://github.com/AgriciDaniel/claude-youtube · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Claude Code'a kurulan, tek `SKILL.md` orkestratörü 14 alt beceriyi `/youtube audit`, `/youtube seo`, `/youtube script` gibi komutlara yönlendiren bir YouTube içerik paketi. Önce kanal nişini, boyutunu ve hedefini sorar, 9 kanal şablonundan (eğitim, tutorial, vlog, inceleme, Shorts-öncelikli vb.) uygun olanı ve 9 referans rehberden gereken benchmark'ları yükler; kanal denetimi ve rakip analizinde işi 4'er paralel ajana böler, kalite kapılarıyla çıktıyı denetler. API anahtarıyla YouTube Data API v3 (kamu verisi) ve OAuth (kendi kanalının özel analitiği) betikleriyle canlı veri çekebilir, isteğe bağlı DataForSEO MCP ile anahtar kelime/SERP verisi kullanabilir; hiçbiri yoksa elle verilen veriyle de çalışır. Video çekmez, kurgulamaz ve yayınlamaz — senaryo, başlık, kapak brifi, takvim ve yükleme paketi üretir.

## Kullanım alanları
- Kanal denetimi: `/youtube audit` SEO, performans, içerik, para kazanma boyutlarında puanlı sağlık raporu; `/youtube analyze` izlenme düşüşü ve retention grafiğini yorumlar
- Video hazırlığı: `/youtube ideate` (10 sıralı fikir) → `/youtube hook` (5 açılış varyantı) → `/youtube script` (60-90 saniyede bir pattern interrupt'lı senaryo) → `/youtube metadata` (kopyala-yapıştır yükleme paketi)
- Paketleme: `/youtube seo` 3 başlık varyantı + açıklama + etiket + bölüm + VideoObject şeması; `/youtube thumbnail` 3 A/B kapak varyantı için brif (renk hex, kompozisyon, başlık-kapak uyumu)
- Büyüme planı: `/youtube strategy` konumlandırma ve Hub/Hero/Help sütunları, `/youtube calendar` aylık takvim, `/youtube shorts` Shorts üretim paketi
- Para kazanma ve çoğaltma: `/youtube monetize` 7 gelir akışı ve marka teklifi kartı, `/youtube repurpose` videoyu Shorts/blog/LinkedIn/X/e-posta paketine çevirir
- Rakip araştırması: `/youtube competitor` 4 paralel ajanla en iyi videolar, anahtar kelime boşlukları, format ve izleyici boşluklarını çıkarır

## Avantajlar
- Kapsam tek pakette: fikirden yükleme paketine, denetimden para kazanmaya 14 komut; komutlar birbirinin çıktısını girdi alarak zincirleniyor
- Generic tavsiye yerine bağlam: niş + boyut + hedef + kanal tipi şablonu sorulmadan alt beceri çalışmıyor; kalite kapıları "tutarlı paylaş" gibi boş öneriyi reddediyor
- Verisiz de çalışır: YouTube API anahtarı/OAuth/DataForSEO tamamen isteğe bağlı; canlı veri yoksa manuel sayı ya da WebSearch yedeği var
- Canlı veri betikleri hazır: 6 Python betiği (kanal verisi ~16 kota birimi, rakip araması 100 birim, transkript için yt-dlp yedeği) ve 10.000 birim/gün kota takipçisi içeriyor
- Kurulum basit, lisans serbest: `~/.claude/skills/` altına kopyalama ya da symlink; MIT lisanslı, 39 dosya/5.300+ satır markdown

## Dezavantajlar
- Beta ve sürümsüz: README "v1.0 öncesi breaking change olabilir" diyor, plugin sürümü 0.1.0, hiç release/tag yok; ana dalda test ve CI bulunmuyor
- Rakamlara temkinli yaklaş: 23 Aralık 2026'da açılan büyük 1.0.0 PR'ı (#9), ana daldaki rehberlerde kaynaksız CPM/RPM tabloları, marka anlaşması ücretleri ve gelir iddiaları olduğunu kabul edip bunları kaldırıyor — PR birleşmeden ana daldaki para rakamlarına körü körüne güvenme
- Biriken açık iş: 266 dosyaya dokunan 1.0.0 PR'ı (#9) ve üstüne binen denetim düzeltmeleri (#10) birleşmeyi bekliyor; transkript betiğindeki 3 hata için Kasım'da açılan PR (#6: elle yüklenen altyazının kaçması, kısa VTT zaman damgası, UTF-8 bozulması) hâlâ açık
- Tek geliştirici, seyrek ana dal: 15 commit'in tamamı tek yazarlı; Mart-Nisan 2026 yoğunluğundan sonra ana dal Aralık'a kadar sessiz (son commit 14 Aralık 2026)
- Kimlik bilgileri dikkati: betikler `YOUTUBE_API_KEY` ya da düz metin `~/.claude/youtube-credentials.json` okuyor, OAuth token'ını `~/.claude/.tmp` altına yazıyor; `SKILL.md` Bash yetkisi istiyor, kaldırma önerisi `curl | bash` — kurulum/kaldırma betiklerini okumadan çalıştırma
- Platform verisi hızlı eskir + ücretli katmanlar: benchmark'lar 2024-2025 kaynaklarına dayanıyor; canlı anahtar kelime verisi için DataForSEO (komut başına ~0,002-0,04 $ iddiası), gerçek kapak görseli için Gemini anahtarlı NanoBanana MCP gerekiyor

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **1.198** · Fork: **225** · Açık issue/PR: **5** · Son commit: [2026-12-14](https://github.com/AgriciDaniel/claude-youtube/commit/6b4b9d94c3b2c0f07058610a7d241fb2cea53c1e) · Son sürüm: yok · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/AgriciDaniel/claude-youtube)
- İlk incelemedeki değerlendirme: bakımda — tek geliştiricili beta; ana dal Aralık'ta 14 Aralık commit'iyle kıpırdadı ve 23 Aralık'ta büyük 1.0.0 PR yığını açıldı, ama hiçbiri ana dala birleşmedi, sürüm ve test yok.

## Best practices
- **İlk deneme (API'siz):** Skill'i `~/.claude/skills/claude-youtube` altına kopyala, niş/boyut/hedefini ver ve `/youtube audit` + `/youtube ideate` ile başla → canlı veri kurmadan çıktı kalitesini ve şablon uyumunu gör
- **Senaryo: yeni video planı** → **Nasıl kullanılır:** `ideate` → `script` → `metadata` zincirini tek istekte çalıştır ("başlangıç seviyesi meal prep videosunu planla ve yaz"); her adımın çıktısını yayınlamadan önce gözden geçir
- **Senaryo: para kazanma hesabı** → **Nasıl kullanılır:** RPM/CPM ve marka ücreti rakamlarını ana dal rehberinden alıp YouTube'un resmi Partner Program sayfalarıyla çapraz doğrula; kaynak etiketi olmayan sayıyı teklifine yazma — 1.0.0 PR'ı (#9) birleşince paketi güncelle
- **Senaryo: canlı kanal verisi** → **Nasıl kullanılır:** Anahtarı düz JSON dosyası yerine ortam değişkeni `YOUTUBE_API_KEY` olarak ver, OAuth'u yalnızca kendi kanalın için kur; rakip araması komut başına 100 kota birimi yaktığından aynı sorguyu tekrarlama
- **Güvenlik:** `install.sh`/`uninstall.sh`'i çalıştırmadan önce oku (kurulum betiği `~/.claude/skills/youtube` altına kopyalıyor — README'deki yoldan farklı); transkript için yt-dlp gerekir ve PR #6 düzeltilmeden elle altyazı kaçabilir

## Alternatifler
- **Jakeschincariol/youtube-agent-skill** — API anahtarsız, bağımlılıksız Python araçlarıyla hook puanlama ve retention CSV analizi istiyorsan; bu paket canlı API ve niş benchmark'larında daha geniş, o paket daha hafif (bakımı durgun, bkz. kendi analizi)
- **vidIQ / TubeBuddy** — Claude Code yerine YouTube içinde canlı SEO puanı, rakip ve anahtar kelime verisi istiyorsan; ücretli SaaS, prompt paketi değil
- **YouTube Studio analitiği + kendi Claude prompt'ların** — sıfır kurulumla yetinirsen; denetim/senaryo şablonlarını kendin taşırsın
- **n8n / Make + YouTube Data API** — bu skill bilinçli olarak yayınlamaz; otomatik yükleme/zamanlama gerçekten gerekiyorsa

## Karar özeti
- ✅ **Kullan:** Claude Code kullanan bir içerik üreticisiysen ve tek pakette denetim, fikir, senaryo, SEO/meta paketi ve Shorts planı istiyorsan; önce API'siz denemeye, para rakamlarını doğrulamaya ve 1.0.0 PR'larıyla güncellemeye razıysan.
- ❌ **Kullanma:** Kararlı v1 sürümü, test güvencesi ve çok geliştiricili bakım bekliyorsan; kaynaksız CPM/RPM ve marka ücreti rakamlarıyla doğrudan teklif hazırlayacaksan; video çekim/kurgu/render ya da otomatik yayınlama arıyorsan.
