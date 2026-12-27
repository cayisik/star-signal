# astryx — Meta'nın açık kaynak, tamamen özelleştirilebilir, ajanlara hazır React tasarım sistemi

**Repo:** https://github.com/meta/astryx · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Astryx, Meta'nın sekiz yıldır şirket içinde kullandığı (13.000+ uygulamaya yayılan) tasarım sisteminin açık kaynak beta sürümü. React 19+ ve StyleX üzerine kurulu; 150+ erişilebilir bileşeni, 7 hazır temayı, dark mode'u, şablonları ve bir CLI'ı tek paket olarak sunuyor. Önceden derlenmiş CSS'i import edip tipli React bileşenlerini kullanıyorsunuz; StyleX'i benimsemek ya da build plugin kurmak zorunda değilsiniz. CLI, `AGENTS.md`/`CLAUDE.md` dosyalarına kılavuz yazıp doküman/şablon/codemod üreterek hem geliştiricinin hem AI ajanlarının aynı referansla çalışmasını hedefliyor.

## Kullanım alanları
- React 19 tabanlı yeni SaaS, dashboard, admin panel ve iç araç arayüzleri kurmak
- Claude Code, Codex, Cursor gibi kod ajanlarına tutarlı, dokümante edilmiş bileşen seti vermek
- Marka rengini/tipografisini CSS değişkenleriyle değiştirip kurumsal görünüm oluşturmak
- Mevcut Next.js / Vite / Tailwind projesine `className` üzerinden kademeli olarak bileşen eklemek
- Tasarım sistemi olmayan ekiplerde erişilebilirlik (a11y) ve dark mode zeminini hazır almak
- `theme-neutral`, `butter`, `matcha`, `y2k` gibi hazır temalarla hızlı prototip ve sandbox denemeleri yapmak

## Avantajlar
- Kanıtlanmış geçmiş: Meta içinde 8 yıl, 13.000+ uygulama; 150+ bileşen, 7 tema, dark mode ve şablon tek sistemde
- MIT lisanslı ve ücretsiz; 38.029 yıldız, 2.886 fork ile büyük topluluk ilgisi, günlük sürüm temposu (v0.7.36, 25 Aralık)
- Stil kilidi yok: CSS önceden derli olduğu için Tailwind, CSS modules veya düz CSS ile `className` üzerinden özelleştirilebiliyor; StyleX'e geçmek şart değil
- Ajan-öncelikli tasarım: `astryx init` kılavuzu `AGENTS.md`/`CLAUDE.md`'ye yazıyor; CLI'da docs, arama, şablon, iskelet ve codemod var (ayrıca MCP sunucusu)
- Kaynağı sahiplenmek kolay: `swizzle` bir bileşenin tüm kaynağını projeye çıkarıyor; tema fork etmeden CSS custom property override'ı
- Açık iç yapı: bileşenler kapatılmış üst API yerine her seviyede birleştirilebilir parçalar olarak dışa açılıyor, derinleşmek isteyen kaynağı alıyor

## Dezavantajlar
- Beta (0.x) ve hızlı değişim: v0.7.33 → v0.7.36 birkaç günde çıktı; her sürümde davranış değişiklikleri ve `astryx upgrade --from ... --apply` codemod'u gerekiyor, API kırılabilir
- React 19+ zorunlu; `@stylexjs/stylex` peer bağımlılık olarak kuruluyor, CLI için Node 22.13+ gerekiyor — React 18'deki mevcut projelerde yükseltme maliyeti var
- Açık issue sayısı yüksek: 712 açık issue ile birlikte kuyruk kalabalık; monorepo ve yüzey geniş (react-native, richtext, charts, lab)
- Ajan akışı sürprizleri: `init` varsayılan olarak `CLAUDE.md` oluşturmuyor (önce dosya yoksa kılavuz yazılmıyor); bağımsız incelemeler karanlık temanın elle mod verilmeden uygulanmadığını not etti
- Tek şirket yönetiminde yol haritası: MIT olsa da yön Meta'nın; `lab`, `charts` ve `vega` gibi parçalar kararlı sürümde değil (yalnız `@canary`), `lab` npm'de yayımlanmıyor
- Sürüm disiplini ister: pinlenmezse günlük sürümler davranış (örn. a11y rolleri, bileşen göstergeleri) değiştirebilir, testlerinizi her yükseltmede yenilemeniz gerekir

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **38029** · Fork: **2886** · Açık issue: **712** · Son commit: [2026-12-27](https://github.com/meta/astryx/commit/556c3451cd7c2abbbceb03766b959d7767701dbf) · Son sürüm: [v0.7.36](https://github.com/meta/astryx/releases/tag/v0.7.36) (2026-12-25) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/meta/astryx)
- Değerlendirme (2026-12-27): **aktif** — 9 Ocak 2026'da oluşturulan repo bugün (27 Aralık) hâlâ commit alıyor, son sürüm v0.7.36 iki gün önce çıktı; yoğun geliştirme aynı zamanda hızlı API değişimi demek.

## Best practices
- **Senaryo:** Yeni React 19 projesi + ajan ağırlıklı UI → **Nasıl kullanılır:** `npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex` ve `-D @astryxdesign/cli` kurun; `npx @astryxdesign/cli init` çalıştırın, `package.json`'a `"astryx": "node node_modules/@astryxdesign/cli/clients/cli/bin/astryx.mjs"` scriptini ekleyin ki ajanlar CLI'ı sorunsuz çağırsın
- **Senaryo:** Mevcut Tailwind / CSS modules projesi → **Nasıl kullanılır:** Önceden derlenmiş CSS'i import edin, temayı ThemeProvider ile verin; özelleştirmeyi `className` ve tema token'larıyla yapın, StyleX'e geçmeye çalışmayın
- **Senaryo:** Tema ve marka → **Nasıl kullanılır:** 7 hazır temadan başlayın; renk/tipografi/radius değişikliklerini CSS custom property override'larıyla tanımlayın, bileşen kaynağını kopyalamadan ilerleyin; gerektiğinde `swizzle` ile tek bileşeni dışarı alın
- **Senaryo:** Sürüm disiplini → **Nasıl kullanılır:** Sürümü pinleyin; her yükseltmede sürüm notlarındaki "Know before you upgrade" listesini okuyun ve `astryx upgrade --from <eski> --apply` codemod'unu çalıştırın; `lab`, `charts`, `vega` ve `@canary` etiketini üretime koymayın
- **Senaryo:** Ajan iş akışı → **Nasıl kullanılır:** Claude Code kullanıyorsanız `init`'ten önce boş bir `CLAUDE.md` oluşturun; ajan referansı için MCP sunucusu yerine kurulu sürüme bağlı CLI'ı (`astryx docs`, `astryx component --list`) kullanın; a11y rolü değişen sürümlerden sonra testlerinizi yenileyin

## Alternatifler
- **shadcn/ui** — Kaynağı projeye kopyalanan, Tailwind merkezli sade bir set istiyorsanız ve React 19 zorunluluğu ya da tema CLI karmaşası çekmek istemiyorsanız
- **MUI (Material UI)** — Kurumsal destek, geniş ekosistem ve olgun 1.x+ API istiyorsanız; React 19'la uyumlu ama Material görünümünden çıkmak daha zahmetli
- **Ant Design** — Veri yoğun admin panelleri ve hazır enterprise bileşenler (Table, Form) öncelikliyse
- **Radix UI / React Aria + Tailwind** — Erişilebilir primitifleri kendi tasarımına göre sıfırdan kurmak ve tam kontrol istiyorsanız

## Karar özeti
- ✅ **Kullan:** React 19'a geçebiliyorsanız, ajanların UI yazacağı yeni bir uygulama kuruyorsanız ya da 150+ erişilebilir bileşeni olan, MIT lisanslı, CSS değişkenleriyle kolay temalanan ve aktif geliştirilen bir tasarım sistemi arıyorsanız.
- ❌ **Kullanma:** React 18 veya daha eski bir projeyi yükseltemiyorsanız; API'si kırılmayan, sürüm aralığı geniş, olgun 1.x bir kütüphane şart ise; günlük sürüm akışını takip edecek bakım kapasiteniz yoksa.
