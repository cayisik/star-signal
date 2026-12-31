# jcode — Rust ile yazılmış, kaynak verimliliğine odaklı terminal AI coding agent harness'ı

**Repo:** https://github.com/1jehuang/jcode · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Terminalde çalışan bir AI kodlama agent'ı (harness): TUI arayüzü, oturum yönetimi, araçlar, hafıza ve çoklu-agent koordinasyonunu sağlar; modeli sen getirirsin (Claude, GPT, Gemini, Ollama vb. 30+ sağlayıcı). Farkı hız ve bellek verimliliği: oturum başına ~10MB ek RAM ve 14ms açılış — böylece aynı makinede çok sayıda agent'ı (swarm) paralel çalıştırmak pratik hale gelir. YC S26 destekli, tek geliştiricinin (Jeremy Huang) projesi.

**Kurulum notu.** [Cargo.toml](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `jcode-env`, `jcode-sys`, `tikv-jemallocator`, `tokio` ve `futures` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/1jehuang/jcode/tree/029c31f849dd07aad9d371d80acfcb09d1ba1b7d) GitHub tarafından listelenen 4384 dosyanın 20 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `crates/` (2995), `scripts/` (319) ve `changelog/` (225). `crates/` altında en sık görülen uzantıların dağılımı 2864 `.rs`, 97 `.toml` ve 11 `.md`. Test adlandırmasına uyan 1303 kaynak dosyası arasında [scripts/test_e2e.sh](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/scripts/test_e2e.sh) ve [scripts/test_fast.sh](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/scripts/test_fast.sh) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 26 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/.github/workflows/ci.yml) ve [.github/workflows/preview.yml](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/.github/workflows/preview.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Paralel/multi-agent geliştirme: aynı repoda birden çok agent, dosya çakışma bildirimleriyle
- Kaynak kısıtlı ortamlar: düşük RAM'li makine, CI, sunucu, Termux'ta agent çalıştırma
- Çoklu sağlayıcı yönetimi: Claude/ChatGPT/Gemini/Copilot aboneliklerini ve yerel modelleri (Ollama, LM Studio) tek arayüzde kullanma
- Uzun oturumlar ve hafıza: semantik vektör hafızasıyla bağlam hatırlama; oturumları başka harness'lardan (Claude Code, Codex, OpenCode, pi) devam ettirme
- Harness araştırması/özelleştirme: kendi kaynak kodunu değiştirebilen self-dev modu; kendi benchmark'ı (jcode bench)
- Terminal-first geliştiriciler için günlük kodlama ajanı

## Avantajlar
- Kaynak verimliliği ölçülmüş: oturum başına ~10MB ek RAM (Claude Code ~213MB), 10 oturumda 117–261MB (Claude Code ~2,3GB); 14ms ilk kare
- Yerleşik swarm koordinasyonu: dosya çakışma tespiti, DM/broadcast mesajlaşma, agent'ın kendi worker ekibini kurması
- 30+ sağlayıcı + OAuth girişleri (Claude, ChatGPT, Gemini, Copilot); yerel modeller dahil; çoklu hesap geçişi
- Zengin özellik seti: semantik hafıza, embedding'le otomatik skill enjeksiyonu, browser automation, agent-grep, KV-cache farkındalığı
- Bağımsız testte gerçek kazanç: 4 agent + 18 görevde sıralı 6s12dk → 1s38dk (3,8x duvar saati); oturum devamlılığıyla geçiş kolay
- MIT lisans, tamamen açık kaynak; YC S26 destekli

## Dezavantajlar
- Benchmark'lar self-published: tüm sayılar yazarın makinesinde ölçülmüş; bağımsız doğrulama ve topluluk tartışması ince (HN thread'leri 3–5 puan, yorum yok)
- Çok genç ve v0.x: 6 ayda 10.000+ commit, sık kırıcı değişim riski; UI ham; ekosistem (plugin/IDE entegrasyonu) Claude Code/OpenCode'un gerisinde; MCP yalnız stdio
- Swarm her işte kâr değil: token maliyeti ~%14 artıyor; çakışma tespiti dosya düzeyinde (semantik değil); tek dosya refactor'ını >2 agent'a paralelleştirmek zararlı
- Self-dev modu güvenlik riski: agent kendi binary'sini (kimlik bilgilerini tutan harness'ı) değiştirebilir — supply-chain kararı
- Claude OAuth ile kullanım Anthropic ToS ihlali tartışması ve hesap ban riski uyarıları var
- Tek kişilik proje (bus factor 1) + isteğe bağlı ücretli planlar ($10–1000/ay); performans avantajı 1–3 oturumda hissedilmez, LLM yanıt süresi baskın kalır

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **23.521** · Fork: **2.764** · Açık issue/PR: **1.233** · Son commit: **2026-12-22** · Son sürüm: **v1.11.7** (2026-12-19) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-22, son sürüm v1.11.7 2026-12-19 çıkmış; günlük commit ve sık sürüm temposu sürüyor, açık issue/PR 1.233 ile yüksek.

## Best practices
- **Senaryo:** Çok oturumlu/paralel geliştirme → **Nasıl kullanılır:** Aynı repoda swarm başlat ama düşük eşzamanlılıkla başla (2-3 agent), görevleri dosya sahipliğine göre ayır; tek dosyalık refactor'ları tek agent'a bırak
- **Senaryo:** Mevcut harness'tan geçiş denemesi → **Nasıl kullanılır:** Önce mevcut oturumlarını jcode'da `/resume` ile aç (Claude Code/Codex/OpenCode destekleniyor), aynı görevlerde iki harness'ı karşılaştır; eski aracı fallback olarak tut
- **Senaryo:** Kurumsal/güvenli pilot → **Nasıl kullanılır:** Sürümü pinle, self-dev modunu başlangıçta kapalı tut, TELEMETRY.md'yi incele, release checksum'larını doğrula; ayrı branch'te test et, binary'yi insan onayıyla yükselt
- **Senaryo:** Kaynak kısıtlı ortam (CI/düşük RAM/sunucu) → **Nasıl kullanılır:** Embedding'leri kapat (Cargo feature) → 27,8MB'a iner; headless `jcode run` ile 20+ eşzamanlı oturumu ~90MB'da çalıştır
- **Senaryo:** Hesap güvenliği → **Nasıl kullanılır:** Claude OAuth yerine API key/OpenRouter gibi desteklenen yolları tercih et (resmi olmayan OAuth kullanımı ToS/ban riski taşıyor); telemetri ve izinleri gözden geçir

**Uygulama örneği.** Sabit bir küçük proje üzerinde boşta bellek, ilk yanıt ve uzun oturum sonundaki kullanım değerlerini ayrı ölçün. Farklı model sürelerini terminal istemcisinin kaynak tüketimiyle karıştırmamak için aynı sağlayıcıyı ve görev tanımını koruyun.

İlgili kaynak — [TELEMETRY.md](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/TELEMETRY.md).

## Alternatifler

- **[deepseek-harness](https://star-signal.winternai.workers.dev/repos/deepseek-harness/)** — Model, araçlar, oturum kaydı ve hatta ajan döngüsünün bile eklenti (plugin) olduğu, tamamen bileştirilebilir açık kaynaklı bir ajan çalışma zamanı.
- **[SakanaCode](https://star-signal.winternai.workers.dev/repos/SakanaCode/)** — Terminalde çalışan ve Rust uygulamalarına gömülebilen kodlama ajanı.
- **[fcode](https://star-signal.winternai.workers.dev/repos/fcode/)** — Terminal ve masaüstünde aynı kodlama oturumunu sürdüren Rust aracı.
- **[lumo-code](https://star-signal.winternai.workers.dev/repos/lumo-code/)** — Terminalde veri maskeleme ve değişiklik inceleme sunan kod ajanı.
- **[grok-build](https://star-signal.winternai.workers.dev/repos/grok-build/)** — SpaceXAI'nin (eski xAI) Rust ile yazılmış, tam ekran TUI'lı terminal kodlama ajanı ve ajan çalışma zamanı.

## Karar özeti
- ✅ **Kullan:** Terminal-first geliştiriciysen ve aynı makinede çok sayıda paralel agent çalıştırmak istiyorsan; kaynak kısıtlı ortamda (CI, düşük RAM, sunucu) agent koşturacaksan; çoklu sağlayıcı/abonelik ve yerel modelleri tek arayüzde yönetmek istiyorsan; açık kaynak, denetlenebilir bir harness arıyorsan
- ❌ **Kullanma:** Kurumsal destek ve olgunluk şartsa; tek oturumla çalışıyorsan (performans avantajı hissedilmez); Claude OAuth ban riskini alamıyorsan; IDE entegrasyonu ve HTTP MCP gerekiyorsa; sık kırıcı değişimlere toleransın yoksa (v0.x)
