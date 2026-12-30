# pretrain-index — Model ön eğitimi için kaynak bağlantılı yöntem dizini

**Repo:** https://github.com/Sudhendra/pretrain-index · **Dil:** TypeScript · **Lisans:** CC0-1.0 (bilgi tabanı ve eski kod); yeni kod katkıları MIT

## Ne işe yarar?
pretrain-index, büyük modellerin ön eğitiminde kullanılan teknikleri kaynaklarıyla toplayan aranabilir bir bilgi tabanıdır. 360 teknik kaydında ayarlar, makale ile kod arasındaki farklar ve kısa deneme önerileri bulunur. Teknikler "gerektirir", "iyi çalışır" veya "çakışır" gibi ilişkilerle bağlanır. Web sitesi, dosyalar, komut satırı, API ve MCP üzerinden okunabilir; kendisi model eğitmez.

Her teknik kaydı aynı kalıpla okunur: yöntem ne yapar, hangi ayarı değiştirir, makaledeki anlatım ile koddaki uygulama nerede ayrılır ve kısa bir deneme nasıl kurulur. Kayıtların yanında 39 bütün model tarifi, 25 araştırma laboratuvarı dosyası, 14 sorun giderme rehberi ve 17 açık soru bulunur. Böylece yalnız tek bir numaraya değil, o numaranın hangi sistem içinde kullanıldığına da bakabilirsin.

Kanıt düzeyi T1'den T5'e gider. T1 tekrarlanmış kontrollü deneyi, T3 büyük modellerde kullanılmış ama ayrıca sınanmamış yöntemi, T5 ise yalnız hipotezi anlatır.

## Kullanım alanları
- Bir eğitim tekniğinin özgün makalesini bulmak.
- İki tekniğin bilinen çakışmasını kontrol etmek.
- Farklı modellerin eğitim tariflerini karşılaştırmak.
- Eğitim sorununu belirtisinden araştırmak.
- Ajana kaynaklı bir literatür dizini vermek.
- Seminerde bir yöntemin yıllar içinde hangi yöntemden türediğini göstermek.
- Tez önerisinde henüz cevaplanmamış soruları kaynaklarıyla listelemek.
- Başarısız bir deneyi baskın görüşün yanına kayıt olarak eklemek.

## Avantajlar
- **Kanıt düzeyi ayrılmış:** tekrarlanan deney, tek deney, sektörde kullanım, uygulayıcı bilgisi ve hipotez karışmıyor.
- **Kaynak yeri zorunlu:** deney sonucu için bağlantı ve tablo ya da bölüm bilgisi isteniyor.
- **Ölçek belirtilmiş:** küçük modelde işe yarayanın büyükte tersine dönebileceği görünüyor.
- **Çok erişim yolu:** Markdown, web, REST, MCP ve komut satırı var.
- **Bilgi tabanı CC0;** serbestçe yeniden kullanılabilir.
- **Olumsuz sonuç isteniyor:** proje, işe yaramayan ve geri alınan denemelerin de gönderilmesini teşvik ediyor. Yalnız başarı anlatan yazılardan daha dengeli bir arşiv oluşabilir.
- **İlişkiler sorgulanabiliyor:** 1.480 bağlantı içinde birlikte çalışan, birbirinden türeyen, gerektiren ve çakışan yöntemler ayrı türde tutuluyor.
- **Donanım bilgisi unutulmamış:** kayıtlarda hangi altyapıda kullanıldığı ve adım başına yaklaşık yük etiketlenebiliyor; makaledeki sonucu kendi bilgisayarına aynen taşımama uyarısı oluşuyor.
- **Dosyalar elle okunabilir:** Markdown biçimi sayesinde site veya API kapansa bile içeriği düz metin olarak saklayabilirsin.

## Dezavantajlar
- **İlk içerik yapay zekâ yardımıyla yazılmış:** proje hata olabileceğini söylüyor; kritik sayıyı özgün kaynaktan doğrulamalısın.
- **Bağlantının çalışması iddianın doğruluğu değildir:** otomatik denetim başlık ve adresi kontrol eder, yorumu değil.
- **100 adımlık deneme sınırlı:** bellek ve kurulum hatasını gösterir, uzun eğitim başarısını göstermez.
- **Eğitim sistemi değil:** veri, kod altyapısı ve donanım planını ayrıca kurarsın.
- **İki lisans var:** bilgi tabanı ve eski kod CC0, yeni kod katkıları MIT.
- **Kapsam hızlı eskiyebilir:** alan sürekli değişiyor.
- **T3 etiketi yanlış anlaşılabilir:** tanınmış bir laboratuvarın yöntemi kullanması, sonucu o yöntemin sağladığını kanıtlamaz. Birçok ayar aynı anda değişmiş olabilir.
- **Terimler başlangıç için ağır:** dizin, temel eğitim kavramlarını adım adım öğreten kurs değildir. Yeni başlayan kişi önce küçük bir ders kitabına ihtiyaç duyar.
- **Geniş kapsam derinliği sınırlar:** metin, ses, video, robotik ve biyoloji aynı yerde. Alan uzmanı özgün makaledeki veri ve deney koşuluna yine dönmelidir.
- **Kısa deneme yanlış güven verebilir:** 100 adım yalnız kodun çalıştığını gösterebilir. Eğitim sonunda başarı, doğrulama verisi ve toplam maliyet ayrıca ölçülmelidir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.840** · Fork: **481** · Açık issue/PR: **2** · Son commit: [2026-12-28](https://github.com/Sudhendra/pretrain-index/commit/ab901f2f8fed56422db7aa2863e53606418b7200) · Son sürüm: [v0.7.1](https://github.com/Sudhendra/pretrain-index/releases/tag/v0.7.1) (2026-12-23) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/Sudhendra/pretrain-index)
- Değerlendirme (2026-12-30): **aktif** — 19 Aralık 2026'da açıldı, 0.7.1 yayımlandı. Açık katkı sayısı düşük. README ve lisans bilgisi incelendi, bütün kayıtlar tek tek doğrulanmadı.

## Best practices
- **Senaryo:** Literatür taraması → **Nasıl kullanılır:** Önce kanıt düzeyine göre süz, sonra seçtiğin üç kaydın tablo ve bölüm atıflarını özgün makalede aç.
- **Senaryo:** Deney planı → **Nasıl kullanılır:** Tek değişken seç, bütçe ve başarı ölçüsünü önceden yaz, olumsuz sonucu da sakla.
- **Senaryo:** Ajan kullanımı → **Nasıl kullanılır:** MCP yanıtında kaynak adresi ve kanıt düzeyini zorunlu tut.
- **Senaryo:** Tekrar üretmek → **Nasıl kullanılır:** Kullandığın dizin commit'ini rapora ekle; kayıtlar sonradan değişebilir.
- **Senaryo:** Makale okuma → **Nasıl kullanılır:** Dizindeki özetten başlayıp özgün tabloda aynı sayıyı bul. Veri miktarı, model boyu ve başlangıç ayarını not etmeden iki yüzdeyi karşılaştırma.
- **Senaryo:** Çakışma kontrolü → **Nasıl kullanılır:** "Çakışır" bağlantısını kesin yasak gibi görme. Hangi ölçekte görüldüğünü oku ve kendi deneyinde kontrol grubu ayır.
- **Senaryo:** Kaynak düzeltme → **Nasıl kullanılır:** Yanlış satır bulursan kayıt adı, makale tablosu ve doğru cümleyi birlikte gönder. Yalnız "bu yanlış" demek dizini güncel tutmayı zorlaştırır.
- **Senaryo:** Ders hazırlığı → **Nasıl kullanılır:** Aynı konudan bir T1, bir T3 ve bir T5 örneği seç. Öğrencilere kanıtın neden farklı olduğunu, yöntem adından önce sordur.
- **Senaryo:** Ortak karar → **Nasıl kullanılır:** Kaydın son değişiklik tarihini ve kendi modelinin ölçeğini yaz. Farklı ekipler aynı terimi kullansa bile eski, küçük deneyin sonucunu büyük işe taşımadan önce bir sorumlu onay versin.

## Alternatifler
- **inference-optimization** — Eğitim yerine model çalıştırma hızını araştırıyorsan.
- **Zotero** — Kendi seçtiğin makaleleri not ve kaynakçayla yönetmek istiyorsan.
- **Megatron-LM** — Bilgi dizini değil, eğitim yazılımı gerekiyorsa.
- **Papers with Code arşivleri** — Makale ile yayımlanmış kod arasında genel bir başlangıç bağı arıyorsan.
- **Semantic Scholar** — Alan dışındaki makaleleri ve atıf ağını da geniş biçimde tarayacaksan.

## Karar özeti
- ✅ **Kullan:** Ön eğitim tekniklerini kaynakları ve kanıt düzeyiyle taramak istiyorsan.
- ❌ **Kullanma:** Çalışan eğitim kodu, garanti edilmiş ayar veya kaynak kontrolü gerektirmeyen yanıt arıyorsan.
