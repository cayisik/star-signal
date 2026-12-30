# pretrain-index — Model ön eğitimi için kaynak bağlantılı yöntem dizini

**Repo:** https://github.com/Sudhendra/pretrain-index · **Dil:** TypeScript · **Lisans:** CC0-1.0 (bilgi tabanı ve eski kod); yeni kod katkıları MIT

## Ne işe yarar?
pretrain-index, büyük modellerin ön eğitiminde kullanılan teknikleri kaynaklarıyla toplayan aranabilir bir bilgi tabanıdır. 360 teknik kaydında ayarlar, makale ile kod arasındaki farklar ve kısa deneme önerileri bulunur. Teknikler "gerektirir", "iyi çalışır" veya "çakışır" gibi ilişkilerle bağlanır. Web sitesi, dosyalar, komut satırı, API ve MCP üzerinden okunabilir; kendisi model eğitmez.

## Kullanım alanları
- Bir eğitim tekniğinin özgün makalesini bulmak.
- İki tekniğin bilinen çakışmasını kontrol etmek.
- Farklı modellerin eğitim tariflerini karşılaştırmak.
- Eğitim sorununu belirtisinden araştırmak.
- Ajana kaynaklı bir literatür dizini vermek.

## Avantajlar
- **Kanıt düzeyi ayrılmış:** tekrarlanan deney, tek deney, sektörde kullanım, uygulayıcı bilgisi ve hipotez karışmıyor.
- **Kaynak yeri zorunlu:** deney sonucu için bağlantı ve tablo ya da bölüm bilgisi isteniyor.
- **Ölçek belirtilmiş:** küçük modelde işe yarayanın büyükte tersine dönebileceği görünüyor.
- **Çok erişim yolu:** Markdown, web, REST, MCP ve komut satırı var.
- **Bilgi tabanı CC0;** serbestçe yeniden kullanılabilir.

## Dezavantajlar
- **İlk içerik yapay zekâ yardımıyla yazılmış:** proje hata olabileceğini söylüyor; kritik sayıyı özgün kaynaktan doğrulamalısın.
- **Bağlantının çalışması iddianın doğruluğu değildir:** otomatik denetim başlık ve adresi kontrol eder, yorumu değil.
- **100 adımlık deneme sınırlı:** bellek ve kurulum hatasını gösterir, uzun eğitim başarısını göstermez.
- **Eğitim sistemi değil:** veri, kod altyapısı ve donanım planını ayrıca kurarsın.
- **İki lisans var:** bilgi tabanı ve eski kod CC0, yeni kod katkıları MIT.
- **Kapsam hızlı eskiyebilir:** alan sürekli değişiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.840** · Fork: **481** · Açık issue/PR: **2** · Son commit: [2026-12-28](https://github.com/Sudhendra/pretrain-index/commit/ab901f2f8fed56422db7aa2863e53606418b7200) · Son sürüm: [v0.7.1](https://github.com/Sudhendra/pretrain-index/releases/tag/v0.7.1) (2026-12-23) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/Sudhendra/pretrain-index)
- Değerlendirme (2026-12-30): **aktif** — 19 Aralık 2026'da açıldı, 0.7.1 yayımlandı. Açık katkı sayısı düşük. README ve lisans bilgisi incelendi, bütün kayıtlar tek tek doğrulanmadı.

## Best practices
- **Senaryo:** Literatür taraması → **Nasıl kullanılır:** Önce kanıt düzeyine göre süz, sonra seçtiğin üç kaydın tablo ve bölüm atıflarını özgün makalede aç.
- **Senaryo:** Deney planı → **Nasıl kullanılır:** Tek değişken seç, bütçe ve başarı ölçüsünü önceden yaz, olumsuz sonucu da sakla.
- **Senaryo:** Ajan kullanımı → **Nasıl kullanılır:** MCP yanıtında kaynak adresi ve kanıt düzeyini zorunlu tut.
- **Senaryo:** Tekrar üretmek → **Nasıl kullanılır:** Kullandığın dizin commit'ini rapora ekle; kayıtlar sonradan değişebilir.

## Alternatifler
- **inference-optimization** — Eğitim yerine model çalıştırma hızını araştırıyorsan.
- **Zotero** — Kendi seçtiğin makaleleri not ve kaynakçayla yönetmek istiyorsan.
- **Megatron-LM** — Bilgi dizini değil, eğitim yazılımı gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Ön eğitim tekniklerini kaynakları ve kanıt düzeyiyle taramak istiyorsan.
- ❌ **Kullanma:** Çalışan eğitim kodu, garanti edilmiş ayar veya kaynak kontrolü gerektirmeyen yanıt arıyorsan.
