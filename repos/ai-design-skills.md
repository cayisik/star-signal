# ai-design-skills — AI kodlama ajanlarına Tailwind tabanlı, tek markalı landing page ve Figma tasarım kuralları öğreten hazır skill koleksiyonu

**Repo:** https://github.com/elayadesign/ai-design-skills · **Dil:** Python (doğrulama scriptleri; içerik Markdown) · **Lisans:** MIT

## Ne işe yarar?

Claude Code, Cursor, Codex, Windsurf gibi ajanların çıktısı olan web sayfaları genelde birbirine benzeyen "AI şablonu" görünümünde olur. Bu repo, ajanın kurallar dosyası olarak okuyacağı `SKILL.md` paketleri sunar: en ünlüsü `landing-page-design`, bir landing page'i baştan sona (müşteri görüşmesi soruları → sayfa bölüm sırası → kopya yazımı → Tailwind tipografi/boşluk/radius/motion sistemi) kurallara bağlar. `figma-designer` ise Figma'da gerçek değişken, text style ve auto layout ile çalışmayı dayatır. Repo bir kütüphane değil, 2 adet uzun Markdown "davranış kılavuzu" + bunları denetleyen küçük bir Python validator'dır.

## Kullanım alanları
- Sıfırdan tek teklifli landing page, waitlist veya ürün tanıtım sayfası kurdurmak (hero, bölüm sırası, CTA ve kopya iskeleti hazır gelir)
- Landing page'lerin "generic AI görünümü"nden şikayetçi ekiplerde ajanı tek tipografi, Tailwind ölçekleri ve sabit easing eğrisine zorlamak
- Figma MCP ile çalışan ajanın dosyada spacing/radius değişkenleri, iki katmanlı renk token'ı, text style ve state'li component üretmesini sağlamak
- Kendi marka değerlerini enjekte etmek: font/renk/boşluk/motion değerleri dosyanın sonundaki tek bölümde toplandığı için fork edip o bölümü değiştirmek yeterli
- Ajan çıktısını değerlendirmek: "Scope → A1-A8 → B1-B11 → checklist" yapısı bir tasarım inceleme listesi olarak kullanılabilir
- Claude.ai Projects veya Cursor `.cursor/rules` gibi terminal gerektirmeyen ortamlara tek `SKILL.md` kopyalayarak taşımak

## Avantajlar
- Tek komut kurulum: `npx skills add elayadesign/ai-design-skills` (skills CLI, Node gerekir); Claude Code, Cursor, Codex, Windsurf, Cline için ayrı yollar README'de açık
- Çok somut ve denetlenebilir kurallar: Tailwind font ölçeği, spacing tablosu, iç içe radius formülü, izin verilen tek gradyan, B7 easing eğrisi; soyut "güzel yap" tavsiyesi değil
- Bağımsız deneyde kural değerlerinin gerçekten uygulandığı görüldü: Thaki Cloud'un A/B testinde fonksiyonel kontrol grubu 10 "slop" ihlali üretirken skill kullanan ajan 0 font/başlık/ünlem hatası yaptı (design token'ları sabitliyor)
- MIT lisansı, sıfır bağımlılık, tek Markdown dosyası: güvenlik riski yok, ağ/API anahtarı istemez
- 17,8K yıldız ve skills.sh'de ~15,5K kurulum (landing-page-design ~10,3K, figma-designer ~5K) — topluluk tarafından gerçekten denenmiş
- Yeni eklenen CI + `validate_skills.py` frontmatter ve dosya yapısını test eder; `prefers-reduced-motion` ve "uydurma veri" düzeltmeleri son commit'lerde dosyaya girmiş

## Dezavantajlar
- Bağımsız kör testte modeli geçemiyor: skilldemo.ai'ın 30 Kasım 2026 testinde (Claude Sonnet 5.5) 19 karşılaştırmanın yalnız 4'ünü (%21) kazandı; "çıplak model de aynı işi yapıyor" sonucu çıktı
- Kopya üretiminde halüsinasyon riski: B8 kuralı "organic görünen" istatistik ve uydurma marka adı istiyor; bağımsız incelemeler sayfaya gerçekte olmayan `%47,2`, sahte müşteri adı ve rakam yazdığını gösterdi (sonradan "invented-facts" kontrolü eklendi ama kuralın kendisi hâlâ uydurma isim istiyor)
- Tek yazarın estetik zevki: Inter yasağı, 680px hero sınırı, zorunlu kelime-kelime tagline animasyonu ve Tailwind varsayımı her markaya uymaz; koyu glass veya 3D tarzı için dosyayı elle düzenlemek gerekir
- Geniş tetikleme: açıklama "ANY web UI" diyor, dashboard veya mevcut tasarım sistemi olan projelerde de yüklenip marka kurallarınızın üzerine yazabilir; bağlam maliyeti ~5,5K token
- Bakım sinyali zayıf: tek geliştirici (8 commit), son commit 2026-11-01, 13 açık PR birikmiş (18-19 Aralık'taki birleştirme/sync PR'ı dahil yanıtsız), release/tag yok; açık issue'ların biri spam
- README'de örnek çıktı/görsel yok; "çalışıyor" iddiası kullanıcının kendi denetimine kalıyor, kısmi uyum normal sonuç
- Kural içi çatışma: B7 "sadece transform/opacity" ile B11'in renk geçişi arasındaki çelişki #5 no.lu issue'da hâlâ açık; skills.sh 3 skill listelerken main ağacında yalnız 2 skill var (`design-to-motion` yok)

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **17.860** · Fork: **1.473** · Açık issue/PR: **16** · Son commit: **2026-11-01** · Son sürüm: **yok** · Son push: 2026-11-01 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — son commit 2026-11-01'den (2026-11-01) beri yeni commit yok, 16 açık issue/PR birikmiş ve release yayımlanmıyor.

## Best practices
- **Kurulum:** Önce `npx skills add elayadesign/ai-design-skills --list` ile hangi skill'lerin geldiğini gör, sonra yalnız ihtiyacın olanı kur (`--skill landing-page-design`); kullanılmayan `figma-designer`'ı projeye bulaştırma.
- **Markanı önce pinle:** Ajanı çalıştırmadan önce SKILL.md sonundaki değerler bölümünü fork'unda düzenle (font listesi, 680px hero sınırı, tagline animasyonu); yoksa ajan markanın fontunu sessizce değiştirir.
- **Gerçek veriyi brief'e yaz:** Sayfadaki her sayı, müşteri adı ve logo için brief'te kanıt ver; B8 "organic rakam" istediği için kanıt yoksa ajan uydurur. Çıktıyı yayına almadan önce sayıları tek tek doğrula.
- **Sadece yeni sayfada kullan:** Mevcut siteyi iyileştirmek için kardeş repo `elayadesign/redesign-skill` (`redesign-existing-projects`) kullan; buradaki skill sıfırdan kurulum için.
- **Değerlendirme listesi olarak kullan:** Üretilen HTML'i skill'in sonundaki checklist'e (headline, CTA, sayfa sırası, erişilebilirlik, motion) göre geçir; kör testte modelin kendi başına da iyi olduğu yerlerde bir kazancı olmadığını unutma, tasarım değil tutarlılık garantisi olarak gör.

## Alternatifler
- **elayadesign/redesign-skill** — var olan siteyi baştan yazmadan iyileştirmek istiyorsan (aynı yazarın kardeş repoyu)
- **Leonxlnx/taste-skill** — bu skill'in motion ve içerik gerçekçiliği fikirlerini ödünç aldığı kaynak; farklı bir estetik tat arıyorsan
- **emilkowalski/skills** — ürün içi etkileşim (hover, menü, toast) motion'ı için; bu repo yalnız showcase animasyonu kapsar
- **figma'nın resmi skill'leri (`figma-use`, `figma-generate-design`, `figma-generate-library`)** — Figma'da sadece doğru API kullanımı yetiyorsa; `figma-designer` bunların üstüne tasarım görüşü ekler
- **Düz `CLAUDE.md` / brand guide** — kendi tasarım sisteminiz hazırsa ve tek bir yazarın zevkini dayatmasını istemiyorsan

## Karar özeti
- ✅ **Kullan:** Tek kişilik ekip olarak sıfırdan sade, Tailwind tabanlı bir landing page üretiyorsan ve ajanın font/boşluk/motion değerlerini kendisinin uydurmasını istemiyorsan; MIT + tek dosya + kanıtlanmış kurulum kolaylığı yeterliyse; çıktıyı yayına almadan önce kopya ve gerçekliği sen denetleyeceksen.
- ❌ **Kullanma:** Hazır marka tasarım sisteminiz varsa veya ajanın yalnızca belirli sayfalarda tetiklenmesini istiyorsan; sayfada kullanılacak verinin kaynağı yoksa (uydurma rakam riski); kör testte modelin kendi çıktısından üstün olmasını bekliyorsan; aktif bakım, PR yanıtı ve sürüm disiplini arıyorsan.
