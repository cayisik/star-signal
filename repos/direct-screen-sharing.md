# direct-screen-sharing — İki Mac arasında Thunderbolt üzerinden ekran paylaşımı

**Repo:** https://github.com/jaytel0/direct-screen-sharing · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Direct Screen Sharing, iki Mac'i Thunderbolt kablosuyla bağlayıp ikinci Mac'in masaüstünü birincide 5K alan olarak açar. Ekran, klavye ve fare yalnız ana Mac'e bağlı kalır. Mission Control'de kaydırarak veya Dock simgesine basarak iki bilgisayar arasında geçersin.

## Kullanım alanları
- Mac mini'yi MacBook ekranından kullanmak.
- Uzun derlemeyi ikinci Mac'te yürütmek.
- Uygulamayı iki Mac'te sınamak.
- Tek klavye ve ekranla iki Mac yönetmek.

## Avantajlar
- **Ağa bağlı değil:** görüntü doğrudan kabloyla taşınıyor.
- **Mac'in içine yerleşiyor:** ikinci masaüstü Mission Control'de duruyor.
- **Yeniden bağlanıyor:** iki Mac oturum açınca eşleşmenin sürmesi hedeflenmiş.
- **Kurulum kısa:** ana ve ikinci Mac seçilip bir kez onay veriliyor.

## Dezavantajlar
- **Kopyala ve yapıştır hatası açık:** ikinci Mac'in kendi uygulamaları arasında ana Mac'in panosu yapıştırılabiliyor ([#6](https://github.com/jaytel0/direct-screen-sharing/issues/6)).
- **Panodaki özel veri karışabilir:** ikinci Mac'te yapıştırmadan önce içeriği kontrol et.
- **Kablo doğrudan takılmalı:** monitör, hub veya dock üzerinden kurulum önerilmiyor.
- **Yalnız Apple silicon:** Intel Mac ve macOS 14 öncesi dışarıda.
- **Geniş izin ister:** ekran kaydı ve giriş denetimi verilen uygulama hassas içeriği görebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **143** · Fork: **8** · Açık issue/PR: **1** · Son commit: [2026-12-29](https://github.com/jaytel0/direct-screen-sharing/commit/2944722baf8a5d168a7445d7630ffa150cb4a223) · Son sürüm: [v0.7.0](https://github.com/jaytel0/direct-screen-sharing/releases/tag/v0.7.0) (2026-12-14) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/jaytel0/direct-screen-sharing)
- Değerlendirme (2026-12-30): **etkin** — v0.7.0 yayımlanmış, son değişiklik 29 Aralık 2026'da. Belgeler ve kayıt incelendi, iki Mac arasında kurulmadı.

## Best practices
- **Senaryo:** Bağlantı → **Nasıl kullanılır:** Thunderbolt kablosunu iki Mac'e doğrudan tak, sonra ana cihazı seç.
- **Senaryo:** Pano testi → **Nasıl kullanılır:** Her Mac'te farklı bir sözcük kopyala ve iki yönde yapıştırmayı dene.
- **Senaryo:** Günlük kullanım → **Nasıl kullanılır:** Uzaktan erişim için macOS Ekran Paylaşımı'nı yedek yol olarak açık tut.

## Alternatifler
- **macOS Ekran Paylaşımı** — Aynı ağdan ek uygulama kurmadan bağlanacaksan.
- **Universal Control** — İki Mac'in de kendi ekranı varsa ve klavye paylaşmak yeterliyse.
- **Jump Desktop** — İnternet üzerinden veya farklı sistemlerden bağlanacaksan.

## Karar özeti
- ✅ **Kullan:** Yan yana duran iki Apple silicon Mac'i tek ekran ve doğrudan kabloyla kullanacaksan.
- ❌ **Kullanma:** Uzak erişim, Intel desteği veya sorunsuz pano senin için şartsa.
