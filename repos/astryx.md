# astryx — Meta'nın açık kaynak, tamamen özelleştirilebilir, ajanlara hazır React tasarım sistemi

**Repo:** https://github.com/meta/astryx · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Astryx, Meta'nın sekiz yıldır şirket içinde kullandığı (13.000+ uygulamaya yayılan) tasarım sisteminin açık kaynak beta sürümü. React 19+ ve StyleX üzerine kurulu; 150+ erişilebilir bileşeni, 7 hazır temayı, dark mode'u, şablonları ve bir CLI'ı tek paket olarak sunuyor. Önceden derlenmiş CSS'i import edip tipli React bileşenlerini kullanıyorsun; StyleX'i benimsemek ya da build plugin kurmak zorunda değilsin. CLI, `AGENTS.md`/`CLAUDE.md` dosyalarına kılavuz yazıp doküman/şablon/codemod üreterek hem geliştiricinin hem AI ajanlarının aynı referansla çalışmasını hedefliyor.

## Kullanım alanları
- React 19 tabanlı yeni SaaS, dashboard, admin panel ve iç araç arayüzleri kurmak
- Claude Code, Codex, Cursor gibi kod ajanlarına tutarlı, dokümante edilmiş bileşen seti vermek
- Marka rengini/tipografisini CSS değişkenleriyle değiştirip kurumsal görünüm oluşturmak
- Mevcut Next.js / Vite / Tailwind projesine `className` üzerinden kademeli olarak bileşen eklemek
- Tasarım sistemi olmayan ekiplerde erişilebilirlik (a11y) ve dark mode zeminini hazır almak
- `theme-neutral`, `butter`, `matcha`, `y2k` gibi hazır temalarla hızlı prototip ve sandbox denemeleri yapmak

## Avantajlar
- Kanıtlanmış geçmiş: Meta içinde 8 yıl, 13.000+ uygulama; 150+ bileşen, 7 tema, dark mode ve şablon tek sistemde
- MIT lisanslı ve ücretsiz; npm'de haftalık ~932K indirme (`@astryxdesign/core`, 15–21 Aralık 2026), 37K+ yıldız, 2.8K fork
- Stil kilidi yok: CSS önceden derli olduğu için Tailwind, CSS modules veya düz CSS ile `className` üzerinden özelleştirilebiliyor; StyleX'e geçmek şart değil
- Ajan-öncelikli tasarım: `astryx init` kılavuzu `AGENTS.md`/`CLAUDE.md`'ye yazıyor; CLI'da docs, arama, şablon, iskelet ve codemod var (ayrıca MCP sunucusu)
- Kaynağı sahiplenmek kolay: `swizzle` bir bileşenin tüm kaynağını projeye çıkarıyor; tema fork etmeden CSS custom property override'ı
- Hızlı ve şeffaf geliştirme: commit (2026-12-23), v0.7.33 sürümü (2026-12-22); 13K+ kapanmış PR ve ayrıntılı sürüm notları

## Dezavantajlar
- Beta (0.x) ve hızlı değişim: v0.7.31 → v0.7.33 üç günde çıktı; her sürümde "Know before you upgrade" davranış değişiklikleri (SelectableCard göstergesi, FileInput boyutu, Spinner rolü vb.) ve `astryx upgrade --from ... --apply` codemod'u gerekiyor
- React 19+ zorunlu; `@stylexjs/stylex` peer bağımlılık olarak kuruluyor, CLI için Node 22.13+ gerekiyor — React 18'deki mevcut projelerde yükseltme maliyeti var
- Bilinen hata: Chrome 133 (Android)'te ekrana sığmak için yön değiştiren menü/popover/select/tooltip açınca sayfa donabiliyor (v0.7.19–v0.7.32); düzeltme sürüyor
- Ajan akışı sürprizleri: `init` varsayılan olarak `CLAUDE.md` oluşturmuyor (önce dosya yoksa kılavuz yazılmıyor); bağımsız incelemeler karanlık temanın elle mod verilmeden uygulanmadığını ve bileşen sayısının kaynaklara göre tutarsız (90+/150+/153) olduğunu not etti
- PR/issue kuyruğu kalabalık: 813 açık kayıt (345 issue + 468 PR); monorepo büyük (klon ~1,5 GB) ve yüzey geniş (react-native, richtext, charts, lab)
- Tek şirket yönetiminde yol haritası: MIT olsa da yön Meta'nın; `lab`, `charts` ve `vega` gibi parçalar kararlı sürümde değil (yalnız `@canary`)

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **37045** · Fork: **2812** · Açık issue/PR: **813** (345 issue + 468 PR) · Son commit: **2026-12-23** · Son sürüm: **v0.7.33** (2026-12-22) · Son push: 2026-12-23 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — 9 Ocak 2026'da oluşturulan repo 2026-12-23 hâlâ günlük commit alıyor; son üç sürüm üç günde yayınlandı, 13K+ kapanmış PR ve tek başına 4.7K commit'li ana geliştirici var. Yoğun geliştirme aynı zamanda hızlı API değişimi demek.

## Best practices
- **Yeni React 19 projesi + ajan ağırlıklı UI:** `npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex` ve `-D @astryxdesign/cli`; `npx @astryxdesign/cli init` çalıştır, `package.json`'a `"astryx": "node node_modules/@astryxdesign/cli/clients/cli/bin/astryx.mjs"` scriptini ekle ki ajanlar CLI'ı sorunsuz çağırsın.
- **Mevcut Tailwind / CSS modules projesi:** Önceden derlenmiş CSS'i import et, temayı ThemeProvider ile ver; özelleştirmeyi `className` ve tema token'larıyla yap, StyleX'e geçmeye çalışma.
- **Tema ve marka:** 7 hazır temadan başla; renk/tipografi/radius değişikliklerini CSS custom property override'larıyla tanımla, bileşen kaynağını kopyalamadan ilerle; gerektiğinde `swizzle` ile tek bileşeni dışarı al.
- **Sürüm disiplini:** Sürümü pinle; her yükseltmede sürüm notlarındaki "Know before you upgrade" listesini oku ve `astryx upgrade --from <eski> --apply` codemod'unu çalıştır; `lab`, `charts`, `vega` ve `@canary` etiketini üretime koyma.
- **Ajan iş akışı:** Claude Code kullanıyorsan `init`'ten önce boş bir `CLAUDE.md` oluştur; ajan referansı için MCP sunucusu yerine kurulu sürüme bağlı CLI'ı (`astryx docs`, `astryx component --list`) kullan; a11y rolü değişen sürümlerden sonra testlerini yenile.
- **Bilinen hataları izle:** Chrome 133 Android donma hatası için sürüm notlarını takip et; kritik popover/menü akışlarını hedef tarayıcılarda duman testinden geçir.

## Alternatifler
- **shadcn/ui** — Kaynağı projeye kopyalanan, Tailwind merkezli sade bir set istiyorsan ve React 19 zorunluluğu ya da tema komut satırı karmaşası çekmek istemiyorsan
- **MUI (Material UI)** — Kurumsal destek, geniş ekosistem ve olgun 1.x+ API istiyorsan; React 19'la uyumlu ama Material görünümünden çıkmak daha zahmetli
- **Ant Design** — Veri yoğun admin panelleri ve hazır enterprise bileşenler (Table, Form) öncelikliyse
- **Radix UI / React Aria + Tailwind** — Erişilebilir primitifleri kendi tasarımına göre sıfırdan kurmak ve tam kontrol istiyorsan
- **Meta'nın eski yaklaşımı: StyleX'i doğrudan kullanmak** — Yalnızca stil çözümüne ihtiyacın varsa, bileşen kütüphanesi istemiyorsan

## Karar özeti
- ✅ **Kullan:** React 19'a geçebiliyorsan, ajanların UI yazacağı yeni bir uygulama kuruyorsan ya da 150+ erişilebilir bileşeni olan, MIT lisanslı, CSS değişkenleriyle kolay temalanan ve aktif geliştirilen bir tasarım sistemi arıyorsan.
- ❌ **Kullanma:** React 18 veya daha eski bir projeyi yükseltemiyorsan; API'si kırılmayan, sürüm aralığı geniş, olgun 1.x bir kütüphane şart ise; günlük sürüm akışını takip edecek bakım kapasiten yoksa veya Chrome 133 Android gibi bilinen hataların üretim bloğu oluşturabileceği bir ortamda isen.
