# lintapple — AI'ın ürettiği arayüzleri tasarım kurallarına göre denetleyen UI linter'ı

**Repo:** https://github.com/gholtzap/lintapple · **Dil:** JavaScript (Node.js, ESM) · **Lisans:** MIT

## Ne işe yarar?
Çalışan web uygulamanı headless tarayıcıda (Playwright) açıp her elemanı ölçen ve `ui-policy.json`'daki tasarım kurallarına göre ihlalleri listeleyen bir linter. Bulgular kural, eleman, ölçülen değer ve önerilen düzeltmeyle gelir; exit code ile CI'a bağlanır. Fikir şu: AI'ın ürettiği özellikler çalışsa bile yanlış yazı boyutu, küçük dokunma hedefi, taşan buton gibi görsel hatalarla geliyor — lintapple bunları mekanik olarak yakalıyor.

**Kurulum notu.** [package.json](https://github.com/gholtzap/lintapple/blob/51a45863b960376aa54323d021bde0a206566e0d/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=22`. Bağımlılık bildiriminde `axe-core` ve `playwright` yer alıyor. Paketin tanımladığı betikler arasında `test`, `check`, `test:playwright` ve `build` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

## Kullanım alanları
- AI/agent'lı geliştirmede UI kalite kapısı (CI'da `lint:ui` adımı)
- Design system uyumu: izinli fontlar/boyutlar, min kontrol boyutu (15px), min boşluklar (8px), buton iç boşlukları
- Erişilebilirlik: WCAG kontrast (4.5:1 / 3:1), placeholder/hover/focus durumları (axe-core ile)
- Responsive kontrol: 390×844 ve 1440×900 viewport'larında taşma/kesilme denetimi
- Copy denetimi: yasaklı pazarlama kalıpları ("seamlessly", "game-changing" vb.)
- Playwright testlerine gömülü UI assertion (`expectUI`)

## Avantajlar
- AI çağına doğru kurgu: policy kısa bir JSON — agent okuyup uyabilir; CI'da test gibi çalışır; "screenshot review'da bir gün sonra değil, şimdi satır bazlı hata"
- Somut ve ölçülebilir çıktı: kural + eleman + ölçüm + önerilen düzeltme; JSON rapor; net exit code'lar (0/1/2)
- Layout kuralları ölçümle: stack boşluğu, buton grupları, iç boşluk, iç/dış radius uyumu, hizalama, rakam genişliği, metin taşması (data-ui-* işaretleriyle)
- Hazır entegrasyon: Playwright helper, `--ready` selektörü, mevcut buton konteynerlerini policy'den seçme (`controlContainers`)
- Doğru felsefe (AGENTS.md): "arayüzü düzelt, policy'yi gevşetme" — agent'ların kuralı delmesini engelliyor
- MIT + npm'de yayında; hızlı sürüm temposu (ilk haftada 0.1.18 → 0.1.21)

## Dezavantajlar
- Çok genç: 7 Ekim 2026'da oluşturuldu (≈1 haftalık), v0.1.x, tek geliştirici (37 commit'in tamamı), topluluk minik (8 fork, 0 watcher) — API ve policy formatı değişebilir
- Kurulum ağırlığı: Playwright runtime bağımlılığı (tarayıcı binary'leri ayrıca indirilir); CI'da ek kurulum adımı gerekir
- Layout kontrolleri markup ister: `data-ui-*` niteliklerini bileşenlere eklemek tek seferlik ama gerçek bir iş
- Sadece policy'nin kodladığını denetler: görsel hiyerarşi, estetik gibi öznel taraf kapsam dışı — "bad UI imkânsız" iddiası aspirasyonel; ölçülebilir kusurları yakalar, zevki değil
- Varsayılan policy görüşlü (yasaklı copy listesi, font listesi) — kendi design system'ine göre yeniden yazmadan false positive üretir
- Node 22+ ve JS ekosistemi şartı; framework'e özel değil, genel DOM odaklı

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **612** · Fork: **12** · Açık issue/PR: **19** · Son commit: **2026-12-22** · Son sürüm: **v0.1.23** (2026-10-16) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-22 ile aktif geliştirme var, ancak son sürüm hâlâ v0.1.23 (2026-10-16).

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/gholtzap/lintapple/commits/51a45863b960376aa54323d021bde0a206566e0d/) 2026-12-22 ile 2026-12-24 arasındaki 3 ayrı güne dağılıyor. Bunların 16 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Senaryo:** Agent'lı frontend geliştirmede kalite kapısı → **Nasıl kullanılır:** `npm install -D lintapple && npx lintapple init`; policy'yi kendi design system'ine göre doldur (fontlar, boyutlar, viewport'lar); CI'ya `npm run lint:ui` ekle; agent'a "bulguları arayüzü düzelterek çöz, policy'yi değiştirme" kuralı ver
- **Senaryo:** Mevcut Playwright test suite'ine UI denetimi → **Nasıl kullanılır:** Sayfa hazır olduktan sonra `await expectUI(page, testInfo)` ekle; bulgular testi düşürür ve JSON raporu iliştirir; iki viewport'u policy'de tut
- **Senaryo:** Kademeli benimseme → **Nasıl kullanılır:** Önce markup gerektirmeyen kontrollerle başla (font, kontrast, kontrol boyutu, ekran sınırları); olgunlaştıkça `data-ui-*` işaretlerini bileşenlere ekleyip layout kurallarını aç (stack, actions, radius, align)
- **Senaryo:** Async/SPA sayfaları → **Nasıl kullanılır:** `--ready '[data-app-ready]'` gibi bir selektör ver; sayfa gerçekten hazır olmadan ölçüm yapılmasını engelle; JSON raporu CI artefaktı olarak sakla
- **Senaryo:** Ekip iş akışı → **Nasıl kullanılır:** Policy'yi tasarımcı/design system sahibi yönetsin, agent'lar ve geliştiriciler ona uysun; kural gevşetme PR'ları görünür olsun (policy değişikliği = bilinçli karar)

**Uygulama örneği.** Aynı düğmenin normal, devre dışı ve odaklanmış durumlarını denetleyin. Uyarının hangi durumda çıktığını belgeleyin. Yalnız ekran görüntüsüne dayalı bir bulguyu klavye davranışına genellemeden önce etkileşimi elle doğrulayın.

İlgili kaynak — [bin/lintapple.ts](https://github.com/gholtzap/lintapple/blob/51a45863b960376aa54323d021bde0a206566e0d/bin/lintapple.ts).

## Alternatifler
- **axe-core / Lighthouse CI** — erişilebilirlik ve performans odaklı; tasarım sistemi kuralların yoksa önce bunlar
- **ESLint (jsx-a11y) / Stylelint** — kod seviyesinde statik denetim; render edilmiş UI'ı ölçmez ama daha hızlı ve ucuz
- **Chromatic / Percy / Playwright toHaveScreenshot** — görsel regresyon (piksel karşılaştırma); "değişti mi" sorusuna cevap verir, "kurala uygun mu"ya değil
- **Elle design review** — öznel kalite (hiyerarşi, estetik) için hâlâ gerekli; lintapple onun yerine değil, ondan önce çalışır

## Karar özeti
- ✅ **Kullan:** AI/agent'larla frontend üretiyorsan ve ölçülebilir UI kalite kapısı istiyorsan; design system kuralların JSON'da ifade edilebiliyorsa; Playwright/CI altyapın varsa; erken benimseyiciysen (v0.1.x toleransı)
- ❌ **Kullanma:** Stabil ve olgun araç şartsa; öznel tasarım kalitesi arıyorsan (bu bir kurallar linter'ı); markup'a `data-ui-*` ekleyecek vaktin yoksa; Playwright'ı CI'da kurmak istemiyorsan; policy'yi kendi sistemine göre yazmayacaksan
