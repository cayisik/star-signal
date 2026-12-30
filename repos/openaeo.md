# openaeo — Yapay zekâ yanıtlarında ürün önerilerini ve kaynaklarını denetleyen ajan becerisi

**Repo:** https://github.com/wespreadjam/openaeo · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
OpenAEO, alıcılar yapay zekâya "hangi ürünü kullanmalıyım?" diye sorduğunda ürününün önerilip önerilmediğini inceleyen bir ajan becerisidir. 20-30 gerçekçi soru hazırlar, yanıtları puanlar, yanlış fiyat ve özellikleri siteyle karşılaştırır. Rakiplerin neden önerildiğini araştırıp kanıtlı bir düzeltme listesi verir. Beceriden ayrı okunabilecek yöntem ve örnek olay belgeleri de var.

## Kullanım alanları
- Ürününün hangi alıcı sorularında önerildiğini görmek.
- Yapay zekânın yanlış fiyat bilgisini nereden aldığını bulmak.
- Rakibin geçtiği liste ve tartışmaları belirlemek.
- Site içi eksikleri ve metin taslaklarını çıkarmak.
- Düzeltmeden sonra aynı soruları yeniden ölçmek.

## Avantajlar
- **Doğru şeyi ayırıyor:** adın geçmesi, kaynak gösterilmesi ve gerçekten önerilmesi ayrı sayılıyor.
- **Markalı soru puanı şişirmiyor:** ürün adını zaten içeren sorular hesaba katılmıyor.
- **Değişkenliği gösteriyor:** önemli sorular üç kez örnekleniyor.
- **Ücretli panel gerekmez:** Python 3 ve ajan yeterli; yöntem belgeleri becerisiz de kullanılabilir.
- **MIT lisanslı.**

## Dezavantajlar
- **"Temiz" Claude testi temiz olmayabilir:** kişisel talimat dosyanda markanın adı varsa yanıtlara sızıyor; kayıt açık ([#11](https://github.com/wespreadjam/openaeo/issues/11)).
- **Elle iş çok:** ChatGPT, Gemini, Perplexity ve Google yanıtlarını kendin kopyalarsın.
- **Küçük örnek:** 20-30 soru ve üç tekrar, bütün pazarın eğilimini kanıtlamaz.
- **Geçmiş ve grafik yok:** otomatik, sürekli izleme Jam'in ayrı hizmetinde.
- **Raporda reklam var:** sonunda beceriyi Jam'in yaptığını söyleyen, reklam olarak etiketlenmiş not çıkıyor.
- **Bakım yavaş:** ana dal 1 Aralık'tan beri değişmemiş, düzeltmeler PR olarak bekliyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.962** · Fork: **190** · Açık issue/PR: **10** · Son commit: [2026-12-01](https://github.com/wespreadjam/openaeo/commit/c2ceed6613c58da37aea4b5e1e4df97f8fb3d659) · Son sürüm: yok · Son push: 2026-12-01 · Arşiv: hayır · [GitHub](https://github.com/wespreadjam/openaeo)
- Değerlendirme (2026-12-30): **durgun** — 29 Kasım 2026'da açıldı. Yöntem değerli, ama toplama betiğindeki sorunlar henüz kapanmamış. Belgeler incelendi, denetim yapılmadı.

## Best practices
- **Senaryo:** Güvenilir ölçüm → **Nasıl kullanılır:** Claude testinden önce kullanıcı talimat dosyanda marka adını ara; mümkünse ayrı bir temiz hesap kullan.
- **Senaryo:** Fiyat hatası → **Nasıl kullanılır:** Yanlış yanıtın kaynağını bul, önce kendi fiyat sayfanı düz metin ve güncel hâle getir.
- **Senaryo:** Ülke karşılaştırması → **Nasıl kullanılır:** Soruları aynı tut, yalnız ülkeyi değiştir ve yanıt tarihlerini yaz.
- **Senaryo:** Düzeltme sonrası → **Nasıl kullanılır:** Tek değişiklik yap, aynı soruları birkaç hafta arayla yinele; bir sıra artışını başarı sayma.

## Alternatifler
- **geo-check** — Sitenin botlarca okunup okunmadığını hızlı ve otomatik denetlemek istiyorsan.
- **claude-seo** — Genel arama optimizasyonu için geniş beceri paketi arıyorsan.
- **Google Search Console** — Google'daki gerçek sorgu ve tıklamaları ölçeceksen.

## Karar özeti
- ✅ **Kullan:** Yapay zekâ yanıtlarında neden önerilmediğini kanıtlarıyla incelemek için birkaç saat ayırabiliyorsan.
- ❌ **Kullanma:** Her motoru otomatik izlemek, kesin pazar payı görmek veya elle kopyalama yapmamak istiyorsan.
