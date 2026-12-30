# cera — MCP ajanlarına kısa proje haritası, arşiv araması ve görev devri sunan yerel ortak bellek katmanı

**Repo:** https://github.com/lingobuilds/cera · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Cera, her proje için bir "tablet" tutar (`~/.cera/tablets/*.md`): kısa aktif bölüm + aranabilir arşiv. Claude Code, Claude Desktop, Codex, Cursor, Antigravity, Gemini CLI, Windsurf ve MCP uyumlu her ajan bu ortak yerel belleği paylaşır; ajan tam tableti her seferinde açmak yerine kısa bir harita/özet (brief) okur, değişenleri kontrol eder, eski notlar arşive taşar ve görevler ajanlar arasında devredilir. Veri makinede kalır; önceden derlenmiş v0.1.2 tarball'ı indirip `npm install -g` ile kurulur, `cera init` kurulu istemcileri bulup bağlar, `cera ui` görsel konsolu açar.

## Kullanım alanları
- Birden çok ajan arasında proje devamlılığı: Codex'in yazdığı kararı Claude Code sonraki oturumda ham döküm yerine brief ile devralır ("son karar", "tercihler", kendisine adresli görev)
- Tekrarlı açılış maliyetini düşürme: her oturumda tam bellek dökümü yerine lite/standart brief + `since` revizyonuyla sadece değişeni alma
- Ajanlar arası iş devri: `cera_handoff` ile görev atama, `received`/`working` ile sahiplenme, `doneId` ile tamamlama; tablet başına kilit eşzamanlı yazmayı serileştirir
- Uzun projede eski kararı bulma: taşan notlar arşive gider, anahtar kelime indeksi + `[[proje]]` referansları + `tablet#id` ile tam kayıt; opsiyonel çok dilli MiniLM ile `~anlam` araması
- Görsel denetim ve ölçüm: `cera ui` konsolunda tabletler ve bağlı ajanlar, `cera doctor` ile bağlantı durumu ve yerel token tasarruf tahmini
- Hassas projede şifreli kopya: AES-256-GCM ile ayrı anahtar dosyasında şifreli yeni home'a taşıma (düz metin orijinalin kaldığını bilerek planla)

## Avantajlar
- Yalnızca 4 MCP aracı: `cera_map`, `cera_open`, `cera_save`, `cera_handoff` — lite modda tek araçla (`cera_map`) başlayıp tam listeyi gerektiğinde açar; araç tanımı token yükü düşük
- Tekrarlı okumada ölçülen tasarruf: aynı projeye 10 kontrolde Lite brief toplam 569 token, her seferinde harita+tablet açmak 10.448 token (%94,6 az) — kendi benchmark'ı (Türkçe sandbox, 30 proje/12 görev, `o200k_base`, 3 koşu medyanı) ve sınırlarını README açıkça yazar
- Hafif ve yerel-first: Node ≥18.18, 4 çalışma bağımlılığı (MCP SDK, zod, js-tiktoken, toml ayrıştırıcı); ayrı sunucu/daemon/cloud yok, istemciler `cera mcp`yi stdio ile başlatır
- Isıl bellek ve rev farkı: açık görevi veya sabitlenmiş notu olan tabletler sıcak kalır; dokunulmayanlar 7 günlük yarı ömürle soğur ve 15° altında haritadan düşer; `since` ile yalnızca değişeni alır, restart sonrası `RESET` brief uyarısı verir
- Güvenli işbirliği mekanikleri: tablet başına kilit, 1–128 notluk batch'in tek kilitte commit'i, iyimser revizyon farkı, 60 saniye içinde aynı not tekrarında aynı ID, yeniden yazılan tablette SHA-256 bütünlük özeti
- Kolay kurulum: `cera init` 7 istemciyi otomatik algılar, `.cera.bak` yedeği bırakır, `cera unlink` bağlantıyı kaldırır (açık hatalar aşağıda); `cera backup`/`restore` manifest doğrulamalı, opsiyonel şifreli depolama

## Dezavantajlar
- Çok yeni ve tek kişilik: 29 Aralık 2026'da açıldı, aynı gün v0.1.0→v0.1.2 çıktı; birleştirilmiş commit'i olan tek katkıcı, 18 yıldız — 8 açık PR'ın (0 açık issue) içinde güvenlik düzeltmeleri bekliyor (#5 yerel konsolun kimliksiz isteğe oturum sunmaması, #6 `doctor` izin uyarısı, #8 çok büyük veya boşluksuz notlarda MCP sunucusunun yanıtsız kalması)
- v0.1.2'de veri kaybı ve ayar silme hataları bildirilmiş, düzeltmeleri birleştirilmeyi bekliyor (#2 PR açıklamasına dayanıyor, yeniden üretmedik; #3'teki `env` silinmesini kodda doğruladık). [#2](https://github.com/lingobuilds/cera/pull/2): şifreli depoda kasa dosyası kaybolur ve anahtar yolu verilmezse yeni notlar düz metin yazılıyor, yarım emoji içeren not sonrası tablet açılmıyor, tek bozuk kayıt genel aramayı durduruyor. [#3](https://github.com/lingobuilds/cera/pull/3): `cera init` yeniden çalıştırılınca JSON istemcilerindeki `env` ayarı siliniyor, şifreli depo kullanan istemci varsayılan depoya dönebiliyor
- Benchmark kendi ölçümü ve tekrar-okuma senaryosuna uygun: küçük projede tam okumak daha ucuz olabilir (README söyler); `doctor`daki toplam tasarruf yüzdesi varsayılan bir "tam bellek" maliyetine dayanır, sağlayıcı faturası/kota/önbellek ölçmez
- Varsayılan düz metin: yeni dizin/dosyalar için 0700/0600 istenir ama mevcut izinler ve Windows ACL ayrıca gözden geçirilmeli; şifreli kopya eski plaintext home'u silmez, anahtar kaybolursa veri erişilemez, tablet ID/dosya boyutu/zaman damgası gibi metadata görünür kalır
- Paylaşılan home = paylaşılan erişim: aynı `CERA_HOME`'u kullanan süreçler aynısını okur/yazar; bağlı olmayan istemci adını kendine bildirir (kimlik doğrulama yok); konsol oturum değerini yerel programlar da alabildiğinden loopback ve güvenilir OS hesabı şart
- Teslim garantisi yok: handoff görevi alıcının haritayı okumasına bağlı; brief önizlemeleri 220 karakterle sınırlı, `cera_open` 1.600 karakter özet bütçeli — tam not için `tablet#id` ile ikinci çağrı gerekir; soğuk/mühürlü tablet varsayılan haritada yok (arama veya yeniden açma ile geri gelir)
- Çok cihaz henüz yok: iki cihazı SSH ile birleştirme PR #4'te açık; anlamsal arama ayrıca Python/MiniLM kurulumu ve model indirmesi ister, hata/zaman aşımında etiketli anahtar kelime sonucuna düşer; sınırlı TR/EN eşanlam listesi Türkçe çekimli kelimeleri her zaman yakalamaz (#2 açık)

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **18** · Fork: **5** · Açık issue: **0** · Açık PR: **8** · Son commit: [2026-12-29](https://github.com/lingobuilds/cera/commit/c51648da3b6edd120a2bc058fb0d6d592a7d40a6) · Son sürüm: [v0.1.2](https://github.com/lingobuilds/cera/releases/tag/v0.1.2) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/lingobuilds/cera)
- Değerlendirme (2026-12-30): **aktif ama çok genç** — 29 Aralık'ta açıldı, aynı gün üç sürüm (v0.1.2'de 57 yerel test geçtiği yazıyor); CI üç işletim sisteminde Node 22 koşuyor, tek birleştirilmiş katkıcı ve bekleyen 8 PR ile tempo tek kişiye bağlı.

## Best practices
- **Senaryo:** Çok ajanlı makinede ilk pilot → **Nasıl kullanılır:** Hassas olmayan tek projede v0.1.2 tarball'ını kur, `cera init` ile istemcileri bağla, `cera doctor` çıktısını gözden geçir; sık yazan ya da araç listesi sabit kalan bir istemci kullanıyorsan 4 araçlı varsayılan, tekrar okuma ağırlıklıysa `--lite` ile başla
- **Senaryo:** Yeniden kurulum veya güncelleme → **Nasıl kullanılır:** PR #3 birleşene kadar `cera init`i ikinci kez çalıştırmadan önce istemci ayar dosyalarını yedekle, sonra `CERA_HOME` ve `CERA_KEY_FILE` değerlerinin yerinde durduğunu kontrol et
- **Senaryo:** Oturuma kaldığı yerden devam → **Nasıl kullanılır:** Önce `cera_map` brief'ini al, aynı oturumda önceki rev'i tutup `since` ile sadece değişeni çek; detay gerekince önizlemedeki `tablet#id` ile tam notu çağır, tam tableti ancak gerekirse aç
- **Senaryo:** Ajanlar arası görev devri → **Nasıl kullanılır:** `cera_handoff` ile `tablet` + `from` + `stage` vererek ata; alıcı aynı ajan adıyla haritayı okuyup `working` ile sahiplensin, bitince `doneId` ile kapatsın — görev ancak alıcı haritayı okursa görünür, unutma
- **Senaryo:** Uzun projede geçmiş kararı bulma → **Nasıl kullanılır:** Önce anahtar kelime/`[[proje]]` aramasıyla adayları al, gerekirse MiniLM kurup `~soru` ile anlam araması yap; TR çekimli kelimede sonuç yoksa kök kelimeyi dene, arşiv ilk aramada indekslenir
- **Senaryo:** Hassas veri ve yedek → **Nasıl kullanılır:** Yazıcıları duraklatıp `cera backup` al, geri yüklemeyi yeni home'da dene; şifrelemede yeni home ve iki home dizininin de dışında duran ayrı bir anahtar dosyası kullan ve plaintext orijinalin kaldığını hesaba kat, anahtarı ayrıca yedekle

## Alternatifler
- **agentmemory** — hook'larla otomatik yakalama, viewer/audit ve olgun topluluk istiyorsan; karşılığında daemon/portlar ve çok daha geniş araç yüzeyi
- **claude-mem** — yalnızca Claude Code için hafif çözüm yeterliyse; çok ajanlı MCP paylaşımı Cera'nın işi
- **@modelcontextprotocol/server-memory** — resmi, tek dosyalık bilgi grafiği belleği yeterliyse; karşılığında brief/handoff/ısıl harita yok, basitlik kazanç
- **Mem0 / Letta** — uygulamaya gömülü cloud/managed hafıza API'si istiyorsan; karşılığında yerel dosya denetimi ve MCP tablet akışı yok
- **Düz Markdown (CLAUDE.md / AGENTS.md)** — tek ajan + tek repo, bağımlılıksız ve tam denetlenebilir çözüm yeterliyse; Cera ancak çok ajanlı tekrarlı açılışta kazandırır

## Karar özeti
- ✅ **Kullan:** Tek makinede birden çok MCP ajanını aynı projede dönüşümlü kullanıyor, her oturumda bağlamı yeniden anlatmak token/zaman yiyorsa ve pilotla başlayıp `doctor`/konsolla izleyeceksen; hafif, yerel, 4 araçlı ortak bellek istiyorsan.
- ❌ **Kullanma:** Bir günlük v0.1.2'yi tek geliştiriciyle kritik/çok kullanıcılı işin tek bellek kaynağı yapacaksan; çok cihaz senkronu şartsa (PR #4 açık); şifreli depoya bugün güvenmen gerekiyorsa (#2 ve #3 açık); düz metin varsayılanı ya da anahtar kaybı riskini kaldıramayacaksan; ya da tek ajanlı küçük projede CLAUDE.md yeterliyse.
