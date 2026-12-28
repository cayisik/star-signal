# Webxtract — ham HTML’den makale metni ve üstveri çıkaran JavaScript kütüphanesi

**Repo:** https://github.com/taehnkim/webxtract · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Webxtract verdiğiniz HTML içinde başlığı, yazarı, tarihi ve ana metni yerel olarak belirler. Metni doğrudan kullanabilir veya Markdown olarak alabilirsiniz.

## Kullanım alanları
- Haber arşivi oluşturmak.
- Okuma listesine yazar bilgisi eklemek.
- Makaleleri Markdown notlarına dönüştürmek.

## Avantajlar
- Tarayıcıda ve Node.js içinde çalışır.
- Çalışma zamanı bağımlılığı yoktur.
- Kaynak URL ile göreli bağlantıları çözebilir.

## Dezavantajlar
- Sayfayı ayrıca indirmeniz gerekir.
- Betikleri çalıştırmadığı için sonradan yüklenen metin eksik kalabilir.
- Girdi boş olamaz ve 10 MiB sınırını aşamaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **990** · Fork: **65** · Açık issue/PR: **6** · Son commit: [2026-12-24](https://github.com/taehnkim/webxtract/commit/36afdcec9cd31b28c79ef80b6c661b3932c643bb) · Son sürüm: [v0.0.7](https://github.com/taehnkim/webxtract/releases/tag/v0.0.7) (2026-12-24) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/taehnkim/webxtract)
- Değerlendirme (2026-12-27): aktif. Kendi yayınlarınızdan örneklerle alan doğruluğunu ölçün.

## Best practices
- **Senaryo:** Dizinleme → **Nasıl kullanılır:** Ürün sayfalarını ayırmak için `isArticle` değerini kontrol edin.
- **Senaryo:** Arşiv → **Nasıl kullanılır:** Bağlantıları korumak için `extract(html, { url })` çağırın.
- **Senaryo:** Not aktarımı → **Nasıl kullanılır:** Markdown çıktısında görsellerle açıklamalarını eşleştirin.

## Alternatifler
- **Mozilla Readability** — hazır DOM üzerinden okuyucu görünümü için.
- **Playwright** — içeriği yüklemek için JavaScript çalıştırmak gerektiğinde.

## Karar özeti
- ✅ **Kullan:** Elindeki makale HTML’lerini yerel olarak metne dönüştürmek istiyorsan.
- ❌ **Kullanma:** Tek başına URL açıp dinamik sayfayı işleyecek bir araç arıyorsan.
