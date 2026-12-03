# jcode — Rust ile yazılmış, kaynak verimliliğine odaklı terminal AI coding agent harness'ı

**Repo:** https://github.com/1jehuang/jcode · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Terminalde çalışan bir AI kodlama agent'ı (harness): TUI arayüzü, oturum yönetimi, araçlar, hafıza ve çoklu-agent koordinasyonunu sağlar; modeli sen getirirsin (Claude, GPT, Gemini, Ollama vb. 30+ sağlayıcı). Farkı hız ve bellek verimliliği: oturum başına ~10MB ek RAM ve 14ms açılış — böylece aynı makinede çok sayıda agent'ı (swarm) paralel çalıştırmak pratik hale gelir. YC S26 destekli, tek geliştiricinin (Jeremy Huang) projesi.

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
- **Canlı (2026-12-03):** Yıldız: **22.266** · Fork: **2.624** · Açık issue/PR: **1.120** · Son push: 2026-12-03 · Son sürüm: **v1.4.0** (2026-12-02)
- Son commit: 15 Eki 2026 (bugün) · Yıldız: ~20,8k · Fork: ~2,4k · Açık issue: 558 · Açık PR: 137
- Son sürüm: v0.98.x (Eki 2026; Mayıs 2026'da v0.12.0 ile başladı) · 10.286 commit · YC S26
- Değerlendirme: **hiper aktif** (günlük commit, hızlı sürüm temposu; ama genç ve v0.x — kırıcı değişim ve olgunluk riski yüksek)

## Best practices
- **Senaryo:** Çok oturumlu/paralel geliştirme → **Nasıl kullanılır:** Aynı repoda swarm başlat ama düşük eşzamanlılıkla başla (2-3 agent), görevleri dosya sahipliğine göre ayır; tek dosyalık refactor'ları tek agent'a bırak
- **Senaryo:** Mevcut harness'tan geçiş denemesi → **Nasıl kullanılır:** Önce mevcut oturumlarını jcode'da `/resume` ile aç (Claude Code/Codex/OpenCode destekleniyor), aynı görevlerde iki harness'ı karşılaştır; eski aracı fallback olarak tut
- **Senaryo:** Kurumsal/güvenli pilot → **Nasıl kullanılır:** Sürümü pinle, self-dev modunu başlangıçta kapalı tut, TELEMETRY.md'yi incele, release checksum'larını doğrula; ayrı branch'te test et, binary'yi insan onayıyla yükselt
- **Senaryo:** Kaynak kısıtlı ortam (CI/düşük RAM/sunucu) → **Nasıl kullanılır:** Embedding'leri kapat (Cargo feature) → 27,8MB'a iner; headless `jcode run` ile 20+ eşzamanlı oturumu ~90MB'da çalıştır
- **Senaryo:** Hesap güvenliği → **Nasıl kullanılır:** Claude OAuth yerine API key/OpenRouter gibi desteklenen yolları tercih et (resmi olmayan OAuth kullanımı ToS/ban riski taşıyor); telemetri ve izinleri gözden geçir

## Alternatifler
- **Claude Code** — resmi, olgun, kurumsal kontroller; tek/az oturum ve desteklenmiş deneyim istiyorsan (jcode aynı Claude modelini kullanabilir, fallback olarak ideal)
- **OpenCode / pi** — OpenCode geniş plugin ekosistemi ve stabilite; pi minimalizm ve scriptlenebilirlik istiyorsan
- **Ruflo (eski Claude Flow)** — agent'lar arası sert izolasyon (Docker) ve kurumsal hafıza istiyorsan

## Karar özeti
- ✅ **Kullan:** Terminal-first geliştiriciysen ve aynı makinede çok sayıda paralel agent çalıştırmak istiyorsan; kaynak kısıtlı ortamda (CI, düşük RAM, sunucu) agent koşturacaksan; çoklu sağlayıcı/abonelik ve yerel modelleri tek arayüzde yönetmek istiyorsan; açık kaynak, denetlenebilir bir harness arıyorsan
- ❌ **Kullanma:** Kurumsal destek ve olgunluk şartsa; tek oturumla çalışıyorsan (performans avantajı hissedilmez); Claude OAuth ban riskini alamıyorsan; IDE entegrasyonu ve HTTP MCP gerekiyorsa; sık kırıcı değişimlere toleransın yoksa (v0.x)
