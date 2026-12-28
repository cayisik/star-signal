# skills (jakubkrehel) — arayüz kalitesini denetleyen, düzelten ve üreten 17 ajan becerisi

**Repo:** https://github.com/jakubkrehel/skills · **Dil:** Markdown (SKILL.md + referans dosyaları) · **Lisans:** MIT

## Ne işe yarar?
Jakub Krehel'in (jakub.kr ve Interfaces dergisi) yazdığı, ürün arayüzlerini kurala dayalı biçimde inceleyen, düzelten ve kuran bir ajan becerisi koleksiyonu. 7 `better-*` alan becerisi (erişilebilirlik, düzen, yazım, tipografi, renk, UI cila, motion) bilgi taşır; `better-interface` bunları tek sıralı raporda birleştirir; `interface-review`, `viewport-audit`, `break`, `variant`, `state-machine`, `explain-interface`, `build-design`, `afk`, `upskill` ise tek seferlik prosedürler yürütür. `npx skills add jakubkrehel/skills` ile kurulur; ayrıca Claude Code eklentisi `interfaces` (v1.26.2) ve `skills/` yolunu tanıyan OpenCode yapılandırmasıyla gelir.

## Kullanım alanları
- Bir ekranı, akışı veya tüm arayüzü erişilebilirlik, düzen, yazım, tipografi, renk, UI ve motion açısından tek raporda denetletmek (`better-interface`)
- Branch, PR veya commit edilmemiş değişikliklerin arayüze getirdiği yeni/gerileyen sorunları bulmak (`interface-review`)
- Figma dosyası veya tasarım görselinden projenin kendi token ve bileşenleriyle arayüz kurmak (`build-design`)
- Telefondan masaüstüne her genişlikte bozulmaları bulup düzeltmek ve öncesi/sonrası ekran görüntüsü kaydetmek (`viewport-audit`)
- Bir bileşeni tüm senaryo/durumlarda zorlamak, varyantlar üretmek (`break`, `state-machine`, `variant`)
- Canlı URL veya ekran görüntüsünden bir sitenin/efektin nasıl yapıldığını çözmek (`explain-interface`); oturumlardan yeni beceri/hook/otomasyon önermek (`upskill`); kullanıcı yokken iyileştirme yapmak (`afk`)

## Avantajlar
- **Ölçülü ve kanıt isteyen kurallar:** "Güzel yap" değil; kesin değerler (radius, optik hizalama, gölge, süre/easing, kontrast eşikleri) ve `path/to/file:line` kanıtı. "Evidence, not taste" kalibrasyonu zevk tartışmasını bulgu saymıyor; WCAG 2.2 ve 320px yeniden akış gibi tetikleyicileri ise pazarlıksız hata sayıyor.
- **Görev ayrımı ve el verme zinciri:** Her kural tek beceride yaşıyor; alan becerisi bilgi, fiil becerisi prosedür taşıyor. `interface-review` kapsamı ve sınıflandırmayı (Introduced/Regression/Pre-existing) sahiplenip raporu `better-interface`'e devrediyor; `better-interface` kapsamı çözemezse uydurmuyor.
- **Ciddi mühendislik disiplini:** CI'da her PR'da `scripts/lint.mjs` + `lint.test.mjs` çalışıyor; frontmatter, README satırı, kullanım anahtarları, bağlantılar, zorunlu bölümler, aynalanan metinler, ortak kontrast eşikleri, cümle uzunluğu (≤30 kelime), noktalama ve `skills/` değişince `plugin.json` sürüm artışı otomatik denetleniyor. Haftalık dependabot + otomatik merge var.
- **Çoklu istemci paketleme:** `skills` CLI, Claude Code eklentisi (`/interfaces:better-interface`), OpenCode (`opencode.json`), her beceride `agents/openai.yaml` meta verisi; tek Markdown kopyasıyla projeye gömülebiliyor.
- **Denetim çıktısı dürüst:** İnceleyemediği alanı `Not reviewed`, çalıştıramadığı kontrolü `Not verified` diye işaretliyor; `Pre-existing` bulgular kararı etkilemiyor. `viewport-audit` tarayıcı yoksa hiçbir şey kurmuyor, yalnız kaynakla kanıtlanabileni düzeltiyor.
- **Benimseme ve bakım sinyali:** 14,5 bin yıldız, 582 fork, skills.sh'te ~597 bin kurulum; son 30 günde 23 commit, 4 katkıcı.

## Dezavantajlar
- **Tek kişilik bakım riski:** 208 katkının 193'ü yazara ait; 2026-07'de açılmış genç bir repo. Yıldız ve kurulum hacmine karşılık otobüs faktörü 1; yazar ilgiyi keserse bakım durur.
- **Sürüm etiketi yok:** GitHub release/tag yok; tek sürüm sinyali `.claude-plugin/plugin.json` içindeki `version` (1.26.2) ve yalnız plugin kullanıcılarını günceller. `npx skills add` `main`'i çeker; üretimde commit SHA'sına pinlemek veya `skills/` klasörünü vendor'lamak gerekir.
- **İngilizce ve web/React varsayımı:** İçerik tamamen İngilizce; örnekler web, React ve CSS ağırlıklı. Tailwind dışı sistemlerde, native mobil veya Flutter/Android'de değer sınırlı; WCAG 2.2 eşikleri web dışına doğrudan taşınmıyor.
- **Tarayıcı ve araç bağımlılığı:** `viewport-audit` ve `explain-interface` için `agent-browser` veya projede kurulu Playwright gerekiyor; yoksa ekran görüntüsü ve çalışma zamanı doğrulaması yapılamıyor, kanıt gücü düşüyor.
- **Bağlam maliyeti ve yoğunluk:** 17 beceri + onlarca referans dosyası (özellikle `better-motion`, `viewport-audit`, `better-accessibility` ~10–15 KB SKILL.md) bir oturumda hatırı sayılır bağlam yiyor. Çıktı kalitesi hâlâ insan denetimi ve iyi bir kapsam tanımı gerektiriyor.
- **skills.sh listesi ile repo farkı:** skills.sh 25 kayıt gösteriyor (eski/yeniden adlandırılmış `teardown`, `technical-drawing`, `make-interfaces-feel-better` vb. dahil); repoda 17 SKILL.md var. 597 bin kurulum indirme sayısı; bağımsız karşılaştırmalı kalite ölçümü yok.

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **14.524** · Fork: **582** · Açık issue/PR: **6** (1 issue + 5 PR, search API) · Son commit: **2026-12-19** · Son sürüm: **yok** (plugin v1.26.2) · Son push: 2026-12-19 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — Son commit 2026-12-19; son 30 günde 23 commit, haftalık dependabot ve PR lint CI'ı çalışıyor. Açık PR'lerin 5'i birikmiş durumda; sürüm etiketi yok.

## Best practices
- **Senaryo:** Yeni ekran/akışın ilk denetimi → `npx skills add jakubkrehel/skills` sonrası `better-interface`'e kapsamı açıkça söyle (ekran, akış veya repo); tek sıralı raporu al, bulguları önem sırasına göre uygula. Değişiklik diff'i için `better-interface`'e değil `interface-review`'e yönlendir.
- **Senaryo:** PR'da arayüz regresyonu → `interface-review` (kullanıcı başlatır) ile yalnız `Introduced`/`Regression` bulgularını kapat; doğruluk, güvenlik ve performansı projenin genel code review'una bırak. `viewport-audit`'i genişlik kırılmaları için, `break`/`state-machine`'i tek bileşenin tüm durumları için ekle.
- **Senaryo:** Tasarımdan üretim → `build-design` ile Figma/görselden mevcut token ve bileşenleri kullanarak kur; sonra `better-typography`, `better-colors`, `better-ui`, `better-motion`'dan kesin değerlerle cila geç, `better-accessibility` ile WCAG 2.2 kontrolü yaptır.
- **Senaryo:** Görsel efekt/animasyon çözümleme → `explain-interface`'e canlı URL veya ekran görüntüsü ver; tarayıcı yoksa `no-browser` yolunu izlet. Çıkan tarifi projeye uyarlarken `better-motion` süre/easing değerlerini uygula.
- **Senaryo:** Proje içi sürüm sabitleme → `npx skills add` her seferinde `main`'i çektiği için `skills/` klasörünü repoya kopyala veya commit SHA'sına pinle; güncellemeleri PR olarak alıp `node scripts/lint.mjs --base origin/main` ve `node --test scripts/lint.test.mjs` ile doğrula.
- **Senaryo:** Kendi becerini bu repo formatında yazmak → `AGENTS.md` ve `scripts/lint.mjs`'i şartname olarak kullan: iki cümlelik açıcı, kalibrasyon satırı, `Before you finish` tablosu, ≤30 kelime cümle, aynalanmış metin yasağı ve sürüm artışı.

## Alternatifler
- **emilkowalski/skills** — Motion, animasyon ve "zevk" tarafı daha güçlü; geniş arayüz denetimi, erişilebilirlik/renk/düzen ve PR diff incelemesi yerine motion craft istiyorsan onu seç.
- **Vercel web-interface-guidelines** — Tek sayfalık a11y/UX kural listesi; ajan için kurulabilir prosedürler, ölçülü denetim raporu ve tarayıcı tabanlı düzeltme istemiyorsan daha hafif alternatif.
- **anthropics/skills** — Resmi, doküman/artifact ağırlıklı genel beceri seti; arayüz kalitesi değil, genel ajan yetenekleri arıyorsan onu seç.
- **mattpocock/skills** — Mühendislik iş akışı (TDD, review, PR, grilling); arayüz yerine süreç disiplini hedefliyorsan tercih et.
- **W3C WCAG 2.2 + ARIA APG** — Birincil referans; ajan katmanı ve otomatik denetim formatı değil, erişilebilirliğin kendisini kaynak olarak okumak istiyorsan kullan.
- **Kendi proje becerin + tasarım token'larınız** — Marka kurallarına bire bir uyum ve tam kontrol; kurasyon ve denetim yükünü kendin taşımaya hazırsan.

## Karar özeti
- ✅ **Kullan:** Web/React ürününde erişilebilirlik, düzen, tipografi, renk, UI ve motion denetimini tek sıralı rapora bağlamak, PR'larda arayüz regresyonu yakalamak ve tasarımdan üretime kurala dayalı bir kalite çubuğu kurmak istiyorsan. MIT olduğu için `skills/` klasörünü vendor'layıp kendi projenin token'larıyla besleyebiliyorsan; altyapısında lint/CI disiplini arayan ekiplerin beklediğini fazlasıyla karşılıyor.
- ❌ **Kullanma:** Native mobil, Flutter veya web dışı arayüzlerde; tarayıcı aracı (`agent-browser`/Playwright) kuramadığın ortamlarda görsel/motion doğrulaması bekliyorsan; sürümlü release, SLA ve çok bakımcılı bir bağımlılık şart koşuyorsan; arayüzünü değil yalnız yazılım sürecini iyileştirmek istiyorsan.
