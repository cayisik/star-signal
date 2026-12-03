# Aegis — kodlama ajanlarına mimari farkındalık ve kanıta dayalı "bitti" disiplini kazandıran metod paketi

**Repo:** https://github.com/GanyuanRan/Aegis · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Aegis bir çalışma zamanı güvenlik duvarı ya da kod tarayıcısı değil; kodlama ajanının çalışma biçimini disipline eden bir "metod paketi". Ajanın kod değiştirmeden önce projenin gerçek baseline'ını (sahipler, sözleşmeler, sınırlar) okumasını, "bitti" demeden önce taze doğrulama kanıtı üretmesini ve emekliye ayrılan yolları emeklilik tetikleyicisiyle izlemesini sağlıyor. Depoda 23 ayrı `skills/*/SKILL.md`, kurulum doğrulaması için `scripts/aegis-doctor.py`, isteğe bağlı `docs/aegis/` çalışma alanı ve DSH için ince bir Cordis bundle'ı var.

## Kullanım alanları
- Uzun ve çok adımlı refactor'larda kapsam kaymasını, "hayalet kod" birikmesini ve yarım bırakılan geçişleri önlemek
- Ekip projelerinde "tamamlandı" iddiasını test/kanıt ve kalan riskle birlikte raporlamak
- Aynı disiplini Codex, Claude Code, OpenCode ve DeepSeek Harness gibi farklı host'larda taşımak
- Birleştirme öncesi bağımsız diff incelemesi, ilk-ilkeler review'u veya karar mülakatı (`Grill me ...`) yapmak
- TDD'yi yalnızca riskli işlerde devreye almak (varsayılan kapalı; `TDD Route: strict` ile açılır)
- `CONTEXT.md` / `CONTEXT-MAP.md` üzerinden proje sözlüğünü ve domain dilini korumak

## Avantajlar
- **Ölçülmüş iddia:** 20 vaka ve 120 geçerli koşuda sözleşme geçme oranı %61,67 → %93,33, güvensiz sonuç %13,33 → %0; %95 güven aralığı +15 ile +50 puan arası. Ancak bu ölçüm Aegis 2.7.6'ya ait ve bağımsız insan incelemesi değil, kol gizlenmiş teknik inceleme.
- **Somut skill seti:** `using-aegis` yönlendirmesi, `goal-framing`, `systematic-debugging`, `writing-plans`, `verification-before-completion`, `recording-architecture-decisions`, `anti-entropy-governance` gibi ayrı görevler; basit işler için fast-path iddiası.
- **Çok hostlu dağıtım:** aynı `skills/` ağacı Codex, Claude Code, OpenCode, Kimi, DSH gibi host'lara; DSH'de skill keşfi host'a bırakılıyor, paket yalnızca `aegis-method-pack` Cordis satırını ekliyor.
- **Denetlenebilir çalışma alanı:** orta/yüksek karmaşıklıkta `docs/aegis/` altında intent, checkpoint, kanıt, drift ve ADR izleri; `aegis.schema.v0`, en fazla 5 checkpoint/5 deneme geçmişi.
- **Bakım disiplini:** 100+ sürüm, `tests/` altında 378 dosya, GitHub Actions'ta boundary/OpenCode/Codex/bundle kontrolleri; `SKILL.md` boyutu 20 KB'a ulaşırsa test kırılıyor.
- **Kurumsal kullanıma uygun lisans:** MIT; doctor scripti yalnızca Python standart kütüphanesi kullanıyor.

## Dezavantajlar
- **Zorlayıcı değil:** README açıkça "authoritative GateDecision değil" diyor; araç öncesi sert bir guard yok. Ajan skill'i atlarsa hiçbir şey engellemiyor — yanlış negatif riski tamamen host'un skill eşleştirmesine bağlı.
- **Yanlış pozitif/tören riski:** host skill eşleştirmesi host kontrollü; basit bir düzeltmede bile plan/kanıt adımları tetiklenebilir. 20 KB'lık skill tavanı, kendi skill'ini yazanlar için sert bir sınır.
- **DSH'de taze kanıt yok:** host matrisi DSH için "structural install var, release-level fresh smoke yok" diyor. Açık issue #102, DSH 0.2.1-rc.2'de compaction sonrası boş bir adım açıp ajan yanıtını gömüyor (2.13.1 ve 2.14.1'de görülmüş).
- **Sürüm temposu:** yaklaşık 6 ayda 100 sürüm ve sekiz paket sürümünün birlikte senkronlanması; her güncellemede davranış değişme riski yüksek.
- **Kurulum sürtünmesi:** resmî npm kanalı yok; `git+https://...` ve `pnpm` gerekiyor. npm'deki `aegis-method-pack` üçüncü tarafa ait ve resmî değil; DSH marketplace listesinde görünmesi beklenmiyor.
- **Tek geliştirici ağırlıklı:** 294 commit ana geliştiriciye, 21 commit ikinci katkıcıya ait; otobüs faktörü düşük. Claude Code tarafında SessionStart kancası bash çalıştırıyor (v2.15.0'da Windows launcher sertleştirildi).

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **1.461** · Fork: **84** · Açık issue/PR: **2** · Son push: 2026-12-02 · Son sürüm: **v2.16.1** (2026-12-02)
- Son commit: **4 Kasım 2026** · Yıldız: **1.417** · Açık issue: **1** · Son sürüm: **v2.15.0** (4 Kasım 2026, 100+ sürüm)
- Değerlendirme: **aktif** — sürüm ve son commit aynı gün; 80 fork, 5 katkıcı, tek açık issue ve CI iş akışı var. Ancak DSH tarafında sürüm düzeyinde taze host testi henüz yok.

## Best practices
- **Senaryo:** DSH'ye kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add "git+https://github.com/GanyuanRan/Aegis.git#v2.15.0"` ile sürümü sabitle; ardından paket kökünde `python scripts/aegis-doctor.py --write-config --json` çalıştır ve `"ok": true`, `"workspaceSupport": "available"`, `"configStatus": "configured"` üçlüsünü görmeden kurulumu tamam sayma. Doctor'ı hedef proje dizininde çalıştırma.
- **Senaryo:** Gürültüyü azaltmak → **Nasıl kullanılır:** varsayılan `auto` aktivasyonu `python scripts/aegis-doctor.py activation-mode explicit` ile değiştir, host'u yeniden başlat; TDD'yi yalnızca `TDD Route: strict` veya `strict TDD` ile iste.
- **Senaryo:** Kapsamı netleştirmek → **Nasıl kullanılır:** işe `Aegis goal: ...` çerçevesiyle başla; büyük kararlarda `Grill me ...` ile tek soruluk karar mülakatı yap; birleştirme öncesi `aegis:first-principles-review` iste.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** `aegis:update` yalnızca kayıtlı host'u günceller; tüm host'lar için `--all` gerekir. Güncellemeden sonra doctor'ı yeniden çalıştır; DSH'de compaction sonrası yönlendirmenin geldiğini kontrol et.
- **Senaryo:** Kendi skill'ini yazmak → **Nasıl kullanılır:** `aegis:writing-skills` yönergesini izle, dosyayı 18 KB altında tut (20 KB'da test kırılır) ve `bash tests/e2e/run-all.sh --full --host-profile fast` ile doğrula.

## Alternatifler
- **Superpowers** — Aegis'in türediği daha genel beceri paketi; mimari/kanıt katmanı ve `docs/aegis/` çalışma alanı yok.
- **DSH'nin yerleşik skill sistemi + AGENTS.md** — kurulum ve ek paket istemeyen hafif proje kuralları; disiplini ajanın inisiyatifine bırakır.
- **Spec Kit / spec-driven geliştirme** — sıfırdan yeşil alan projelerde spec-first akış; mevcut kod tabanının baseline'ını Aegis kadar okumaz.
- **CI, lint ve testler** — gerçek yaptırım ve nesnel kapı; Aegis'in yerini tutmaz ama onu tamamlar.
- **Autoloom** — Aegis yöntemlerini masaüstü istemcide deneyimlemek için; Windows x64 alpha ve kapalı kaynak.

## Karar özeti
- ✅ **Kullan:** Uzun/riskli değişikliklerde, çok hostlu bir ekipte veya "bitti" iddiasını kanıtla ilişkilendirmek istediğinde; sürümü sabitleyip doctor ile doğrulayabiliyorsan.
- ❌ **Kullanma:** Güvenlik/uyumluluk garantisi, araç öncesi zorunlu yaptırım veya sıfır token maliyeti bekliyorsan; DSH'nin en güncel rc hattında taze host kanıtı arıyorsan.
