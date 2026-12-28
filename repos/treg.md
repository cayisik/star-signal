# treg — ajanların API anahtarı taşımadan binlerce hazır aracı tek token ve tek adresten çağırmasını sağlayan "araçlar için OpenRouter" proxy'si

**Repo:** https://github.com/superdesigndev/treg · **Dil:** Python · **Lisans:** Apache-2.0 + ek kısıt (SPDX: NOASSERTION)

## Ne işe yarar?
treg, ajanların ihtiyaç duyduğu dış servisleri (SEO/backlink, kişi–şirket zenginleştirme, reklam, sosyal veri, scraping, görsel/video üretimi) tek bir katalogda toplayıp "görevi ara, fiyatı gör, çağır" mantığıyla kullandıran bir araç kayıt defteri (registry) ve çağrı proxy'sidir. Model sağlayıcısı yerine *araç* sağlayıcısı için OpenRouter mantığı: kullanıcı Semrush, Hunter, Crunchbase gibi aboneliklere üye olmak yerine katalogdaki uç noktayı çağrı başına (sentten başlayan fiyatlarla) kiralar. Ayrıca takımın kendi API anahtarlarını, CLI'larını (stripe, gh, vercel…) ve skill'lerini şifreli olarak saklayıp ekip arkadaşlarının ajanlarına anahtarı dışarı vermeden sunar. Hosted sürüm `treg.to`; sunucu ve panel kodun tamamı bu repoda ve kendi kendine barındırılabilir (FastAPI + SQLite/Postgres + Node ile derlenen dashboard).

## Kullanım alanları
- Kodlama ajanlarına (Claude Code, Cursor, MiniMax, DSH vb.) MCP/Claude eklentisi veya `treg` CLI ile katalogdan araç bulma ve çağırma: `treg catalog search "backlinks for a domain"` → `treg call ...`
- Tek seferlik SEO, lead zenginleştirme, reklam/rakip analizi işleri için pahalı aboneliklerin yerine çağrı başına ödeme
- Ekibin ortak API anahtarlarını merkezî kasada tutup (Fernet/KMS şifreli) ajanlara "credential injection" ile açma: `treg upload`, `treg secret add`, `treg run gh -- pr list`
- Takım içi skill, CLI ve tool envanterini paylaşma ve denetim kaydı tutma (`treg calls`, `treg runs`, viewer)
- Kendi şirketin için özel bir iç araç kayıt defteri/ proxy'si self-host etmek (tek komutluk tmux dev ortamı, `scripts/dev-local.sh up`)
- Farklı sağlayıcıları fiyat/kaliteyle yan yana karşılaştırma (Enrich Arena, Web Arena, `/call/<provider>` ile mevcut istemcinin base URL'ini değiştirerek geçiş)

## Avantajlar
- Gerçekten geniş kapsam: README'ye göre binlerce uç nokta, 100+ sağlayıcı; fiyat çağrı öncesi görünür ve sağlayıcı fiyatına yakın, abonelik/seat yok
- Tek token (`X-Treg-Token`) + tek base URL; isteğe bağlı MCP, Claude.ai connector (OAuth) ve Claude Code marketplacesi ile hızlı kurulum
- Anahtarlar sunucuda kalır; kendi anahtarınız treg'in anahtarından önce gelir (kendi anahtarınızla çağrılar "free" sayılır), denetim logları ve şifreleme (Fernet/KMS) var
- Çok aktif geliştirme: 5 ayda 11K+ yıldız, aynı gün birden çok merge; 488 test dosyası, `uv` tabanlı tekrarlanabilir kurulum, self-host dokümantasyonu ve AGENTS/CLAUDE kuralları repoda
- Lisans kullanım ve iç kullanımda ticari self-host'a izin veriyor; SaaS olarak satmadığınız sürece engel yok

## Dezavantajlar
- **Lisans standart açık kaynak değil:** Apache-2.0'a eklenen "Hosted service restriction" maddesi, kodu üçüncü taraflara sunulan hosted/managed/embedded bir hizmette kullanmayı yazılı izin olmadan yasaklıyor; bu yüzden GitHub lisansı NOASSERTION görünüyor. Ürün içine gömüp müşteriye sunacak ekipler için hukuki risk.
- **Çok yüksek issue yükü:** 671 açık issue/PR, repo 5 ayda ~181 MB boyuta ulaşmış; hızlı hareket eden, kırıcı değişim ihtimali yüksek bir proje (README'de `/mcp/v2/` → `/mcp/` gibi taşımalar ve kaldırılan parametreler var)
- **Operasyonel ağırlık:** CLI-only `pip install tools-registry`; sunucu için `[server]` ekstra, Node 22 ile dashboard derlemesi, Postgres, çok sayıda `TREG_*` env değişkeni; prod topolojisi özel `treg-internal` reposunda (public değil)
- **Tedarikçi/hesap bağımlılığı hosted tarafta:** treg.to katalog çağrıları treg'in kendi sağlayıcı hesaplarına dayanır; bakiyeniz biterse 402 döner, fiyat listesi veya sağlayıcı hesabı kapanırsa o uç nokta çalışmaz (kendi anahtarınızı bağlamadan garantör yok)
- **Gizlilik/telemetri:** hosted kullanımda PostHog'a anonim kullanım verisi gider (kapatılabilir); ayrıca proxy tüm istek/yanıt trafiğini gördüğü için hassas veriyi güvenilir barındırma (trust) gerektirir — `treg upload` `.env` taraması yanlışlıkla sır yükleyebilir, önizleme (`treg scan`) şart
- **Bağımsız topluluk kanıtı zayıf:** Proje çok yeni (~5 ay); ilk elden kullanıcı şikâyeti/incelemesi neredeyse yok, mevcut yazılar tanıtım ve tedarikçi blog'ları ağırlıklı

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **11.213** · Fork: **1.325** · Açık issue/PR: **674** · Son commit: **2026-12-22** · Son sürüm: **v1.3.3** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-22 ve son sürüm v1.3.3 (2026-12-21); çok hızlı geliştirme sürüyor, 674 açık issue/PR yükü dikkat çekiyor.

## Best practices
- **Önce hosted pilot, sonra self-host:** `curl -fsSL https://treg.to/install.sh | sh` → `treg login` → `treg catalog search "..."` → `treg call ...` → `treg balance`. Hosted'da maliyet ve kaliteyi bir hafta ölçmeden kendi sunucunuza (Fernet anahtarı, Postgres, backup, dashboard build) geçmeyin.
- **Anahtar hiyerarşisini kullanın:** Zaten ödediğiniz sağlayıcılar için `treg secret add` / `treg upload env --select ...` ile anahtarı takıma kaydedin; bu çağrılar bakiyeden düşmeden kendi kotanızdan çalışır. Yüklemeden önce mutlaka `treg scan` (salt-okunur önizleme) çalıştırın.
- **Maliyet ve yetki kontrolü:** `treg balance` ve `treg calls` ile check edin; organizasyonda `member/viewer` rolleri ve `treg org access <member> --tools ...` ile kişi başına araç erişimini daraltın. Hosted'da `TREG_TELEMETRY=0` / `DO_NOT_TRACK=1` set edin.
- **Kendi sunucunuzda:** `scripts/dev-local.sh up` ile yerelde doğrulayın, sonra `pip install "tools-registry[server]"` + `TREG_SECRET_KEY` (Fernet, `treg keygen` ile üretilip güvenli saklanmalı) + `TREG_DATABASE_URL` Postgres + `TREG_SESSION_SECRET` verin. **Fernet anahtarını ve DB'yi birlikte yedekleyin**; anahtar kaybolursa tüm şifreli sırlar geri getirilemez.
- **Sürüm sabitleyin:** Hızlı değişim nedeniyle üretimde `treg` CLI ve sunucu sürümünü pin'leyin, `CHANGELOG.md`'yi sürüm öncesi okuyun, `/mcp/v2/` → `/mcp/` gibi taşımalara dikkat edin.
- **Lisans sınırını baştan kontrol edin:** Kendi ekibiniz/iç ağ için serbest; üçüncü taraflara satılan bir ürüne/SaaS'a gömecekseniz `dev@treg.to` ile yazılı izin alın.

## Alternatifler
- **Doğrudan sağlayıcı API'leri / resmi SDK'lar** — yalnızca 1-2 servise ihtiyacınız varsa ve anahtar yönetimi zaten sizde çözülmüşse aracısız katman gereksizdir
- **MCP sunucuları ve `npx skills` ekosistemi (Composio, Pipedream MCP, Zapier MCP)** — hazır entegrasyon yönetimi ve OAuth akışları öncelikliyse; treg'in farkı çağrı başına fiyatlı veri sağlayıcı kataloğu
- **Kendi anahtarını yöneten basit bir secret manager / gateway (1Password/Infisical + kendi proxy'niz)** — sadece ekip sırlarını ajanlara açmak istiyorsanız 180 MB'lık bir platform yerine hafif çözüm daha uygun
- **OpenRouter (LLM için)** — ihtiyacınız model yönlendirmesi ise; treg modelleri değil araçları ve veri API'lerini topluyor
- **LiteLLM Proxy / kong benzeri API gateway'ler** — kendi sağlayıcılarınıza kurumsal rate-limit/billing/gözlemlenebilirlik katmanı istiyorsanız
- **DataForSEO, Apify, Hunter doğrudan hesapları** — yüksek hacimli tek sağlayıcı kullanımında aracı komisyonu/bağımlılığı olmadan daha ucuz ve öngörülebilir

## Karar özeti
- ✅ **Kullan:** Ajanların tek seferlik SEO, zenginleştirme, reklam, scraping işlerini abonelik almadan çağrı başına yapmasını istiyorsan; birden çok sağlayıcıyı tek token/proxy arkasında toplamak, ekip anahtarlarını merkezî ve denetlenebilir tutmak istiyorsan; kendi ekibin için iç kullanımda self-host lisansı sana yetiyorsa; hızlı değişen, aktif bir projeyi takip etmeye hazırsan.
- ❌ **Kullanma:** Kodu üçüncü taraflara sunulan bir SaaS/ürün içine gömeceksen (lisans ek kısıtı yüzünden yazılı izin gerekir); olgunluk, düşük issue sayısı ve stabil API arıyorsan; her şeyi kendi altyapında minimal bağımlılıkla yönetmek istiyorsan; sırlarını üçüncü taraf hosted proxy'den geçirmek istemiyorsan; yalnızca tek bir sağlayıcı API'sine ihtiyacın varsa.
