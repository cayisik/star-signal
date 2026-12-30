# openaeo — Yapay zekâ yanıtlarında ürün önerilerini ve kaynaklarını denetleyen ajan becerisi

**Repo:** https://github.com/wespreadjam/openaeo · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
OpenAEO, alıcılar yapay zekâya "hangi ürünü kullanmalıyım?" diye sorduğunda ürününün önerilip önerilmediğini inceleyen bir ajan becerisidir. 20-30 gerçekçi soru hazırlar, yanıtları puanlar, yanlış fiyat ve özellikleri siteyle karşılaştırır. Rakiplerin neden önerildiğini araştırıp kanıtlı bir düzeltme listesi verir. Beceriden ayrı okunabilecek yöntem ve örnek olay belgeleri de var.

Denetim, ürünün adını yapay zekâya sorup "tanıyor mu?" demekten geniştir. Önce alıcının gerçek cümleleri bütçe, ülke, kullanım ve seçenek karşılaştırmasına göre ayrılır. Sonra yanıtta üç durum işaretlenir: marka yalnız geçmiş olabilir, kaynak gösterilmiş olabilir veya gerçekten önerilmiş olabilir. Bunları aynı puanda birleştirmek, görünürlüğü olduğundan iyi gösterebilir.

Rapor `aeo/report.md`, düzeltme taslakları ise `aeo/fixes/` altında oluşur. Taslağın yayımlanması veya bir sitenin senden söz etmesi otomatik değildir.

## Kullanım alanları
- Ürününün hangi alıcı sorularında önerildiğini görmek.
- Yapay zekânın yanlış fiyat bilgisini nereden aldığını bulmak.
- Rakibin geçtiği liste ve tartışmaları belirlemek.
- Site içi eksikleri ve metin taslaklarını çıkarmak.
- Düzeltmeden sonra aynı soruları yeniden ölçmek.
- Yeni ürünün gerçek alıcı kelimeleriyle site metni arasındaki farkı görmek.
- Kod aracını yalnız belgeler verildiğinde ajanın kurabildiğini sınamak.
- Hiç kimsenin güçlü öneri almadığı soruları yeni içerik fikri olarak ayırmak.

## Avantajlar
- **Doğru şeyi ayırıyor:** adın geçmesi, kaynak gösterilmesi ve gerçekten önerilmesi ayrı sayılıyor.
- **Markalı soru puanı şişirmiyor:** ürün adını zaten içeren sorular hesaba katılmıyor.
- **Değişkenliği gösteriyor:** önemli sorular üç kez örnekleniyor.
- **Ücretli panel gerekmez:** Python 3 ve ajan yeterli; yöntem belgeleri becerisiz de kullanılabilir.
- **MIT lisanslı.**
- **Kanıtsız başarı hikâyesi istemiyor:** yanlış bilginin geldiği sayfa, rakibin alıntılandığı kaynak ve düzeltmenin nedeni aynı işte tutuluyor.
- **Belge kitaplığı ayrı değerli:** 13 yaygın bulgu, ölçüm hataları ve ürün karşılaştırma sayfası için adımlar beceriyi kurmadan da okunabiliyor.
- **Fiyatı tek kaynaktan sanmıyor:** canlı sitedeki planı yanıtla karşılaştırıp yanlış bilginin eski listeden mi, başka sayfadan mı geldiğini araştırıyor.
- **Sonuç paylaşımı düşünülmüş:** soru tablosu, puanlama kâğıdı ve yeniden ölçme günlüğü ekip çalışmasında kullanılabiliyor.
- **Ajanın yaptığı ile senin yaptığın iş ayrı:** Claude toplamaya yardım ederken diğer motorlar için hazır soru paketi sana kalıyor. Hangi adımın otomatik olmadığını baştan görüyorsun.

## Dezavantajlar
- **"Temiz" Claude testi temiz olmayabilir:** kişisel talimat dosyanda markanın adı varsa yanıtlara sızıyor; kayıt açık ([#11](https://github.com/wespreadjam/openaeo/issues/11)).
- **Elle iş çok:** ChatGPT, Gemini, Perplexity ve Google yanıtlarını kendin kopyalarsın.
- **Küçük örnek:** 20-30 soru ve üç tekrar, bütün pazarın eğilimini kanıtlamaz.
- **Geçmiş ve grafik yok:** otomatik, sürekli izleme Jam'in ayrı hizmetinde.
- **Raporda reklam var:** sonunda beceriyi Jam'in yaptığını söyleyen, reklam olarak etiketlenmiş not çıkıyor.
- **Bakım yavaş:** ana dal 1 Aralık'tan beri değişmemiş, düzeltmeler PR olarak bekliyor.
- **Yanıtlar kişi ve zamanla değişir:** dil, konum, sohbet geçmişi ve model güncellemesi farklı sonuç verebilir; üç örnek bile uzun dönem trend değildir.
- **Yapılan düzeltme sıralamayı garanti etmez:** başka sitelerin görüşünü, arama sonucunu veya modelin eğitimini doğrudan sen yönetemezsin.
- **Fiyat komutu dosya yoluna açılabilir:** `--pricing` için yerel yolu reddeden düzeltme PR #14'te bekliyor; güvenmediğin girdiyi komuta doğrudan aktarma.
- **Kaynak bulmak nedenini kanıtlamaz:** rakip bir listede var diye önerinin yalnız ondan geldiği söylenemez. Birkaç kaynak ve modelin ön bilgisi birlikte etkili olabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.962** · Fork: **190** · Açık issue/PR: **10** · Son commit: [2026-12-01](https://github.com/wespreadjam/openaeo/commit/c2ceed6613c58da37aea4b5e1e4df97f8fb3d659) · Son sürüm: yok · Son push: 2026-12-01 · Arşiv: hayır · [GitHub](https://github.com/wespreadjam/openaeo)
- Değerlendirme (2026-12-30): **durgun** — 29 Kasım 2026'da açıldı. Yöntem değerli, ama toplama betiğindeki sorunlar henüz kapanmamış. Belgeler incelendi, denetim yapılmadı.

## Best practices
- **Senaryo:** Güvenilir ölçüm → **Nasıl kullanılır:** Claude testinden önce kullanıcı talimat dosyanda marka adını ara; mümkünse ayrı bir temiz hesap kullan.
- **Senaryo:** Fiyat hatası → **Nasıl kullanılır:** Yanlış yanıtın kaynağını bul, önce kendi fiyat sayfanı düz metin ve güncel hâle getir.
- **Senaryo:** Ülke karşılaştırması → **Nasıl kullanılır:** Soruları aynı tut, yalnız ülkeyi değiştir ve yanıt tarihlerini yaz.
- **Senaryo:** Düzeltme sonrası → **Nasıl kullanılır:** Tek değişiklik yap, aynı soruları birkaç hafta arayla yinele; bir sıra artışını başarı sayma.
- **Senaryo:** Soru listesi → **Nasıl kullanılır:** Üç satış görüşmesi ve destek mesajından kullanıcının kendi cümlelerini al. Reklam dilinden türettiğin sorularla başlayıp talebi olduğundan büyük gösterme.
- **Senaryo:** Kaynak inceleme → **Nasıl kullanılır:** Yanıttaki bağlantıyı gerçekten aç. Modelin yazdığı adres var olabilir ama ürünle ilgili cümle orada bulunmayabilir.
- **Senaryo:** İçerik yazımı → **Nasıl kullanılır:** Ürün karşılaştırmasında rakibin güçlü yanını da yaz. Uydurma müşteri sayısı veya kendini birinci gösteren liste, kısa süre etkili olsa bile güveni düşürür.
- **Senaryo:** Rapor sunumu → **Nasıl kullanılır:** En çok üç değişikliği işin başına koy. Her birinin yanında kaynak, beklenen etki, sorumlu kişi ve yeniden ölçme tarihi bulunsun; 30 maddelik listeyi aynı anda uygulama.
- **Senaryo:** Dil farkı → **Nasıl kullanılır:** Türkçe alıcı için İngilizce soruları çevirmekle yetinme. Gerçek Türkçe arama cümlelerini ekle ve ülke adını açıkça kullan.
- **Senaryo:** Yanlış marka → **Nasıl kullanılır:** Yanıt seni başka şirketle karıştırırsa ad, kuruluş yeri, ürün türü ve resmî siteyi her profilde aynı yazıp sonucu ayrı bir kimlik sorusuyla ölç.

## Alternatifler
- **geo-check** — Sitenin botlarca okunup okunmadığını hızlı ve otomatik denetlemek istiyorsan.
- **claude-seo** — Genel arama optimizasyonu için geniş beceri paketi arıyorsan.
- **Google Search Console** — Google'daki gerçek sorgu ve tıklamaları ölçeceksen.
- **Profound** — Birden çok yapay zekâ motorunu sürekli izleyen ücretli bir panel gerekiyorsa.
- **Ahrefs** — Asıl sorun Google araması, geri bağlantılar ve sorgu miktarını izlemekse.

## Karar özeti
- ✅ **Kullan:** Yapay zekâ yanıtlarında neden önerilmediğini kanıtlarıyla incelemek için birkaç saat ayırabiliyorsan.
- ❌ **Kullanma:** Her motoru otomatik izlemek, kesin pazar payı görmek veya elle kopyalama yapmamak istiyorsan.
