# dsh-agent-conductor — DSH oturumundan 11 harici ajan CLI'sine tek yönlü görev devri (orkestrasyon değil)

**Repo:** https://github.com/MJorgin/dsh-agent-conductor · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH ajanının kendine yeterli tek bir görevi Codex, Claude Code, TraeCode, OpenCode, Gemini, Cursor, Kimi, Qwen, Copilot, WorkBuddy ve Grok CLI'larından birine headless modda göndermesini, stdout'u doğrudan yanıt olarak geri almasını sağlıyor. İki kurulum var: `SKILL.md` eşleşmesiyle tetiklenen sıfır bağımlımlı skill (`dispatch.py`) ya da `conductor_dispatch` aracını profile kaydeden host-only bundle. Çoklu ajan yönetimi değil: tek seferde tek CLI'ya tek görev gider; kuyruk, paralel dağıtım ve sonuç birleştirme yok, "squad" orkestrasyonu yol haritasında işaretlenmemiş.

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
- **Canlı (2026-12-03):** Yıldız: **19** · Fork: **3** · Açık issue/PR: **2** · Son push: 2026-12-03 · Son sürüm: **v0.4.1** (2026-11-17)
- Son commit: **30 Ekim 2026** · Yıldız: **14** · Açık issue: **0** (1 açık PR) · Son sürüm: **v0.3.1 (30 Eylül 2026)**, toplam 3 release
- Değerlendirme: **aktif ama düşük tempoda** — beş haftada üç release çıkmış, son commit altı gün önce; 2 katkıcı, bakım tek kişide.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `python3 skills/conductor/scripts/dispatch.py doctor` çalıştır; yalnız "✅" olanları kullan, eksik CLI'nin `npm i -g` komutunu kullanıcıya sor.
- **Senaryo:** Yazma ihtimali olan görev → **Nasıl kullanılır:** Önce `--dry-run` ile argv ve dizini doğrula; Codex'te `~/.codex/config.toml` içine `sandbox_mode = "workspace-write"` ekle.
- **Senaryo:** "Dizin güvenilir değil" → **Nasıl kullanılır:** `CONDUCTOR_CWD=/yol/git/repo` değerini `~/.dsh/secrets/media-tools.env` dosyasına yaz.
- **Senaryo:** Uzun görev → **Nasıl kullanılır:** Bağlam, kısıt ve beklenen çıktıyı tek mesajda ver; "dosya değiştirme" sınırını yaz ve sonucu gözden geçir.

## Alternatifler
- **DSH'nin yerleşik subagent yeteneği** — harici CLI kurulumu ve kota yönetimi istemiyorsan.
- **Multica** — görev panosu ve ekip biçiminde çoklu ajan orkestrasyonu arıyorsan.
- **tmux + `codex exec` / `claude -p`** — tek seferlik işlerde kayıt defteri olmadan daha şeffaf.

## Karar özeti
- ✅ **Kullan:** Birden fazla CLI aboneliğin varsa, ikinci görüş ve tek seferlik devir işleri için.
- ❌ **Kullanma:** Çoklu ajan orkestrasyonu, görev panosu veya onaysız araç çalıştırma bekliyorsan; Windows'ta günlük kullanacaksan.
