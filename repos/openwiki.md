# openwiki — Kod tabanınız için ajanların okuyacağı, kaynağa bağlı ve kendini güncelleyen Markdown wiki üreten CLI

**Repo:** https://github.com/langchain-ai/openwiki · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
OpenWiki, bir kod deposunu (ya da kişisel bilgi kaynaklarınızı) kodlama ajanlarının okuyabileceği bağlantılı bir Markdown wiki'ye dönüştürür ve kod değiştikçe güncel tutar. İki kullanım yolu var: (1) mevcut kodlama ajanınıza (Claude Code, Codex, OpenCode, Cursor, Copilot, Kiro, Antigravity, Pi vb.) entegre olup ajanın kendi oturumundaki modeli ve repo araçlarıyla wiki yazdırır; (2) `openwiki --init` / `--update` ile kendi Deep Agents tabanlı belgeleme ajanını çalıştırır. Her sayfadaki iddiaları ("Grounded Claims") kaynak dosya/satır kanıtına bağlar; kanıt değişince `--update` yalnızca etkilenen sayfaları yeniler. Çıktı `openwiki/` altında düz Markdown + `.claims/` yan dosyaları olarak deponuzda kalır, OKF v0.3 formatına uyar, Mermaid diyagramları üretir ve `openwiki visualize` ile gezilebilir bir grafik sunar.

## Kullanım alanları
- Yeni tanıştığınız büyük bir depoyu kodlama ajanına anlatmak: ajan önce `openwiki_search` / `openwiki_read` ile ilgili sayfaları bulur, tüm kaynağı bağlama doldurmaz
- Birden çok depodan oluşan servisleri (`openwiki link` ile workspace) tek arama alanında birleştirmek (kontrol düzlemi + veri düzlemi + altyapı)
- CI'da zamanlanmış işle (`openwiki-update.yml`) kod değiştikçe docs PR'ı açıp wiki'yi bayatlatmamak
- Kişisel bilgi üssü: `openwiki personal --init` ile Notion, Gmail, Slack, X, HN, web araması ve özel MCP kaynaklarını `~/.openwiki/wiki` altında sentezlemek
- Depo dokümantasyonunu Mermaid diyagramları ve gezilebilir grafikle insanlara sunmak (`openwiki visualize`, statik `--export` ile GitHub Pages'e koyulabilir)
- LangSmith izlerini bağlayıp "kod ne yapıyor" değil "çalışırken ne yapıyor" belgelemek

## Avantajlar
- Ajan-entegre kurulum sıfır ek model hesabı: host ajanın oturumunu kullanır; tek `openwiki integrations install <host>` komutu
- Kanıta bağlı bakım: iddialar `repo://src/server.ts#L40-L82` gibi sürümlü kanıtlarla eşlenir, temiz güncellemeler model çağrısı yapmadan atlanır (churn yok)
- Taşınabilir ve sahiplenilebilir çıktı: düz Markdown, git'te sürümlenir, OKF v0.3, `.openwikiignore` ile okuma sınırı, `INSTRUCTIONS.md` ile kapsam brief'i
- Sağlam çalışma yürütme: sayfa başına dayanıklı kuyruk, kesintiden sonra devam (`.run.json`), `OPENWIKI_PAGE_CONCURRENCY` 1–8 paralel sayfa işçisi, hız limitine göre eşzamanlılık düşürme, Mermaid doğrulama/onarım
- 15 model sağlayıcı (OpenAI, Anthropic, Gemini, Bedrock, Copilot, OpenRouter, Ollama/LM Studio OpenAI-uyumlu uçlar vb.)
- LangChain ekibi arkasında, MIT lisans, hızlı sürüm ritmi (2026-12-16 v0.10.0 → 2026-12-20 v0.11.0), 9 hazır bağlayıcı

## Dezavantajlar
- Topluluk eleştirisi: Hacker News'te "prompt'ların etrafına sarılmış ince TypeScript sarmalayıcı" ve "aşırı mühendislik; iyi bir skill/prompt ile benzer sonuç alınır" yorumları var; ajanın kendi yazdığı docs'a karşı ölçülebilir kalite farkı gösteren bağımsız bir benchmark yok (r/LangChain'de de bu soru tartışıldı)
- Kurulum ve işletme yükü: Node.js ≥22.22.0; Windows'ta `bun` ile kurulum `better-sqlite3` derlemesi için Visual Studio Build Tools ister
- İlk `--init` ve büyük `--update` çalıştırmaları ciddi token maliyeti doğurabilir (varsayılan OpenAI `gpt-5.6-terra`); ajan entegrasyonları sayfaları sırayla üretir, yalnızca native CLI paralelleştirir
- Çok hızlı değişim: 4 günde major-minor sıçrama (v0.10.0 → v0.11.0), 264 açık issue/PR; yapılandırma bayrakları ve MCP araç şeması sürümle değişebiliyor (ör. Pi'de `openwiki_begin` zaman aşımı #1031 gibi taze entegrasyon hataları)
- Sınırlar: Grounded Claims yalnızca depo kodu için geçerli; bağlayıcı/LangSmith kaynaklı bilgiler kanıtlanmıyor. `.openwikiignore` "konu hiç anılmasın" garantisi vermiyor. Visualizer CDN'den kütüphane çektiği için çevrimdışı çalışmıyor
- Personal mod yalnızca yerel `~/.openwiki/wiki`'ye yazar; ekip paylaşımı ve ajan entegrasyonları personal brain'i henüz desteklemiyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **18.435** · Fork: **1.358** · Açık issue/PR: **265** · Son commit: **2026-12-20** · Son sürüm: **v0.11.0** (2026-12-20) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-20, aynı gün v0.11.0 sürümü yayınlandı ve son push 2026-12-21; 22 Haziran 2026'da açılan repo 18.435 yıldıza ulaştı ve haftalık sürüm temposu sürüyor.

## Best practices
- **İlk deneme (ajan entegrasyonu):** `npm i -g openwiki` → `openwiki integrations install claude` (veya codex/opencode) → ajanı yeniden başlat → "Initialize this repository's OpenWiki from the current source and tests." Bu yol ek API anahtarı istemez ve repo başına `openwiki/` altında temiz bir wiki üretir. Global kurulum istemiyorsan Pi için `pi install --local npm:openwiki`.
- **Kapsamı daralt:** `openwiki/INSTRUCTIONS.md` dosyasına öncelikli konuları (ör. "servis sınırları, hata yönetimi, yetkilendirme akışı; UI detayı yazma") yaz; sır/üretilen dizinleri `.openwikiignore` ile dışla (`secrets/`, `*.log`). Böylece ilk üretim daha az sayfa ve token harcar.
- **Maliyet kontrollü güncelleme:** Günlük/commit başına `openwiki --update` çalıştırma; CI'da haftalık zamanlanmış iş kur (`examples/openwiki-update.yml`). Temiz çalıştırmalar model çağrısı yapmaz. İlk denemede `OPENWIKI_PAGE_CONCURRENCY=2`, sağlayıcı limiti sorun değilse 4 dene.
- **PR otomasyonu:** Auto-merge örneğini kullanacaksan ayrı `OPENWIKI_PR_TOKEN` (Contents + PR: read/write) oluştur; `GITHUB_TOKEN` ile açılan PR'lar zorunlu kontrolleri tetiklemez. `add-paths` yalnızca `openwiki/` ve `AGENTS.md` olsun; otomatik merge'ü iş akışı dosyalarına asla açma.
- **Çoklu depo ve kişisel kullanım:** `~/dev` gibi ortak üst dizinden `openwiki link` ile workspace kur, ajanla `openwiki_search` üzerinden arat. Kişisel wiki için `openwiki personal --init` sonrası `openwiki auth <kaynak>` + `openwiki ingest all`; durumu `OPENWIKI_CONFIG_DIR` ile yedeklenebilir bir dizine taşı.

## Alternatifler
- **DeepWiki (Cognition)** — sıfır kurulumla web üzerinden repo wiki'si yeterliyse; kendi deponuza yazılı, kanıta bağlı çıktı istemiyorsanız
- **repomix / gitingest** — amaç wiki değil, ajan prompt'una tek seferlik bağlam paketi yığmak/sıkıştırmaksa
- **Düz `AGENTS.md` / `CLAUDE.md` + ajan skill'i** — bağımlılık, token maliyeti ve bakım yükü istemiyorsanız; HN'deki "ince sarmalayıcı" eleştirisinin savunduğu yol
- **Aider repo map / Sourcegraph** — yalnızca sembol/grafik tabanlı kod erişimi veya kurumsal kod arama gerekiyorsa
- **Mintlify / Docusaurus + elle yazılmış docs** — çıktı insan dokümantasyonu olacaksa ve ajanın otomatik güncellemesi istenmiyorsa

## Karar özeti
- ✅ **Kullan:** Kodlama ajanlarınız (Claude Code, Codex, OpenCode vb.) büyük/çok depolu bir kod tabanında bağlamı sık kaybediyorsa; ajanın kendi model oturumunu kullanıp ek maliyet/hesap yönetimi istemiyorsanız; wiki'nin git'te düz Markdown olarak kalmasını, kanıta bağlanmasını ve CI'da güncellenmesini önemsiyorsanız.
- ❌ **Kullanma:** Tek küçük repoda `AGENTS.md` yeterliyse; token maliyeti/Node 22 + native bağımlılık kurulumu istemiyorsanız; sürümler arası API/şema stabilitesi ve düşük issue yükü arıyorsanız; bağımsız kıyaslamayla kanıtlanmış kalite artışı olmadan bu altyapıyı kurmak istemiyorsanız; personal modun ekiple paylaşılması şartsa.
