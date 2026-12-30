# experiential — Ajan iş akışları için OpenAI uyumlu açık kaynak LLM gateway'i ve trafikten öğrenen model yönlendiricisi

**Repo:** https://github.com/experientiallabs/experiential · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Experiential, barındırılan (hosted), kendi API anahtarınla (BYOK) ve yerel modelleri tek bir OpenAI/Anthropic uyumlu API üzerinden sunan açık kaynak bir gateway ve router'dır. Kimin hangi modeli hangi iş için ne kadar harcayarak kullanabileceğini sınırlar, üretim trafiğini (OpenTelemetry izleri) toplayıp maliyet/hız/kalite için özel bir router veya kendi modelini ince ayar yapmanı sağlar. `pip install experiential` + `exp` ile localhost'ta ayağa kalkar; hosted sürüm iddiasına göre token başına markup almaz (BYOK geçişi ücretsiz). Yanında Pi tabanlı `exp code` terminal ajanı ve beta masaüstü uygulaması da gelir.

**Kurulum notu.** [pyproject.toml](https://github.com/experientiallabs/experiential/blob/dccd8caa641b2895cf07761c4cba275e799fe8f7/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.12`. Bağımlılık bildiriminde `exp-gateway-native`, `filelock`, `jsonschema`, `ijson` ve `typer` yer alıyor.

## Kullanım alanları
- Claude Code, Cursor, Codex, Aider gibi kodlama ajanlarını tek gateway'e yönlendirip model/kimlik/bütçe kontrolü altına almak
- BYOK ile OpenAI, Anthropic, Gemini, Azure, Bedrock, Fireworks, OpenRouter anahtarlarını tek uç noktadan geçirmek
- Kullanıcı/ajan bazlı harcama limiti ve model erişim politikası uygulamak (`$50` komut bütçesi gibi)
- Mevcut ajan trafiğini OTLP izleri olarak toplayıp simülasyon kurmak ve router'ı `exp build` ile optimize etmek
- Trafiğe göre kendi sahip olduğun açık kaynak modeli Tinker ile ince ayar yapmak (`exp optimize model`)
- `exp code` ile terminalde açık kaynak kodlama ajanı kullanmak veya `exp capture` ile Claude Code/Codex trafiğini yakalamak

## Avantajlar
- Tek uç nokta + OpenAI ve Anthropic Messages uyumluluğu; mevcut SDK ve ajanlar neredeyse değişikliksiz çalışır
- Apache-2.0, self-host edilebilir; hosted platformla aynı API'yi paylaşır, istersen lokal gateway'de kalırsın
- Yalnızca proxy değil: kimlik/bütçe kontrolü, trace tabanlı router eğitimi ve model ince ayar hattı birlikte gelir
- Çok hızlı geliştirme: günlük commit, haftalık sürüm, latency badge'li CI
- `SETUP.md` ile kodlama ajanına devredilebilen kopyala-yapıştır kurulum yönergeleri
- Telemetri anonim ve varsayılan olarak kapatılabilir (`exp config telemetry disable`)

## Dezavantajlar
- Yüksek issue yükü: 239 açık issue/PR; proje Haziran 2026'da açılmış ve 6 ayda 25K yıldıza çıkmış, olgunluk henüz tartışmalı
- Ürün kapsamı çok geniş ve hızlı değişiyor (gateway + CLI + masaüstü + capture + fine-tune); arayüzler kırılabilir, beta parçalar var (masaüstü uygulaması, `exp capture` "experimental")
- `exp capture` macOS + Python 3.13+ ister, sertifika/uzantı onayı gerektirir ve macOS ağ güvenilirliği hâlâ araştırılmakta (README'nin kendi uyarısı)
- Masaüstü uygulaması yalnızca Apple Silicon Mac ve x64 Linux; `exp code` için ayrıca Node.js 22.19+ gerekir
- Ticari şirket (YC destekli Experiential Labs) ürünü: hosted platforma çekme ve "özel model eğit" özelliklerinde sağlayıcı bağımlılığı (Tinker, PostHog) var
- Bağımsız topluluk yorumu/değerlendirmesi seyrek; çoğu kaynak lansman ve pazarlama içeriği, bağımsız benchmark yok

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **25.322** · Fork: **399** · Açık issue/PR: **241** · Son commit: **2026-12-21** · Son sürüm: **exp-code-v0.1.17** (2026-12-16) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-21, son push 2026-12-22, son sürüm exp-code-v0.1.17 2026-12-16'da; günlük commit ve haftalık sürüm temposu sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/experientiallabs/experiential/commits/dccd8caa641b2895cf07761c4cba275e799fe8f7/) 2026-12-15 ile 2026-12-29 arasındaki 9 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Pilot kurulum:** `pip install experiential` → `exp` sihirbazında tek bir sağlayıcı anahtarı ve küçük bir bütçe tanımla → `export EXP_GATEWAY_KEY=...` ile `curl /v1/chat/completions` çağrısını doğrula → sonra bir ajanı bu gateway'e yönlendir. Tüm ajanları birden taşıma.
- **Kodlama ajanını bağlama:** `SETUP.md`'deki prompt'u Claude Code/Cursor/Codex'e ver; ajan hesap/BYOK/kurulum adımlarını kendisi yürütür. Böylece elle yapılandırma hatası azalır.
- **Maliyet kontrolü:** Gateway'de model başına kimlik ve bütçe tanımla (`$50` gibi komut bütçesi); BYOK anahtarlarını gateway üzerinden geçirip hangi modelin ne harcadığını dashboard'dan izle.
- **Router denemesi:** Önce `traces.otel.jsonl` örnek veri setiyle `exp build <proje>` çalıştır; simülasyon sonuçları umut vericiyse kendi trafiğini OTLP olarak toplayıp yeniden inşa et.
- **Gizlilik:** Hassas trafikte `exp config telemetry disable` çalıştır; `exp capture`'ı yalnızca test makinesinde kullan (sertifika/uzantı onayı ister).

**Uygulama örneği.** Aynı soruyu farklı zamanlarda gönderip seçilen modeli ve yanıt süresini kaydedin. Yönlendirme değiştiğinde kalite farkını yalnız gecikmeyle açıklamayın. Beklenen cevabı önceden tanımlayın.

İlgili kaynak — [SETUP.md](https://github.com/experientiallabs/experiential/blob/dccd8caa641b2895cf07761c4cba275e799fe8f7/SETUP.md).

## Alternatifler
- **LiteLLM** — olgun, geniş sağlayıcı desteği ve kurumsal özellikleriyle bilinen Python proxy/route katmanı; öncelik stabilite ve topluluk deneyimiyse
- **OpenRouter** — self-host istemiyorsan, tek API ile çok sağlayıcıya anında erişim yeterliyse
- **Portkey / Helicone** — gateway'den çok gözlemlenebilirlik, loglama ve guardrail odaklıysan
- **Vercel AI Gateway / Cloudflare AI Gateway** — bulut sağlayıcının yönetilen altyapısında hazır gateway arıyorsan
- **Langfuse** — asıl ihtiyaç izleme/telemetri ve prompt yönetimi ise, router eğitimi değilse

## Karar özeti
- ✅ **Kullan:** Birden çok sağlayıcı ve ajanı tek OpenAI uyumlu uç noktada toplamak, kimlik/bütçe kontrolü uygulamak ve kendi trafiğinden maliyet-optimal router çıkarmayı denemek istiyorsan; Apache-2.0 self-host ve hızlı iterasyon senin için sorun değilse.
- ❌ **Kullanma:** Üretim kritik yolda olgun, düşük issue yükü ve stabil API arıyorsan; yalnızca basit bir proxy yeterliyse (LiteLLM daha güvenli seçim); masaüstü uygulaması/capture için Windows veya Intel Mac desteği şartsa; şirket destekli platforma veri akışı istemiyorsan.
