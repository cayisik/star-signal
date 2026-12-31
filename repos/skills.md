# skills — mühendislik ve iş akışları için küçük, uyarlanabilir agent skills

**Repo:** https://github.com/mattpocock/skills · **Tür:** Agent Skills (Markdown yönergeleri; repo dili Shell) · **Lisans:** MIT

## Ne işe yarar?
Matt Pocock’un kişisel iş akışlarından derlenmiş, kodlama ajanları için beceri koleksiyonu. Gereksinimleri soru-cevapla netleştirme (grilling), proje sözlüğü oluşturma, TDD, hata ayıklama, code review, issue/PR süreçleri ve ajanlara yönelik dokümantasyon gibi işleri beceri dosyalarıyla yönlendiriyor. Kurulumdan sonra her repo için issue tracker ve doküman konumunu belirleyen bir setup akışı var; beceriler küçük ve ekipçe düzenlenebilir olacak şekilde tasarlanmış.

**Kurulum notu.** [package.json](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/package.json) içinde tanımlanan çalışma koşullarına bakın. Paketin tanımladığı betikler arasında `check-plugin-version` ve `check-frontmatter` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/mattpocock/skills/tree/558baad362af1352fb24c7998d758ba15ed8d581) GitHub tarafından listelenen 244 dosyanın 10 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `skills/` (119), `.changeset/` (56) ve `docs/` (29). `skills/` altında en sık görülen uzantıların dağılımı 77 `.md`, 38 `.yaml` ve 3 `.sh`. GitHub Actions için 4 iş akışı tanımı var. [.github/workflows/check.yml](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/.github/workflows/check.yml) ve [.github/workflows/release.yml](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Belirsiz bir talebi uygulamadan önce ayrıntılı sorularla netleştirmek
- Kullanıcı hikâyesini spec’e, sonra küçük ve sıralı ticket’lara dönüştürmek
- Test-driven development ve hata ayıklama döngüleri
- PR, code review, kod tabanı tasarımı ve mimari iyileştirme
- Proje terimlerini ve kararlarını `GLOSSARY.md`/ADR’lerde belgelemek
- Handoff, retro, eğitim ve diğer genel iş akışları

## Avantajlar
- **Grilling** yaklaşımı gereksinim belirsizliğini kod yazılmadan önce açığa çıkarmaya çalışıyor
- Skills küçük ve birleştirilebilir; tüm bir geliştirme metodolojisini zorla dayatmıyor
- Kullanıcı tarafından çağrılan komutlarla modelin otomatik kullanabildiği becerileri ayırıyor
- Claude Code, Codex, Copilot, Gemini CLI ve `npx skills` yoluyla diğer ajanlara kurulum belgeliyor
- MIT lisansı ve Markdown biçimi; becerileri incelemek, uyarlamak ve sürümlemek kolay
- Repo, **27 Ekim 2026**’da da güncellenmiş; yaygın kullanım ve aktif geliştirme sinyali var

## Dezavantajlar
- **Görüşlü iş akışı:** `/grill-me` ve `/grill-with-docs` kapsamlı soru-cevap oturumlarını teşvik ediyor; küçük/iyi tanımlı görevlerde tempo düşürebilir
- Setup bir issue tracker, triage etiketleri ve doküman düzeni seçimi istiyor; tam değer için proje başına yapılandırma gerekebilir
- Bazı beceriler issue tracker’da ticket açma/güncelleme veya dosya yazma gibi dış etkili işler tarif ediyor; yetkiler ve onaylar ayrıca sınırlandırılmalı
- 38 `SKILL.md` dosyasının bir bölümü `in-progress` veya `misc` altında; hepsini üretim kalitesinde ve eşit bakımlı varsayma
- Plugin kurulumu otomatik güncellenebilirken `skills.sh` ile kopyalanan dosyalar elle güncelleniyor; iki yöntemi aynı ajan için birlikte kurmak becerileri çoğaltabiliyor
- Beceri metinleri test/CI’nin yerini tutmaz; modelin talimatları uygulama kalitesi değişken olabilir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **354.852** · Fork: **30.043** · Açık issue/PR: **233** · Son commit: **2026-12-19** · Son sürüm: **v1.3.2** (2026-10-29) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-19 ve son push 2026-12-21; son sürüm v1.3.2 (2026-10-29) olmakla birlikte 354.852 yıldız ve 233 açık issue/PR ile yoğun trafik sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/mattpocock/skills/commits/558baad362af1352fb24c7998d758ba15ed8d581/) 2026-12-09 ile 2026-12-28 arasındaki 14 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-28 · 558baad](https://github.com/mattpocock/skills/commit/558baad362af1352fb24c7998d758ba15ed8d581) — 4 dosyada 4 satır eklenmiş, 4 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `docs/engineering/codebase-design.md` ve `docs/engineering/domain-modeling.md`.

- [2026-12-27 · a4351dd](https://github.com/mattpocock/skills/commit/a4351dd7ce7ab86cc94a183efb05abaccbae2470) — 4 dosyada 8 satır eklenmiş, 3 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `.changeset/implement-tdd-before-behaviour.md` ve `docs/engineering/implement.md`.

- [2026-12-27 · 7abba51](https://github.com/mattpocock/skills/commit/7abba51febbd2ba636a1b9198192ab673f650af2) — 2 dosyada 6 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `.changeset/ica-mermaid-strict.md` ve `skills/engineering/improve-codebase-architecture/HTML-REPORT.md`.

## Best practices
- **Belirsiz ürün fikri:** Önce `/grill-me` ile hedefi ve kararları netleştir; teknik değişiklikte `/grill-with-docs` ile glossary/ADR çıktısını incele.
- **Küçük bug fix:** Uzun grilling akışını varsayılan çalıştırmak yerine uygun debugging/TDD becerisini çağır; görev sınırını belirt.
- **Ticket/PR otomasyonu:** Setup’ta doğru tracker ve proje alanlarını tanımla; ajan dış sisteme yazmadan önce ticket içeriği ve hedefini onayla.
- **Ekip kurulumu:** `in-progress` ve `misc` becerilerini topluca yüklemek yerine gözden geçirilmiş becerileri seç; değişiklikleri projede sürümle.
- **Birden çok skill paketi:** `addyosmani/agent-skills` veya Superpowers ile birlikte kullanıyorsan iki ana yönlendiriciyi birden etkinleştirme; aynı `/plan` veya `/tdd` komutları farklı süreçlerle çakışabilir.

**Uygulama örneği.** Bir hata düzeltmesini yalnız yeniden üretim adımı, gözlenen sonuç ve beklenen sonuçla tarif edin. Seçtiğiniz beceri bu örnekten bağımsız bir test çıkarabiliyor mu bakın. Yeni süreç belge üretimini artırıyor ama hatayı gösteren test değişmiyorsa hangi adımın değer kattığını yeniden değerlendirin.

İlgili kaynak — [SCOPE.md](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/SCOPE.md).

## Alternatifler

- **[agent-skills](https://star-signal.winternai.workers.dev/repos/agent-skills/)** — AI kodlama ajanları için yazılım yaşam döngüsü becerileri.
- **[tstack](https://star-signal.winternai.workers.dev/repos/tstack/)** — Theo Browne'un her gün kullandığı ajan becerileri: PR açma, çoklu-model review ve otonom merge.
- **[superpowers](https://star-signal.winternai.workers.dev/repos/superpowers/)** — Kodlama ajanıyla gereksinimleri netleştirmek, testleri uygulamadan önce yazmak ve planı adım adım hayata geçirmek isteyen ekipler için uygun.

## Karar özeti
- ✅ **Kullan:** Gereksinimleri netleştirme ve TDD alışkanlıklarını ajan iş akışına eklemek, becerileri kendi ekibine göre uyarlamak istiyorsan.
- ❌ **Kullanma:** Her görevde kapsamlı mülakat istemiyor, sıfır yapılandırma bekliyor veya skill yönergelerini güvenilir sonuç garantisi sayıyorsan.
