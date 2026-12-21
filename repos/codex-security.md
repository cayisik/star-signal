# codex-security — OpenAI'nin kod tabanındaki güvenlik açıklarını bulan, doğrulayan ve düzelten açık kaynak CLI + TypeScript SDK'sı

**Repo:** https://github.com/openai/codex-security · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
OpenAI'nin Codex Security komut satırı aracı ve TypeScript SDK'sıdır: kod tabanını tarayıp tehdit modeli çıkarır, şüpheli bulguları doğrular, saldırı zincirlerini (bir açığın diğerini kullanılabilir kılması) ve bağımlılık ulaşılabilirliğini analiz eder, istenirse yama önerir. Terminalden `cs scan .` ile, Codex içindeki eklentiyle, GitHub Action ile CI'da veya kendi aracına SDK/MCP üzerinden bağlanarak çalışır. Yazılım Apache-2.0'dır ve ücretsizdir; ancak taramalar model tokeni harcar, yani asıl maliyet kullanılan ChatGPT planı veya OpenAI/uyumlu API faturasıdır.

## Kullanım alanları
- Terminalden hızlı tarama: `npm i -g @openai/codex-security`, `cs login`, `cs scan .`; `--path src`, `--exclude-path examples/`, `--diff origin/main`, `--mode deep` gibi kapsam ve derinlik seçenekleriyle
- CI / GitHub Actions: haftalık workflow, `CODEX_SECURITY_API_KEY` secret'ı, SARIF/HTML/CSV/JSON export, `--fail-on-severity` ile PR'ı kırmızıya çevirme
- PR öncesi diff taraması (`--diff`, `--working-tree --base`) ve `cs patch` / `--mode multi-pass` ile bulguyu düzeltip doğrulama
- TypeScript SDK (`new CodexSecurity().run(".")`) veya MCP modu ile kendi güvenlik otomasyonuna gömme
- Tehdit modeli ve `SECURITY.md` taslağı üretmek; Semgrep/CodeQL SARIF, Trivy/Grype, ModelScan, HackerOne gibi kaynaklardan gelen bulguları içe alıp doğrulamak

## Avantajlar
- Resmî OpenAI projesi, Apache-2.0 ve çok canlı: 21 Aralık 2026'da v0.15.0 sürümü, günlük commit, 14.829 yıldız / 1.216 fork
- Kural eşleşmesinin ötesinde ajan tabanlı akıl yürütme: tehdit modeli, varsayılan saldırı zinciri analizi, bağımlılık ulaşılabilirliği, multi-pass yama incelemesi
- Geniş giriş yüzeyi: CLI, SDK, GitHub Action, Codex eklentisi, MCP, SARIF/HTML raporu
- Sağlayıcı esnekliği: OpenAI, Amazon Bedrock, OpenRouter, Fireworks AI
- v0.15.0 ile Python bağımlılığı kalktı; artık yalnızca güncel Node.js (22.22.2+ / 24.15+ / 26) yeterli

## Dezavantajlar
- Maliyet öngörülemez: Temmuz 2026'da v0.1.1 üzerinde yapılan bağımsız incelemede 9 satırlık bir repo, beş denemenin beşinde de $1,46–$8,54 arasında bütçe sınırına takıldı ve tek bulgu üretemedi; maliyet satır sayısına değil ajanın döngüsüne bağlı, `--max-cost` bir fren değil eşik (aşım %0,5–46 görüldü). Not: o günden beri 15 sürüm geçti, güncel maliyet yeniden ölçülmeli
- Trusted Access for Cyber engeli: Hacker News'te bir geliştirici 40+ dakika süren taramanın "cybersecurity risk" bayrağına takıldığını ve haftalık kredisinin %25'ini yediğini aktardı; tam repo taramaları ek erişim onayı isteyebilir, ne plan ne de API anahtarı bunu garanti eder
- Yeni ve hızlı kırılan proje: 5 ayda 0.1.0 → 0.15.0; Node sürüm gereksinimi, plugin protokolü, CLI komutları ve auth akışı sürüm arasında değişti — sürüm pinlemesi şart
- Açık issue/PR yükü 191 (çoğu PR); olgunluk sinyali orta, API ve davranış hâlâ değişken
- Yalnızca kaynak kodunu görür: CORS/TLS/deploy yapılandırması, runtime yetkilendirme ve nesne seviyesi erişim hatalarını yakalayamaz; dil kapsaması dengesiz (Python/JS/TS/Go/Java güçlü, Ruby/PHP/Kotlin geride — ikinci el bilgi)
- Raporlar kaynak kodu, kimlik bilgileri ve zafiyet detayı içerebilir; paylaşmadan önce eleme gerekir. Kod dışarıya (model sağlayıcısına) gider
- "Ücretsiz" sadece yazılım için: gerçek taramalar ChatGPT planı veya API kredisi tüketir

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **14.829** · Fork: **1.216** · Açık issue/PR: **191** · Son commit: 2026-12-21 (bugün) · Son sürüm: **v0.15.0** (2026-12-21, `npm-v0.15.0` / `action-v0.15.0`) · Oluşturma: 2026-07-13 · Son push: 2026-12-21 · Arşivli değil
- Değerlendirme: **aktif** — 5 aylık repo; günlük commit, haftalık sürüm, büyük ekip; erken olgunluk aşamasında hızlı hareket ediyor.

## Best practices
- **Pilot: hassas olmayan tek repoda ölçümlü ilk tarama:** `cs scan . --path src --max-cost 3` ile başla; çıkan raporun kalitesini ve gerçek maliyeti ölç. `--mode deep` ve `--include-dependencies` ekstra tur demek, ancak maliyeti gördükten sonra aç.
- **Bütçe koruması:** `--max-cost` sınırını gerçek üst limitin belirgin altına koy (devam eden bir worker turu kadar aşabilir); CI'da kurulu Action sürümünü tam commit SHA'sına pinle ve sürüm yükseltmesinde bir kez test taraması yap.
- **CI kurulumu:** Secret olarak `CODEX_SECURITY_API_KEY` ekle, önce `--fail-on-severity` olmadan rapor modunda çalıştır, `CODEX_SECURITY_STATE_DIR`'i repo dışında bir yola ver; çıktıyı artefakt olarak sakla, raporun gizli bilgi içerebileceğini unutma.
- **Pre-commit hook'unu acele etme:** `cs install-hook` takım geneline yayılmadan önce tek bir diff taramasının süresini ve maliyetini kendi kod tabanında ölç; diff kapsamı per-turn bağlamı küçültmediği için ucuz yol değil.
- **Diğer tarayıcılarla birleştir:** `--leads ../results.sarif` ile Semgrep/CodeQL uyarılarını doğrulatmaya ver; gürültüyü `--exclude-path examples/`, maliyeti `--no-chaining` ile azalt.
- **OpenAI dışı endpoint:** `OPENAI_API_KEY` tek başına yönlendirmez; `--codex 'model_providers.<ad>.base_url=...'` TOML override'ı gerekir ve endpoint Responses API'yi desteklemelidir.
- **Yamayı körüne merge etme:** `cs patch` çıktısını test/lint'ten geçir; `--mode multi-pass` daha çok token yakar, sadece kritik bulgularda kullan.

## Alternatifler
- **Semgrep** — deterministik ve öngörülebilir maliyetli kural tabanlı tarama yeterliyse; 10 katkıcıya kadar ücretsiz katman var
- **Snyk** — bağımlılık, konteyner ve açık kaynak riski öncelikliyse, olgun ticari destek istiyorsan
- **GitHub Code Security / CodeQL** — public repolarda ücretsiz, GitHub PR akışına gömülü klasik SAST yeterliyse
- **Claude Code Security** — Claude ekosisteminde çalışıyorsan benzer ajan tabanlı güvenlik taraması
- **ZeroPath / Strix** — exploit doğrulamalı, farklı fiyat modeli arayan alternatifler
- **Mevcut linter + elle güvenlik kontrolü** — AI tarama maliyetine girmeden temel kontroller yeterliyse

## Karar özeti
- ✅ **Kullan:** Kod tabanına ajan tabanlı bir güvenlik gözü eklemek istiyorsan ve tarama maliyetini ölçüp göze alabiliyorsan; tehdit modeli + doğrulanmış bulgu + yama önerisi akışını CLI/SDK/GitHub Action ile CI'a bağlamak işini kolaylaştırıyorsa; OpenAI/Codex ekosistemindeysen ve Apache-2.0 resmi bir araç arıyorsan.
- ❌ **Kullanma:** Sabit ve öngörülebilir tarama bütçesi şartsa; sadece API anahtarıyla tam repo taramasının engelsiz çalışmasını bekliyorsan (Trusted Access onayı gerekebilir); Ruby/PHP/Kotlin ağırlıklıysa; deploy/runtime yapılandırması ve nesne seviyesi yetkilendirme risklerini kapsaması gerekiyorsa; ekibin Node sürümü 22.22.2 altındaysa; güncel sürümde maliyet/güvenilirlik sorunlarının çözüldüğünü test edecek bütçen yoksa.
