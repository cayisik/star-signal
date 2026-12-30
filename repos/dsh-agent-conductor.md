# dsh-agent-conductor — DSH oturumundan 11 harici ajan CLI'sine tek yönlü görev devri (orkestrasyon değil)

**Repo:** https://github.com/MJorgin/dsh-agent-conductor · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH ajanının kendine yeterli tek bir görevi Codex, Claude Code, TraeCode, OpenCode, Gemini, Cursor, Kimi, Qwen, Copilot, WorkBuddy ve Grok CLI'larından birine headless modda göndermesini, stdout'u doğrudan yanıt olarak geri almasını sağlıyor. İki kurulum var: `SKILL.md` eşleşmesiyle tetiklenen sıfır bağımlımlı skill (`dispatch.py`) ya da `conductor_dispatch` aracını profile kaydeden host-only bundle. Çoklu ajan yönetimi değil: tek seferde tek CLI'ya tek görev gider; kuyruk, paralel dağıtım ve sonuç birleştirme yok, "squad" orkestrasyonu yol haritasında işaretlenmemiş.

**Kurulum notu.** [package.json](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=22.19.0` ve `dsh ^0.2.3-alpha.1 || ^0.3.0-alpha.1 || ^0.4.0-rc.1`. Paketin tanımladığı betikler arasında `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/MJorgin/dsh-agent-conductor/tree/436acfbd2a96371293b4466156e27d67a4ecf8da) GitHub tarafından listelenen 131 dosyanın 28 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (49), `docs/` (22) ve `assets/` (17). `tests/` altında en sık görülen uzantıların dağılımı 48 `.mjs` ve 1 `.py`. Test adlandırmasına uyan 49 kaynak dosyası arasında [tests/format.test.mjs](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/tests/format.test.mjs) ve [tests/refresh.test.mjs](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/tests/refresh.test.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/.github/workflows/ci.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Aynı tasarımı Codex, Claude Code ve Gemini'ye ayrı ayrı inceletip ikinci görüş almak.
- Legacy kod soruşturmasını bir ajana, risk analizini diğerine sırayla vermek.
- Çeviri ve Çince dokümantasyonu TraeCode, Qwen veya Kimi'ye devretmek.
- `dispatch.py doctor` ile makinede hangi CLI'ların çalıştığını görmek.

## Avantajlar
- 11 CLI tek kayıt defterinde; `--dry-run` hedefi, dizini ve argv'yi hiçbir şey çalıştırmadan gösteriyor.
- 10 dakikalık sert zaman aşımı, iptalde tüm süreç ağacını sonlandırma ve 20.000 karakterde kırpma var.
- Web istemcisi yok (yalnız `tools` + `subprocess`), yani DSH arayüzünü bozma riski düşük.
- `tests/test_dispatch.py` ve GitHub Actions CI mevcut; npm'de 0.3.1 yayınlı.

## Dezavantajlar
- **Orkestrasyon yok:** paralel fan-out, görev panosu ve sonuç birleştirme bulunmuyor.
- Copilot yolu `--allow-all-tools` ile çalışıyor; hedef ajan dosya yazabiliyor, onay sorulmuyor.
- Her CLI kendi oturumunu ve kotasını istiyor; yalnız Codex saha testinden geçmiş, Cursor ve WorkBuddy doğrulanmamış.
- `SKILL.md`, sandbox reddinde `danger-full-access` ile yeniden denemeyi öğütlüyor — izin sınırını genişletmek demek.
- Windows PATH/PATHEXT ve UTF-8 sorunları için açık PR (#2) var; depo Windows'ta test edilmemiş.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **22** · Fork: **5** · Açık issue/PR: **3** · Son commit: **2026-12-16** · Son sürüm: **v0.8.0** (2026-12-15) · Son push: 2026-12-16 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 16 Aralık (2026-12-16), son sürüm v0.8.0 15 Aralık'ta çıkmış; 17 Kasım'daki v0.4.1'den bu yana dört minor adım ilerlemiş ve düzenli tempo sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/MJorgin/dsh-agent-conductor/commits/436acfbd2a96371293b4466156e27d67a4ecf8da/) 2026-12-29 ile 2026-12-30 arasındaki 2 ayrı güne dağılıyor. Bunların 10 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-30 · a4bdd65](https://github.com/MJorgin/dsh-agent-conductor/commit/a4bdd659dc2bf220431340bf4a8ded8cfb4ca636) — 7 dosyada 68 satır eklenmiş, 8 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/collaboration-ui.test.mjs` ve `tests/native-delivery.test.mjs`.

- [2026-12-30 · aabecd9](https://github.com/MJorgin/dsh-agent-conductor/commit/aabecd9eda16de32e0f9f6cf20ad8c2231e1035c) — 4 dosyada 184 satır eklenmiş, 6 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/collaboration-ui.test.mjs` ve `client.js`.

- [2026-12-30 · 7e751ef](https://github.com/MJorgin/dsh-agent-conductor/commit/7e751efc8cd974b0030634d04bacf18082d0e8f8) — 8 dosyada 317 satır eklenmiş, 35 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `conductor-collaboration.js` ve `tests/collaboration.test.mjs`.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `python3 skills/conductor/scripts/dispatch.py doctor` çalıştır; yalnız "✅" olanları kullan, eksik CLI'nin `npm i -g` komutunu kullanıcıya sor.
- **Senaryo:** Yazma ihtimali olan görev → **Nasıl kullanılır:** Önce `--dry-run` ile argv ve dizini doğrula; Codex'te `~/.codex/config.toml` içine `sandbox_mode = "workspace-write"` ekle.
- **Senaryo:** "Dizin güvenilir değil" → **Nasıl kullanılır:** `CONDUCTOR_CWD=/yol/git/repo` değerini `~/.dsh/secrets/media-tools.env` dosyasına yaz.
- **Senaryo:** Uzun görev → **Nasıl kullanılır:** Bağlam, kısıt ve beklenen çıktıyı tek mesajda ver; "dosya değiştirme" sınırını yaz ve sonucu gözden geçir.

**Uygulama örneği.** Görevi alan komut satırı aracına yalnızca bir dosya hakkında görüş sorun. DSH tarafında isteğin iletildiği anı, harici aracın işi bitirdiği anı ve sonucun nerede göründüğünü ayrı yazın. İlk durumdan üçüncüsünü çıkaramazsınız. Özellikle yanıtı bir sonraki göreve aktaracak kişi belli değilse iki aracı arka arkaya çağırmak otomatik bir inceleme zinciri oluşturmaz.

İlgili kaynak — [conductor-approval.js](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/conductor-approval.js).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/MJorgin/dsh-agent-conductor/blob/436acfbd2a96371293b4466156e27d67a4ecf8da/CONTRIBUTING.md).

## Alternatifler
- **DSH'nin yerleşik subagent yeteneği** — harici CLI kurulumu ve kota yönetimi istemiyorsan.
- **Multica** — görev panosu ve ekip biçiminde çoklu ajan orkestrasyonu arıyorsan.
- **tmux + `codex exec` / `claude -p`** — tek seferlik işlerde kayıt defteri olmadan daha şeffaf.

## Karar özeti
- ✅ **Kullan:** Birden fazla CLI aboneliğin varsa, ikinci görüş ve tek seferlik devir işleri için.
- ❌ **Kullanma:** Çoklu ajan orkestrasyonu, görev panosu veya onaysız araç çalıştırma bekliyorsan; Windows'ta günlük kullanacaksan.
