# superpowers — kodlama ajanlarına beyin fırtınasından TDD'ye ve alt ajanlarla uygulamaya kadar disiplinli bir yazılım geliştirme yöntemi öğreten skill/plugin çerçevesi

**Repo:** https://github.com/obra/superpowers · **Dil:** Shell (Markdown skill'ler + Shell/JS hook'lar) · **Lisans:** MIT

## Ne işe yarar?

Superpowers, kodlama ajanına (Claude Code, Codex, Cursor, OpenCode, Gemini CLI ve 15'ten fazla harness) "hemen kod yazma" yerine önce niyeti sorup tasarım çıkarmayı, plan yazmayı, isolated worktree'de TDD ile uygulamayı ve alt ajanlarla incelemeyi dayatan bir dizi birleştirilebilir skill ve başlangıç talimatıdır. Skill'ler otomatik tetiklenir; ajan göreve başlamadan önce ilgili skill'i arar. Özünde tek bir ürün değil, taşınabilir bir geliştirme metodolojisidir (brainstorming → writing-plans → worktree → subagent-driven-development → TDD → code review → branch kapatma).

## Kullanım alanları

- Claude Code, Codex, Cursor, OpenCode, Pi, Antigravity gibi ajanlarla çok adımlı özellik geliştirme.
- Ekip içinde "ajan nasıl çalışsın" sürecini standartlaştırma (plan, TDD, review zorunlu).
- Uzun soluklu, saatler süren otonom görevlerde plana sadakati ve doğrulanabilir "bitti" iddiası sağlama.
- Alt ajanları paralel görevlere dağıtma (`dispatching-parallel-agents`, `subagent-driven-development`).
- Yeni skill yazma ve test etme (`writing-skills`, Quorum eval harness).
- Bozuk ajan oturumlarını kanıtla teşhis etme (`diagnosing-superpowers`).

## Avantajlar

- Çok geniş harness desteği ve resmi marketplace'lerde (Claude, Codex, Grok) kurulum; tek repo, aynı skill'ler.
- MIT lisanslı, 30 katılımcıyla olgun; düzenli sürüm (v7.1.0, Aralık 2026) ve haftalık sayılabilecek push ritmi.
- TDD, kök neden odaklı debugging, YAGNI/DRY ve kanıta dayalı doğrulama gibi pratikleri somut SKILL.md dosyalarıyla dayatır.
- Skill'ler platformdan bağımsız yazılmış; katkı kuralları ve şablonlar net, eval altyapısı (superpowers-evals) ayrı tutulmuş.
- Oturum sonrası "ne ters gitti" teşhisi ve varsayılan kapalı telemetri (`SUPERPOWERS_DISABLE_TELEMETRY`) gibi şeffaflık önlemleri var.

## Dezavantajlar

- Ajanı süreçle yavaşlatır: brainstorming ve plan adımları küçük işlerde bile token ve süre maliyetini artırır; toplulukta "velocity düştü" ve "en güçlü modellerde benchmark performansını düşürdü" tartışmaları var.
- Skill'ler zorunlu ("suggestion değil") olduğundan yanlış tetiklenebilir; bu durumlar için ayrı bir `diagnosing-superpowers` skill'i bulunması sorunun sık yaşandığını gösteriyor.
- 174 açık issue + 70 açık PR birikmiş; yeni skill katkısı genel olarak kabul edilmiyor ve ajan yazımı düzeltme PR'ları reddediliyor (dar katkı hattı).
- Görsel brainstorming companion gibi özelliklerde varsayılan bir logo isteği (sürüm bilgisiyle) dışarıya çıkar; kapatılabilir olsa da kurumsal ortamda ayar gerektirir.
- Harness başına ayrı kurulum ve bazı harness'larda sınırlar var (ör. Hermes'te compaction sonrası hook yok).
- README ve dokümantasyon ağırlıklı Markdown; GitHub dil istatistiği "Shell" görünse de gerçek yük ajanın bağlamına giren prompt/skill metni.

## Repo sağlığı

- **Veri tarihi 2026-12-23:** Yıldız: **342.512** · Fork: **30.341** · Açık issue/PR: **244** (174 issue + 70 PR) · Son commit: **2026-12-12** · Son sürüm: **v7.1.0** (2026-12-12) · Son push: 2026-12-18 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — son sürüm 2026-12-12, son push 2026-12-18, son commit Aralık 2026'da; 2025-10'dan bu yana hızlı ve düzenli sürüm ritmi sürüyor.

## Best practices

- **Senaryo:** Mevcut ajanına disiplinli, tekrarlanabilir bir SDLC eklemek istiyorsun → **Nasıl kullanılır:** Harness'ına uygun resmi marketplace kurulumunu yap, ardından basit bir denemede ("bir React todo listesi yap") `brainstorming`'in otomatik tetiklendiğini doğrula.
- **Senaryo:** Küçük hızlı düzeltmelerde token israfından kaçınmak → **Nasıl kullanılır:** v7.1.0'daki "daha az soru, daha hızlı küçük düzeltmeler" ayarından yararlan; önemsiz işlerde plan dokümanı istemeyip yalnızca TDD+review zincirini kullan.
- **Senaryo:** Büyük, çok dosyalı özellik → **Nasıl kullanılır:** `writing-plans` → `using-git-worktrees` → `subagent-driven-development` akışını izle; her görev için alt ajan sonrası spec+kalite review'ı iste.
- **Senaryo:** Tekrarlayan hatalar/bozuk oturum → **Nasıl kullanılır:** Ajana "figure out what went wrong with superpowers in this session" dedirtip `diagnosing-superpowers` ile kanıtlı rapor çıkar; düzeltmeyi sahnede değil, `writing-skills` ve eval ile yap.
- **Senaryo:** Kendi skill'inizi yazmak → **Nasıl kullanılır:** `writing-skills` rehberini izleyin, `superpowers-evals` ile davranış testi yazın; PR'ı tek harness'a değil, desteklenen tüm ajanlarda çalışacak şekilde hazırlayın.
- **Senaryo:** Kurumsal/gizlilik hassas ortam → **Nasıl kullanılır:** `SUPERPOWERS_DISABLE_TELEMETRY=true` (veya mevcut Claude opt-out'ları) ayarlayın ve sürümü sabitleyin.

## Alternatifler

- **[101-percent-of-astra-6.3](https://star-signal.winternai.workers.dev/repos/101-percent-of-astra-6.3/)** — Codex için 16 beceri ve ayrı bir Astra profili.
- **[agent-skills](https://star-signal.winternai.workers.dev/repos/agent-skills/)** — AI kodlama ajanları için yazılım yaşam döngüsü becerileri.
- **[ECC](https://star-signal.winternai.workers.dev/repos/ECC/)** — Ajan becerilerini, oturum belleğini ve güvenlik kontrollerini bir arada yapılandırmak isteyen ekipler için uygun.
- **[aegis](https://star-signal.winternai.workers.dev/repos/aegis/)** — kodlama ajanlarına mimari farkındalık ve kanıta dayalı "bitti" disiplini kazandıran metod paketi.
- **[skills](https://star-signal.winternai.workers.dev/repos/skills/)** — mühendislik ve iş akışları için küçük, uyarlanabilir agent skills.

## Karar özeti

- ✅ **Kullan:** Ajanla çok adımlı özellik geliştiriyorsan, TDD/plan/review disiplini bu saatler süren işlerde hata maliyetini düşürüyorsa, birden fazla harness kullanıyorsan ve token maliyetini kabul edebiliyorsan.
- ❌ **Kullanma:** Küçük tek dosya düzeltmeleri ve düşük token bütçesi olan işlerde, "en güçlü model + minimal süreç" ile hız istiyorsan, dışarıya telemetri isteği olmayan sıkı kurumsal politikalarda (ayar yapmadan) veya yeni skill katkısıyla topluluk girişimi yapmayı planlıyorsan.
