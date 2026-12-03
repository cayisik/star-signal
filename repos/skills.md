# skills — mühendislik ve iş akışları için küçük, uyarlanabilir agent skills

**Repo:** https://github.com/mattpocock/skills · **Tür:** Agent Skills (Markdown yönergeleri; repo dili Shell) · **Lisans:** MIT

## Ne işe yarar?
Matt Pocock’un kişisel iş akışlarından derlenmiş, kodlama ajanları için beceri koleksiyonu. Gereksinimleri soru-cevapla netleştirme (grilling), proje sözlüğü oluşturma, TDD, hata ayıklama, code review, issue/PR süreçleri ve ajanlara yönelik dokümantasyon gibi işleri beceri dosyalarıyla yönlendiriyor. Kurulumdan sonra her repo için issue tracker ve doküman konumunu belirleyen bir setup akışı var; beceriler küçük ve ekipçe düzenlenebilir olacak şekilde tasarlanmış.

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
- **Canlı (2026-12-03):** Yıldız: **338.163** · Fork: **28.518** · Açık issue/PR: **260** · Son push: 2026-12-03 · Son sürüm: **v1.3.2** (2026-10-29)
- Son commit: **27 Ekim 2026** · Yıldız: **304.767** · Açık issue: **201** · Son sürüm: **v1.3.1 (4 Ekim 2026)**
- Değerlendirme: **Çok aktif ve yaygın**, ancak hızlı değişiyor; issue sayısı yüksek ve becerilerin olgunluğu kategoriye göre farklı. Kullanacağın becerileri tek tek seçip sürüme sabitle.

## Best practices
- **Belirsiz ürün fikri:** Önce `/grill-me` ile hedefi ve kararları netleştir; teknik değişiklikte `/grill-with-docs` ile glossary/ADR çıktısını incele.
- **Küçük bug fix:** Uzun grilling akışını varsayılan çalıştırmak yerine uygun debugging/TDD becerisini çağır; görev sınırını belirt.
- **Ticket/PR otomasyonu:** Setup’ta doğru tracker ve proje alanlarını tanımla; ajan dış sisteme yazmadan önce ticket içeriği ve hedefini onayla.
- **Ekip kurulumu:** `in-progress` ve `misc` becerilerini topluca yüklemek yerine gözden geçirilmiş becerileri seç; değişiklikleri projede sürümle.
- **Birden çok skill paketi:** `addyosmani/agent-skills` veya Superpowers ile birlikte kullanıyorsan iki ana yönlendiriciyi birden etkinleştirme; aynı `/plan` veya `/tdd` komutları farklı süreçlerle çakışabilir.

## Alternatifler
- **addyosmani/agent-skills** — güvenlik, performans, CI/CD ve release dahil daha geniş, aşamalı yaşam döngüsü çerçevesi istiyorsan.
- **Superpowers (obra)** — daha disiplinli, uzun ve özerk kodlama akışı istiyorsan.
- **Ekip içi skill’ler** — kişisel iş akışlarını değil, kurumun zorunlu süreçlerini standartlaştıracaksan.

## Karar özeti
- ✅ **Kullan:** Gereksinimleri netleştirme ve TDD alışkanlıklarını ajan iş akışına eklemek, becerileri kendi ekibine göre uyarlamak istiyorsan.
- ❌ **Kullanma:** Her görevde kapsamlı mülakat istemiyor, sıfır yapılandırma bekliyor veya skill yönergelerini güvenilir sonuç garantisi sayıyorsan.
