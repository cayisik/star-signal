# hallmark — "AI gibi görünmeyi reddeden" tasarım skill'i: 50 tema, tarayıcıda lint, katmanlı kalite kapıları

**Repo:** https://github.com/Nutlope/hallmark · **Dil:** CSS/HTML/JS (+Python) · **Lisans:** MIT

## Ne işe yarar?
Claude Code, Codex, Cursor ve OpenCode için yazılmış bir tasarım skill'i. Sayfayı kurarken 50 materyallik katalogdan üç tema seçiyor, sayfayı "ziyaretçinin ne için geldiği" etrafında kuruyor ve sonucu **gerçek bir tarayıcıda** lint ediyor. Lint kuralları "makine üretimi gibi okunan" işaretlere karşı: her başlığın üstündeki eyebrow, tracked-caps etiketler, başlıkta tek renkli kelime, boş çerçevelerden oluşan sayfa, ekranı tutmayan hero, her sayfanın sonundaki e-posta kaydı, hiçbir yere göndermeyen "teşekkürler" formu. Son sözü temiz bağlamlı bir gözden geçirici söylüyor. Together AI yapımı.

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

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Repoyu klonlayıp yalnızca skill dosyalarını ve ihtiyacın olan temaları projeye al; 233 MB'ın tamamını ajan bağlamına verme.
- **Senaryo:** Kalite kapısı → **Nasıl kullanılır:** Floor katmanını CI'da zorunlu adım yap (kontrast/focus/reduced-motion); geçmeyen çıktı merge edilmesin.
- **Senaryo:** Marka uyumu → **Nasıl kullanılır:** Tema kataloğunu kendi renk/tipografi token'larınla daralt; lint kurallarını ekip standardına göre gevşet, körü körüne kapatma.
- **Senaryo:** Yeniden tasarım → **Nasıl kullanılır:** "audit" adımını önce çalıştır, bulguları liste olarak al, sonra tek tek düzelt; tek seferde tüm sayfayı yeniden ürettirme.
- **Senaryo:** Gözden geçirme → **Nasıl kullanılır:** Reviewer'ı temiz bağlamda çalıştır (yeni oturum), aksi halde aynı önyargıyla onaylar.

## Alternatifler
- **impeccable** — aynı problem uzayında ama komut sözlüğü (polish/bolder/critique/audit) ve 20+ ajan desteğiyle; Rust tabanlı araçları var.
- **frontend-design / anthropic-frontend-design skill** — daha genel "iyi arayüz" rehberi; tarayıcı lint'i yok.
- **web-design-guidelines** — erişilebilirlik/UX denetimi; tasarım üretimi değil denetim odaklı.
- **v0 / Lovable** — barındırılan üretim; ajan içinde çalışmaz, marka kontrolü daha az.

## Karar özeti
- ✅ **Kullan:** Ajanla landing page/pazarlama sayfası üretiyorsan ve "AI gibi görünmesin" eşiğini otomatikleştirmek istiyorsan; kontrast/erişilebilirlik kapılarını zorunlu kılmak istiyorsan.
- ❌ **Kullanma:** Tamamen özgün sanat yönetimi bekliyorsan; 233 MB'lık repoyu taşımak istemiyorsan; sürümlü/sabit kurulum ve uzun vadeli bakım sözleşmesi arıyorsan.
