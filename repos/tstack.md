# tstack — Theo Browne'un her gün kullandığı ajan becerileri: PR açma, çoklu-model review ve otonom merge

**Repo:** https://github.com/t3dotgg/tstack · **Dil:** Python (yardımcı script) + Markdown beceriler · **Lisans:** MIT

## Ne işe yarar?
Claude Code ve Codex için hazırlanmış, PR yaşam döngüsünü uçtan uca yöneten bir ajan becerileri seti. `full-send` bir değişikliği kanıtlayıp, review edip, PR açıp, CI'ı bekleyip **insan olmadan merge** ediyor; `full-stop` aynısını merge'de duruyor. `council` üç farklı sağlayıcıdan modelden review alıp anlaşana kadar döngü kuruyor; `sol-loop` GPT Sol ile döngüsel review yapıyor; `file-pr`, `takeover`, `babysit-pr`, `modernize` ve `leaving-pr-comments` ise PR açma, başkasının PR'ını devralma, CI/review botlarını bekleme, eski PR'ı rebase etme ve yorum biçimlendirme işlerini yapıyor. T3 Code özellikleri varsa onları, yoksa yerel araçları kullanıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/t3dotgg/tstack/tree/b4260d887cf22bd26617cdf86847138577d46414) GitHub tarafından listelenen 17 dosyanın 2 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `skills/` (15). `skills/` altında en sık görülen uzantıların dağılımı 10 `.md` ve 4 `.yaml`.

## Kullanım alanları
- Küçük/orta değişiklikleri PR'a kadar götürüp otomatik merge etmek (dikkatli kullanımda).
- Birden çok modelden bağımsız review almak (council/sol-loop) ve anlaşmazlıkları çözmek.
- Başkasının/başka ajanın yarım bıraktığı PR'ı devralıp bitirmek.
- Eski PR'ları rebase edip hâlâ gerekli mi diye karar vermek.
- CI ve review botlarının gerçek bulgularını ayıklamak.
- Ajanın PR yorumlarını tutarlı biçimde biçimlendirmek.

## Avantajlar
- **Gerçek iş akışı:** yazarın günlük kullandığı beceriler; "PR aç → CI bekle → yorumları çöz → merge" zinciri parçalara ayrılmış ve birbirini çağırabiliyor.
- **Çoklu-model review:** `council` üç sağlayıcıdan bağımsız görüş alıyor, anlaşana kadar döngü kuruyor; `sol-loop` tek modelle pratik.
- **Devralma kültürü:** `takeover` başkasının PR'ında krediyi koruyor; `modernize` eski PR'ı yeniden değerlendiriyor.
- **Basit kurulum:** `git clone` + `cp -R skills/* ~/.claude/skills/` (Codex için `~/.codex/skills/`); MIT.
- **T3 Code uyumu:** `delegate_task` varsa çoklu-model delegasyonu, yoksa yerel araçlara düşüyor.
- **Küçük ve okunabilir:** 53 satır README, 5 commit; davranışı anlamak kolay.

## Dezavantajlar
- **Otonom merge riski:** `full-send` insan onayı olmadan merge ediyor; yanlış değerlendirme/verify eksikliği doğrudan main'e gidebilir. Üretimde korumalı dal, zorunlu CI ve insan kapısı olmadan kullanılmamalı.
- **Mini proje:** 5 commit, 1 katkıcı, sürüm yok; 7 açık issue ve 7 açık PR birikmiş, son commit 28 Ekim 2026. Uzun vadeli bakım belirsiz.
- **Test yok:** beceriler prompt/markdown; davranış kalitesi modele ve harness'a bağlı; regresyon testi yok.
- **Bağımlılıklar:** `gh` kimlik doğrulaması, `python3` (babysit-pr), council/sol-loop için farklı sağlayıcılarda subagent/anahtar; T3 Code yoksa kurulum daha zahmetli.
- **Görüşlü ve dar:** Theo'nun akışına göre; ekip kuralları, commit stili, review politikası farklıysa uyarlamak gerekir.
- **Maliyet:** çoklu-model council ve döngüsel review token maliyetini artırır; küçük değişikliklerde bile üç model çağrılabilir.
- **Güvenlik:** beceriler sizin adınıza PR açar, yorum yazar, merge eder; kötü niyetli bir istem/PR ile birleşince yetki kötüye kullanımı riski var.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **5.361** · Fork: **437** · Açık issue/PR: **30** · Son commit: **2026-12-14** · Son sürüm: **yok** · Son push: 2026-12-14 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-14; Ekim sonundaki durgunluğun ardından Aralık'ta yeniden commit gelmiş, ancak hâlâ GitHub sürümü yok.

**Geliştirme geçmişi.** [Ana dalda incelenen 11 kayıt](https://github.com/t3dotgg/tstack/commits/b4260d887cf22bd26617cdf86847138577d46414/) 2026-10-24 ile 2026-12-14 arasındaki 10 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

## Best practices
- **Senaryo:** Otonom merge → **Nasıl kullanılır:** Yalnızca düşük riskli, iyi test edilmiş repolarda; korumalı dal, zorunlu CI, `CODEOWNERS` ve en az bir insan onayı ile birlikte kullan. `full-send`i doğrudan main'de çalıştırma.
- **Senaryo:** Çoklu-model review → **Nasıl kullanılır:** `council` için üç sağlayıcıyı `CLAUDE.md`/`AGENTS.md`de tanımla; hangi modellerin hangi işlerde kullanılacağını yaz; maliyeti izle, küçük değişikliklerde `sol-loop`a düş.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `gh auth login` sonrası `cp -R tstack/skills/* ~/.claude/skills/`; Codex için `~/.codex/skills/`; bağımlı becerileri (full-send → sol-loop/file-pr/babysit-pr) birlikte kur.
- **Senaryo:** Devralma → **Nasıl kullanılır:** `takeover` öncesi PR'ın bağlamını ve yazarın kredisini koru; `modernize` ile eski PR'ı rebase et, gerekmiyorsa kapat.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Ajanın PR/merge yetkisini daralt (bot hesabı, sınırlı repo); yorumlarda gizli bilgi sızdırma riskini `leaving-pr-comments` ile sınırla; insan onayı olmadan merge etme.

**Uygulama örneği.** İnceleme tamamlandıktan sonra dala küçük bir değişiklik ekleyin. Önceki değerlendirmenin hangi sürüme ait olduğunu kontrol edin. Otomatik birleştirmeden önce son testin ve insan onayının yeni değişikliği de kapsaması gerekir.

İlgili kaynak — [skills/file-pr/SKILL.md](https://github.com/t3dotgg/tstack/blob/b4260d887cf22bd26617cdf86847138577d46414/skills/file-pr/SKILL.md).

## Alternatifler
- **Claude Code / Codex yerleşik PR yetenekleri** — resmî, daha güvenli; bu kadar otonom değil.
- **GitHub Copilot coding agent** — issue→PR otomasyonu; kendi altyapısında.
- **Cursor background agents** — arka plan ajanı; PR akışı ve council yok.
- **OpenHands / SWE-agent** — ajan yürütme; PR yaşam döngüsü becerileri ayrı.
- **Danger / GitHub Actions** — deterministik PR kontrolleri; ajana bağlı değil.
- **Kendi yazdığın skill'ler** — ekip kurallarına tam uyum; bakım sende.

## Karar özeti
- ✅ **Kullan:** Claude Code/Codex ile PR otomasyonu istiyorsan; çoklu-model review fikrini seviyorsan; düşük riskli repolarda, korumalı dallarla ve insan kapısıyla kullanacaksan; becerileri başlangıç noktası olarak uyarlayacaksan.
- ❌ **Kullanma:** Otonom merge'i üretimde denetimsiz bırakacaksan; kurumsal onay/audit gerekiyorsa; çoklu sağlayıcı anahtarı yoksa; bakımı süren bir proje arıyorsan (5 commit, 8 gündür güncelleme yok); test/regresyon güvencesi şartsa.
