# i-have-adhd — kodlama ajanının cevabı uzun metne gömme alışkanlığını kıran çıktı becerisi

**Repo:** https://github.com/ayghri/i-have-adhd · **Dil:** Python (içerik ağırlıklı SKILL.md + Node/sh/PowerShell kancaları; Pi/OMP için TypeScript eklentisi) · **Lisans:** MIT

## Ne işe yarar?
Tek bir `SKILL.md` dosyasındaki 10 kuralla kodlama ajanının çıktısını yeniden şekillendiriyor: ilk satır yapılacak iş olur, çok adımlı iş numaralanır, her turda "3/5 bitti" gibi durum tekrarlanır, liste beşi geçmez, giriş/kapanış nezaket cümleleri silinir. Kurallar ADHD'li bir okuyucunun okuma biçiminden türetilmiş (çalışma belleği küçük, başlamak en zor adım, belirsiz süre tahmini işe yaramaz, görünür ilerleme motivasyon). Aynı kural seti 15 harness'a dağıtılıyor: Claude Code, Codex, Cursor/Amp, Gemini CLI, OpenCode, Qwen, Kimi, Grok, Copilot/Zed, Antigravity, Hermes, AstronClaw, Pi ve OMP.

## Kullanım alanları
- Günlük kodlama oturumunda "cevap hangi paragrafta" kaybını bitirmek; düzeltme komutu/path'i ilk satırda almak
- Çok adımlı işlerde (migration, refactor, release) her turda nerede olduğunu hatırlatan çıktı
- Debug döngüsünde üç turdan sonra durup "hangi varsayım yanlış" diye soran davranış
- Aynı çıktı standardını Claude Code + Codex + Cursor + Pi karışık kullanan ekipte tek yerden sürdürmek
- Kendi skill/paketini yazanlar için örnek: çok harness metadata'sı, hook sözleşmesi, kör hakemli eval seti
- ADHD tanısı olmayan ama duvar gibi cevap istemeyen herkes (repo bunu açıkça söylüyor: "No ADHD diagnosis needed")

## Avantajlar
- **Tek kural, çok harness:** 15 kurulum yolu, her biri için kur/doğrula/güncelle/kaldır adımları INSTALL.md'de; manifestler ve sürümler senkron tutuluyor (`claude plugin validate .` ile kontrol).
- **Varsayılan olarak opt-in:** `disable-model-invocation: true` — kurmak davranışı değiştirmiyor, `/i-have-adhd` demeden devreye girmiyor. Istisna: `touch ~/.claude/.i-have-adhd-always` ile açılan SessionStart kancası.
- **Pi'de native:** `pi install https://github.com/ayghri/i-have-adhd` → `/i-have-adhd`; footer'da `● ADHD ON` görünüyor, `pi --adhd` ile oturum baştan açık geliyor, compaction sonrası kural yeniden ekleniyor.
- **Ölçümü var ve sonucu dürüst yayınlanmış:** 14 vaka × 3 trial, kör hakem, ağırlıklı skor 4,045 → 4,473; concision +1,14, actionability +0,71, autonomy +0,41, correctness +0,19.
- **"Fazla kısa" riskine karşı istisna maddeleri:** açıklama isteği, yıkıcı işlem öncesi onay, debug spiralı, gerçek belirsizlik, kural-görev çatışması, kural-harness çatışması.
- **Erişilebilir dokümantasyon:** 11 dilde README, 8 dilde INSTALL; yeni katkı için AGENTS.md'de kaynak-doğruluk kuralları ve PR şablonu.

## Dezavantajlar
- **Asıl değer 7 KB'lık bir markdown:** repodaki 100 dosyanın çoğu manifest, hook, test ve 28 dil dokümanı. Issue #187 tam bunu soruyor: "output-style olamaz mı?" Paket desteği olmayan harness'larda zaten 10 maddelik bloğu `AGENTS.md`'ye yapıştırmak yeterli.
- **Çağırmayı unutursan hiçbir şey olmuyor:** varsayılan kapalı; always-on kancası Node'a bağımlı ve macOS masaüstü Claude Code'da sessizce no-op oldu (#129, `CLAUDE_PLUGIN_ROOT` export edilmiyor).
- **Kural 9 pratikte yanlış uygulanıyor:** model listeyi "şimdi / sonra" diye gruplamak yerine düz 5'te kesiyor (#96 hâlâ açık). Kural 8 (sakin hata tonu) bazen dayanaksız neden uyduruyor; eval'de `partial-success` −0,63, `agent-owned-edit` −0,33.
- **Kendi release kapısını geçemiyor:** RESULTS.md açıkça "gate FAILED" diyor — 3 blocker, 14 vakanın 2'sinde gerileme. Yani "ölçülmüş iyileşme" gerçek ama mutlak kalite garantisi değil.
- **Bakım darboğazı:** 62 açık PR / 29 açık issue, 59 katkıcıya karşılık commit'lerin çoğu tek bakımcıda; son sürüm v0.4.1 (19 Ekim) — hook'larda platforma özgü sessiz hata düzeltmeleri sürüm dışında kalıyor.
- **Kapatma dili İngilizce:** modu bitirmek için "stop adhd mode" / "normal mode" demek gerekiyor; Türkçe oturumda `SKILL.md`'deki listeye kendi ifadeni eklemeden kapanmıyor.
- **Zaman tahmini kuralı (6) ajanda garip duruyor:** süreyi tahmin eden taraf ajan değil; istisna 6 bunu kısmen düzeltiyor ama ilk turda "15 dakika" gibi uydurma süreler çıkabiliyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **63.830** · Fork: **3.764** · Açık issue/PR: **91** (29 issue + 62 PR) · Son push: 2026-12-01 · Son sürüm: **v0.4.1** (2026-10-19)
- Kuruluş 13 Mayıs 2026 · 59 katkıcı · son 30 günde 12 commit · tek etiket (**v0.4.1**), tek release
- Değerlendirme: **aktif, ama PR kuyruğu birikmiş** — 7 ayda 63 bin yıldız alan bir "tek dosyalık fikir" için normal; sürüm çıkışı yavaş, review hızı düşük

## Best practices
- **Senaryo:** Modu denemek, kurulumla uğraşmadan → **Nasıl kullanılır:** Pi'de `pi install https://github.com/ayghri/i-have-adhd`, yeni oturum, `/i-have-adhd`; footer'da `● ADHD ON` yoksa mod açılmamış. Geri almak için `/i-have-adhd off`. Toplam ~2 dakika.
- **Senaryo:** Claude Code'da her oturumda hatırlamak istememek → **Nasıl kullanılır:** Plugin'i kur, always-on'u ayrı aç: `touch ~/.claude/.i-have-adhd-always`. Kanca sessizce çalışmıyorsa (desktop app) `~/.claude/CLAUDE.md`'ye INSTALL.md'deki 10 maddelik bloğu yapıştır — paket gerektirmeyen yol aynı davranışı verir.
- **Senaryo:** Kendine uyarlamak (Türkçe, ekip tonu) → **Nasıl kullanılır:** Fork'la, `skills/i-have-adhd/SKILL.md` düzenle, kapatma cümlelerine "adhd modu kapat" ekle, sonra `.claude-plugin/plugin.json` ve `package.json` sürümünü artır — `plugin update` sürüm değişmezse paketi atlıyor.
- **Senaryo:** Uzun analiz/plan/rapor oturumu → **Nasıl kullanılır:** Modu kapat (`/i-have-adhd off`); kural 1 ve 9 o çıktının gövdesini kırpar. Kodlama oturumunda aç, analiz oturumunda kapat — tek global ayar bırakma.
- **Senaryo:** Ekip standardı yapmadan önce doğrulamak → **Nasıl kullanılır:** `python3 scripts/run_evals.py validate` + kendi 5-10 vakanı `evals/cases.jsonl`'a ekle, `run --trials 3` (14 vaka ≈ 3,6 $ opus) — "skill açık" kararını rakamla ver, README iddiasıyla değil.

## Alternatifler
- **Claude Code output styles** (`/output-style`) — yalnız Claude Code'daysan ve Node kancası istemiyorsan; native, oturum kalıcı, kurulum yok.
- **`AGENTS.md` / `CLAUDE.md` bloğu** — repo bunu Codex ve Grok için zaten veriyor; sıfır kurulum, sıfır güncelleme yükü, ama otomatik kapanma/sürüm takibi yok.
- **humanizer (blader)** — sorun "AI kokusu" ve cümle kalitesiyse; i-have-adhd yapıyı düzeltir, humanizer üslubu.
- **ponytail (DietrichGebert)** — sorun "ajan gereğinden büyük çözüm üretiyor" ise; çıktı şekli değil çözüm seçimi disiplini.
- **Kendi tek dosya kural setin** — 10 maddenin 6'sı zaten alışkanlığınsa; bakım yükü sıfır, ama eval ve çok-harness dağıtımı da yok.

## Karar özeti
- ✅ **Kullan:** Ajan çıktısında cevabı ararken kayboluyorsan, çok adımlı işte ilerlemeyi unutuyorsan, birden çok harness'ı aynı çıktı kuralıyla hizalamak istiyorsan veya Pi kullanıyorsan (native paket, `pi --adhd`).
- ❌ **Kullanma:** Uzun teknik analiz/plan/rapor asıl çıktınsa, Node'suz/masaüstü Claude Code'da always-on şartın varsa, sıfır kurulum ve sıfır bakım istiyorsan (`AGENTS.md` bloğu yeter), ya da "beş maddeden fazlasını asla gösterme" gibi katı bir beklentin varsa (#96).
