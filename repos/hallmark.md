# hallmark — "AI gibi görünmeyi reddeden" tasarım skill'i: 50 tema, tarayıcıda lint, katmanlı kalite kapıları

**Repo:** https://github.com/Nutlope/hallmark · **Dil:** CSS/HTML/JS (+Python) · **Lisans:** MIT

## Ne işe yarar?
Claude Code, Codex, Cursor ve OpenCode için yazılmış bir tasarım skill'i. Sayfayı kurarken 50 materyallik katalogdan üç tema seçiyor, sayfayı "ziyaretçinin ne için geldiği" etrafında kuruyor ve sonucu **gerçek bir tarayıcıda** lint ediyor. Lint kuralları "makine üretimi gibi okunan" işaretlere karşı: her başlığın üstündeki eyebrow, tracked-caps etiketler, başlıkta tek renkli kelime, boş çerçevelerden oluşan sayfa, ekranı tutmayan hero, her sayfanın sonundaki e-posta kaydı, hiçbir yere göndermeyen "teşekkürler" formu. Son sözü temiz bağlamlı bir gözden geçirici söylüyor. Together AI yapımı.

**Depo yapısı.** [İncelenen sürümde](https://github.com/Nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92) GitHub tarafından listelenen 860 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `site/` (627), `skills/` (187) ve `eval/` (14). `site/` altında en sık görülen uzantıların dağılımı 215 `.css`, 182 `.webp` ve 125 `.jpg`. Test adlandırmasına uyan 4 kaynak dosyası arasında [skills/hallmark/scripts/theme.test.mjs](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/theme.test.mjs) ve [skills/hallmark/scripts/capture.test.mjs](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/capture.test.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/verify.yml](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/.github/workflows/verify.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Landing page / pazarlama sayfası üretiminde "AI slop" görünümünü elemek.
- Mevcut bir sayfayı isimle yeniden tasarlatmak veya audit ettirmek.
- Tasarım kararlarını (kontrast, focus, reduced-motion, mobil layout) otomatik kapıya bağlamak.
- Farklı ajanlarda (Claude Code, Cursor, Codex, OpenCode) aynı tasarım standardını uygulamak.
- Ekip içinde "bunu ship etmeyiz" eşiğini yazılı hale getirmek.

## Avantajlar
- **Somut ve ölçülebilir kapılar:** "daha güzel yap" demiyor; Floor katmanı kontrast, focus, reduced-motion, uydurulmuş içerik ve bozuk mobil layout'u **asla ship etmiyor**.
- **Tarayıcıda lint:** statik kural listesi değil, gerçek render üzerinden kontrol — pratikte çok daha az yanlış pozitif.
- **Tema kataloğu:** 50 materyal, tekrar eden "bootstrap görünümü"nü kırıyor; özelleştirme talebi için yol var.
- **Çok ajanlı:** aynı skill Claude Code, Codex, Cursor ve OpenCode'da çalışıyor.
- **MIT ve ücretsiz:** ticari projede kullanılabilir; usehallmark.com üzerinden deneme imkânı.
- **Hızlı benimsenmiş:** 72 bin yıldız ve 50 temalık katalog; MIT lisansı ticari kullanıma açık.

## Dezavantajlar
- **Repo ağır:** ~233 MB (tema görselleri + site). Klonlamak ve ajan bağlamına almak maliyetli.
- **Release yok:** sürüm etiketi bulunmuyor, kurulum git/klon üzerinden — sabit sürüm ve değişiklik takibi zor.
- **Zevk özneldir:** "AI tell" listesi faydalı ama daraltıcı olabilir; bilinçli bir tasarım kararı (ör. tek renkli kelime) yanlışlıkla reddedilebilir.
- **Marka bağımsız değil:** varsayılan temalar ve kurallar genel geçer; kurumsal marka sistemine uydurmak için ciddi özelleştirme gerekir.
- **43 açık issue + 57 açık PR** ve tek ekip yönetimi; uzun vadeli bakım garantisi yok.
- Ağırlıklı olarak CSS/HTML/JS — Python kısmı küçük; ajan tarafındaki mantığı okumak için skill dosyalarına bakmak gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **72.184** · Fork: **4.193** · Açık issue/PR: **100** (43 issue + 57 PR) · Son commit: **2026-11-11** · Son sürüm: **yok** · Son push: 2026-11-11 · Arşiv: hayır
- Değerlendirme (2026-12-23): **bakımda** — son commit ve son push 2026-11-11, sürüm etiketi yok; ekim sonundaki aktif temponun ardından 6 haftadır yeni commit gelmiyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/Nutlope/hallmark/commits/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/) 2026-10-30 ile 2026-11-11 arasındaki 9 ayrı güne dağılıyor. Bunların 19 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Repoyu klonlayıp yalnızca skill dosyalarını ve ihtiyacın olan temaları projeye al; 233 MB'ın tamamını ajan bağlamına verme.
- **Senaryo:** Kalite kapısı → **Nasıl kullanılır:** Floor katmanını CI'da zorunlu adım yap (kontrast/focus/reduced-motion); geçmeyen çıktı merge edilmesin.
- **Senaryo:** Marka uyumu → **Nasıl kullanılır:** Tema kataloğunu kendi renk/tipografi token'larınla daralt; lint kurallarını ekip standardına göre gevşet, körü körüne kapatma.
- **Senaryo:** Yeniden tasarım → **Nasıl kullanılır:** "audit" adımını önce çalıştır, bulguları liste olarak al, sonra tek tek düzelt; tek seferde tüm sayfayı yeniden ürettirme.
- **Senaryo:** Gözden geçirme → **Nasıl kullanılır:** Reviewer'ı temiz bağlamda çalıştır (yeni oturum), aksi halde aynı önyargıyla onaylar.

**Uygulama örneği.** Aynı brief için iki tema seçin ve gerçek uzunlukta başlık, boş durum ve hata metni ekleyin. Tasarım puanı değiştiğinde hangi kuralın sonucu etkilediğini inceleyin. Başlık kesiliyorsa özgün görünen bir tema bile kullanım koşulunu karşılamaz.

İlgili kaynak — [eval/briefs.json](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/eval/briefs.json).

## Alternatifler

- **[anti-slop](https://star-signal.winternai.workers.dev/repos/anti-slop/)** — Ajana hem arayüz hem de metin üretirken kaçınması gereken kalıpları aynı kurallar dosyasıyla göstermek için uygun.
- **[unslop](https://star-signal.winternai.workers.dev/repos/unslop/)** — Hazır şablona benzeyen bir arayüzü ürünün içeriğine ve kullanım biçimine göre yeniden düzenlemek istiyorsanız.
- **[impeccable](https://star-signal.winternai.workers.dev/repos/impeccable/)** — Var olan bir arayüzün görsel hiyerarşisini inceletmek ve sorunları ayrı komutlarla düzeltmek istiyorsanız.
- **[ai-design-skills](https://star-signal.winternai.workers.dev/repos/ai-design-skills/)** — AI kodlama ajanlarına Tailwind tabanlı, tek markalı landing page ve Figma tasarım kuralları öğreten hazır skill koleksiyonu.

## Karar özeti
- ✅ **Kullan:** Ajanla landing page/pazarlama sayfası üretiyorsan ve "AI gibi görünmesin" eşiğini otomatikleştirmek istiyorsan; kontrast/erişilebilirlik kapılarını zorunlu kılmak istiyorsan.
- ❌ **Kullanma:** Tamamen özgün sanat yönetimi bekliyorsan; 233 MB'lık repoyu taşımak istemiyorsan; sürümlü/sabit kurulum ve uzun vadeli bakım sözleşmesi arıyorsan.
