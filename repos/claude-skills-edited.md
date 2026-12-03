# claude-skills-edited — 59 açık Claude Code becerisinin kısaltılmış, kredilendirilmiş tek seferlik kopyası

**Repo:** https://github.com/hsynozdamar-byte/claude-skills-edited · **Dil:** Markdown (SKILL.md + TS/TSX betikleri) · **Lisans:** Karma — beceri başına MIT (55) ve Apache-2.0 (2)

> Not: Kök `LICENSE` bir SPDX lisansı değil, kural notu; GitHub bu yüzden `NOASSERTION` gösteriyor.

## Ne işe yarar?
Addy Osmani, Anthropic, Corey Haines, Emil Kowalski, Matt Pocock, shadcn, GSAP, Vercel, ibelick ve Jakub Krehel gibi yazarların yayımladığı 59 beceriyi tek klonda toplayan bir "düzenlenmiş kopya" arşivi. Yaptığı üç iş var: açıklamaları 200 karakterin altına indirmek (Claude Code beceri açıklamalarını sınırlı bir listede gösterdiği için), uzun MUST/NEVER listelerini somut varsayım ve karar kurallarına çevirmek, ayrıntıyı `references/` klasörüne taşımak. Ayrıca `agency-agents` personasından 6 metni Claude Code alt ajanına dönüştürmüş. Her klasörde `SOURCE.md` (orijinal repo, yazar, lisans), kökte `THIRD-PARTY-NOTICES.md` var; README orijinal yazarlara yıldız verilmesini istiyor.

## Kullanım alanları
- **Tek klonda 59 beceri:** Tasarım, pazarlama, SEO/ASO, a11y, GSAP/Lottie, shadcn, mobil ekran, kod disiplini — hepsi tek repoda.
- **Açıklama bütçesi sorunu:** Claude Code'da beceri listesi taşıyorsa, uzun açıklamaları kısaltılmış hazır sürümlerle değiştirmek.
- **Uzun becerileri sadeleştirmek:** `impeccable`, `frontend-design`, `anatomy` gibi şişkin becerilerin kısa gövdeli sürümünü başlangıç almak.
- **Kredi/lisans örneği:** Kendi beceri paketini yayımlarken `SOURCE.md` + `THIRD-PARTY-NOTICES.md` düzenini kopyalamak.
- **Alt ajan şablonu:** `reality-checker`, `minimal-change-engineer`, `ai-code-security-auditor` gibi 6 hazır rol dosyası.
- **Hızlı deneme:** Bir beceriyi beğenmeden önce 4 KB'lık kısa sürümüyle ajanın davranışına bakmak.

## Avantajlar
- **Ölçülen kısalık:** 59 `SKILL.md` toplam **335 KB**, medyan gövde **4,3 KB**; en uzun açıklama **199 karakter** (iddia edilen "200'ün altı" doğru, 59/59). Bağlama yük bindirmeyen bir set.
- **Kredi hijyeni gerçekten iyi:** 59 klasörün hepsinde `SOURCE.md` var; `THIRD-PARTY-NOTICES.md` 37 "adapted" + 22 "third-party" olarak ayrım yapıyor ve hangi dosyanın değiştiğini söylüyor. Bu disiplin, aynı becerileri kopyalayan rastgele "awesome" listelerinde nadir.
- **Kısaltma iddiası doğrulanabilir:** `frontend-design` upstream'de 9,4 KB, burada 6,4 KB (~%32 kısa). Uzun metinlerin bir kısmı `references/` altına taşınmış, ana dosyada tek satır yönlendirme kalmış.
- **Lisans bilinci:** Apache-2.0 olan iki beceride lisans metni klasörde (`frontend-design/LICENSE.txt`, `impeccable/UPSTREAM-LICENSE` + `NOTICE`); `anatomy` kendi `LICENSE`'ını taşıyor.
- **Düz markdown, kilit yok:** Model, API, hesap gerekmiyor; `cp -R` ile kuruluyor. İçeriği okumak ve kendi kurallarına göre düzenlemek kolay.
- **Alt ajanlar araç sınırıyla yazılmış:** Persona tiyatrosu çıkarılmış, kontrol listesi ve "varsayılan NEEDS WORK" gibi kapı kuralları kalmış.

## Dezavantajlar
- **Tek commit, tek katkıcı, sıfır release:** 14 Ekim 2026'da tek seferde yayımlanmış (1 commit, 0 issue, 0 PR, 0 fork). Bakım sözü yok; "arşiv" gibi davranmak gerekir.
- **Bayatlama ölçülebilir:** Kopyadaki `impeccable` **v4.5.1**, upstream 23 Kasım 2026 itibarıyla **v4.10.0**. Beş haftada 5 minor sürüm geride kalmış; aynı risk 59 becerinin hepsi için geçerli, çünkü güncelleme mekanizması yok.
- **MIT telif bildirimi eksik:** MIT, telif metninin çalışmayla birlikte taşınmasını ister. 59 klasörün yalnız 3'ünde lisans dosyası var; geri kalanı `SOURCE.md` içinde upstream'e **link** veriyor. Hobi kullanımında sorun değil, kurumsal/ticari dağıtımda hukuk ekibi bunu sorar.
- **"Daha iyi" iddiası ölçümsüz:** 37 becerinin yeniden yazıldığı söyleniyor ama diff, eval veya önce/sonra testi yok. `frontend-design` kopyasında kısaltmanın yanında upstream'de olmayan eklemeler de var — yani "kısaltıldı" kalite kanıtı değil, sadece uzunluk kanıtı.
- **Anonim sayılabilecek hesap:** 4 repo, bio yok; 25 yıldız. Kodu ve metni okumadan bir ajana yüklemek, körlemesine üçüncü taraf prompt çalıştırmak demek.
- **Betikli beceri var:** `impeccable` bir launcher (`scripts/impeccable`) ve ilk çalıştırmada indirilen bir binary taşıyor; ayrıca 31 TS + 26 TSX dosyası `app-store-screenshots` gibi becerilerde geliyor. README "çalıştırmadan önce oku" diyor, ciddiye alınmalı.
- **Format bağımlılığı:** 6 alt ajan Claude Code'un subagent formatında (`agents/*.md`, araç sınırları). pi/Hermes gibi başka harness'ta olduğu gibi çalışmaz; skill olarak da yüklenmez.
- **Türkçe değil:** README iki dilli, beceriler yalnız İngilizce; yerel üslup/talep için ayrıca dil katmanı gerekir.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **63** · Fork: **1** · Açık issue/PR: **0** · Son push: 2026-10-14 · Son sürüm: yok
- Son commit: **14 Ekim 2026** (`87bb414`, tek commit) · Yıldız: **25** · Fork: **0** · Açık issue: **0** · Son sürüm: **yok** (0 release)
- Kuruluş: 14 Ekim 2026 · ~2,4 MB (klonda 10 MB) · 1 katkıcı · 59 beceri + 6 alt ajan, 372 markdown dosyası
- Değerlendirme: **durgun / tek seferlik yayın** — içerik kalitesi iyi, güncellik garantisi yok

## Best practices
- **Senaryo:** Claude Code'da beceri listesi taşıyor → **Nasıl kullanılır:** Yalnızca açıklaması uzun olan 3-5 beceriyi buradan al; `diff <upstream>/SKILL.md skills/<ad>/SKILL.md` ile farkı gör, sadece description satırını kendi dosyana taşı. Gövdeyi olduğu gibi devralma.
- **Senaryo:** Upstream'i daha yeni olan bir beceri → **Nasıl kullanılır:** `impeccable`, `shadcn`, `gsap-*` gibi aktif repolarda önce upstream'i kur; kopyayı "kısaltılmış başlangıç metni" olarak oku, çalıştırılabilir sürüm olarak değil.
- **Senaryo:** pi / Hermes gibi Claude Code dışı harness → **Nasıl kullanılır:** `cp -R skills/<ad> ~/.agents/skills/` (frontmatter uyumlu). `agents/*.md` dosyalarını skill olarak kopyalama; içeriğini `AGENTS.md` maddesi veya komut şablonuna çevir, araç adlarını kendi harness'ına göre değiştir.
- **Senaryo:** Betikli beceri (`impeccable`, `app-store-screenshots`) → **Nasıl kullanılır:** Önce `SKILL.md` + `scripts/` altındaki launcher'ı oku; ilk çalıştırmada ağdan binary indirdiği için kapalı ağda çalıştırma; sürümü upstream tag'ine pinle.
- **Senaryo:** Ekip/kalıcı kullanım → **Nasıl kullanılır:** Bu repoyu fork'la, aldığın becerileri kendi reponda tut, upstream'i ikinci remote olarak ekle ve üç ayda bir `git log upstream -- skills/<ad>` ile kaymayı kontrol et. Aksi hâlde sessizce eskiyen bir kopyayla çalışırsın.
- **Senaryo:** Kendi beceri paketini yayımlamak → **Nasıl kullanılır:** `SOURCE.md` + `THIRD-PARTY-NOTICES.md` düzenini birebir kopyala; ama MIT için telif metnini klasöre de koy (bu reponun atladığı adım).

## Alternatifler
- **Orijinal repolar** (anthropics/skills, vercel-labs/agent-skills, shadcn-ui/ui, greensock/gsap-skills…) — güncellik ve lisans netliği öncelikliyse her zaman ilk tercih; arşivde bu derlemenin **9 upstream'i zaten ayrı analizli**: `impeccable`, `marketingskills`, `emilkowalski-skills`, `skills` (Matt Pocock), `anatomy`, `hairline`, `ECC`, `andrej-karpathy-skills`, `agent-skills`.
- **skills.sh / `npx skills add`** — beceri başına kurulum ve güncelleme akışı var; 59'unu tek klonda taşımak istemiyorsan daha temiz.
- **Kendi `SKILL.md` setin** — bu repodan 5-10 beceri seçip description'ı kısaltmak, gövdeyi kendi kurallarına göre yazmak; uzun vadede en sağlıklısı.
- **`vercel-web-design-guidelines` / `frontend-design` (yerel)** — bu iki beceri zaten makinende kurulu; derlemeden almanın ek değeri yok.

## Karar özeti
- ✅ **Kullan:** Hızlı bir "hangi beceriye ihtiyacım var" taraması yapmak, açıklaması şişkin becerilerin kısa sürümünü görmek, kredi/lisans düzeni örneği almak veya 6 alt ajan metninden ilham almak istiyorsan; tek seferlik bir okuma/aktarma kaynağı olarak.
- ❌ **Kullanma:** Üretimde sürümlü ve güncel bir beceri kaynağı arıyorsan; 59'unu birden kuracaksan; MIT telif metninin eksiksiz taşınması gereken ticari bir dağıtım yapıyorsan; `impeccable` gibi betikli becerileri okumadan çalıştıracaksan.

> İnceleme temeli: GitHub API (meta, commit, katkıcı, release, issue/PR), depo ağacı ölçümleri (59 `SKILL.md` + 372 md dosyası, frontmatter açıklama uzunlukları, gövde boyutları, lisans dosyası taraması), README/`THIRD-PARTY-NOTICES.md`/`SOURCE.md` içerikleri ve `frontend-design` ile `impeccable` için upstream dosyalarıyla yapılan diff. Beceriler kurulup çalıştırılmadı; çıktı kalitesi ve "tighter bodies" iddiasının etkisi ölçülmedi.
