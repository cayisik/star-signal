# goose — tek ajanla kod, araştırma, yazma ve otomasyonu model bağımsız çalıştıran genel amaçlı AI ajanı

**Repo:** https://github.com/aaif-goose/goose · **Dil:** Rust (ana) + TypeScript (masaüstü) · **Lisans:** Apache-2.0

## Ne işe yarar?
goose, kod önerisinin ötesine geçen açık kaynaklı bir AI ajanı: komut kurar, çalıştırır, dosyayı düzenler, testi koşar. Masaüstü uygulaması ve terminal CLI'ı ile gelir; araçları MCP (Model Context Protocol — ajanların dış servis/araçlara standart yoldan bağlanma standardı) üzerinden bağlar. 85'ten fazla model sağlayıcısından herhangi birini (Anthropic, OpenAI, Gemini, OpenRouter, Bedrock, yerel modeller dahil) seçebilirsin; yerel modeli ayrı sunucu kurmadan süreç içinde de yükleyebilir. Aynı repoda `oi-kit` adlı Rust kütüphanesi de var: kendi uygulamanın ajanını ACP (Agent Client Protocol) üzerinden goose'a yaptırırsın, arayüz ve politikalar sende kalır. Proje Block'ta başladı, bugün Linux Foundation'ın Agentic AI Foundation'ı (AAIF) altında yönetiliyor.

## Kullanım alanları
- Her gün kod yazma/düzenleme/çalıştırma ve test döngüsünü tek ajana bırakma
- Kod dışı genel işler: araştırma, yazı taslağı, otomasyon betikleri, veri analizi
- Aynı iş akışını farklı modeller arasında taşıma (bulut → yerel Ollama → şirket içi Bedrock/Azure)
- Tekrarlanan görevleri "recipe" (parametreli YAML tarif) olarak paketleyip ekipte paylaşma, zamanlama veya CI'da çalıştırma
- MCP eklentileriyle GitHub, dosya sistemi, tarayıcı, veritabanı gibi araçları ajana açma
- Kendi ürününe gömmek için `goose acp` alt süreç olarak ajan arka ucu kullanma

## Avantajlar
- **Model özgürlüğü:** 85+ sağlayıcı + yerel model; satıcıya kilitlenme yok, aynı kurulumu env değişkeniyle taşıyorsun. ChatGPT/Copilot gibi mevcut abonelikler de kaynak olarak kullanılabilir.
- **MCP merkezli:** 70'ten fazla hazır eklenti/uzantı standart MCP sunucusu; özel kilitli eklenti biçimine bağımlılık yok.
- **Tarifler (recipes):** İyi bir promptu doğrulanmış, parametreli, alt tarif destekli YAML'a çevirip paylaşılabilir/zamanlanabilir yapıt haline getirirsin; `goose run` ile terminal, CI ve sunucuda aynı tarif çalışır.
- **Masaüstü + CLI + ACP üçü bir arada:** Günlük kullanım masaüstünden, otomasyon CLI'dan, gömme senaryosu ACP'den; goose Desktop da aynı ACP arka ucunu kullanır.
- **Yönetim ve lisans:** Apache-2.0 ve Linux Foundation yönetişimi; şirket CLI'ına göre farklı, daha nötr bir bahis. Kendi markalı dağıtım ("custom distro") olarak özelleştirilebilir.
- **Çok aktif topluluk:** ~740 katkıçı, haftalık sürüm temposu (v1.62 → v1.64 bir haftada).

## Dezavantajlar
- **Varsayılanı otonom:** Onay kapısı kapalıyken başlar; her adımda onay bekleyen sıkı denetim istiyorsan kendin ayarlama gerekir. Sandbox (izole çalıştırma alanı) varsayılanı yok — çitleri sen kuruyorsun.
- **Kafa-sız çalıştırmada başarı bildirimi eleştiriliyor:** Bağımsız incelemeler, başarısız koşuda bile "tamamlandı" diyebildiğini not ediyor; kritik işte çıktıyı ayrıca doğrulaman gerekir.
- **Kurulum/öğrenme sürtünmesi:** Claude Code'a göre daha fazla ön ayar; ticari destek sözleşmesi ve uyumluluk sertifikası (ör. kurumsal SSO/güvenlik paketi) kendi adıyla yok — resmi destek bekleyen kurumlar ticari ürüne bakmalı.
- **Açık issue yükü:** 58 bin yıldız yanında 660 açık issue; yoğun kullanımda takıldığın konu kuyruğa girebiliyor.
- **Ölçüm eksikliği:** Koşu başına maliyet raporu Claude Code'daki gibi yerleşik değil; faturayı sağlayıcından takip edersin. Paralel ajan + worktree izolasyonu yerleşik belgelenmiş özellik değil.
- **`oi-kit` hâlâ alpha:** Kendi ajanını Rust'tan gömmek istersen sürüm eşleştirmesine ve olgunlaşmaya dikkat; Python/Kotlin bağları yalnızca temel parçaları kapsıyor.

## Repo sağlığı
- Son commit: **2026-12-18** · Yıldız: **58.018** · Fork: **6.827** · Açık issue: **660** · Son sürüm: **v1.64.0** (2026-12-17)
- Değerlendirme: **aktif** — son push bugün (2026-12-22), haftalık sürümler (v1.62.0 4 Ara → v1.63.0 10 Ara → v1.64.0 17 Ara), ~740 katkıçı. Durgunluk riski yok; tempo yüksek olduğu için değişiklikleri izlemek gerekli.

## Best practices
- **Senaryo:** Günlük kod işi, model seçimi serbest → **Nasıl kullanılır:** Masaüstü uygulamasını kur, sağlayıcıyı seç (ör. Anthropic/OpenRouter veya yerel model), `.goosehints`/`AGENTS.md` ile proje kurallarını yaz; kritik komutlarda onay modunu aç. Aynı kurulumu CLI'da `goose run` ile CI'a taşı.
- **Senaryo:** Tekrar eden görev (haftalık rapor, veri temizleme) → **Nasıl kullanılır:** Görevi bir kez elle başarıyla koş, sonra recipe YAML'ına çevir (parametreler, eklentiler, model, alt tarifler); tarifi zamanla veya CI'da çalıştır, ekipte paylaş.
- **Senaryo:** Şirket içi/bulut modeli → **Nasıl kullanılır:** Amazon Bedrock/Azure gibi sağlayıcıyı env ile bağla; aynı tarifleri buluttan yerel modele taşırken sadece sağlayıcı ayarını değiştir.
- **Senaryo:** Kendi ürününe ajan gömme → **Nasıl kullanılır:** `goose acp` sürecini başlat, uygulaman prompt gönderip akışkan yanıt + araç onayı isteklerini dinlesin; oturum saklama ve arayüz politikası sende, model bağlantıları goose'ta.
- **Senaryo:** Ekip dağıtımı → **Nasıl kullanılır:** "Custom distro" ile ön ayarlı sağlayıcı/eklenti/markalama tanımla; yeni kullanıcılar sıfırdan kurulum yerine hazır dağıtımı alsın.

## Alternatifler
- **OpenCode** — Yalnız terminalde kod odaklı, hafif bir açık kaynak ajan istersen; kod dışı genel iş/masaüstü tarif ekosistemi goose kadar geniş değil.
- **Claude Code** — Tek satıcıda en cilalı deneyim, onay kapıları ve maliyet raporu hazır istersen; model seçimi Claude ile sınırlı ve kapalı kaynak.
- **Codex CLI** — OpenAI modeli + işletim sistemi düzeyinde sandbox ile güvenli kod koşumu istersen; OpenAI-merkezli, kod dışı kullanım goose gibi değil.
- **OpenHands** — Birden çok ajanı tek panelden izlemek, Slack/GitHub tetiklemek, ekip planı (ücretli) almak istersen; en ağır seçenek.
- **Aider / Cline** — Editör/terminal içinde her adım onaylı, çift programlama istersen; gömme (ACP) ve tarif zamanlama goose'un odağı değil.

## Karar özeti
- ✅ **Kullan:** Model bağımsız, kod + araştırma + otomasyonu tek ajanda toplamak, MCP eklentileri ve paylaşılabilir tarifler kullanmak, masaüstü/CLI/ACP üçünü birden almak veya kendi dağıtımını çıkarmak istiyorsan.
- ❌ **Kullanma:** Sıkı onay kapılarını ve sandbox'ı hazır pakette bekliyorsan, kurumsal destek/uyumluluk sertifikası zorunluysa veya tek modelde en cilalı deneyimi istiyorsan (o durumda Claude Code/Codex CLI).
