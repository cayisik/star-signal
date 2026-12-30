# html-canvas — Etkileşimli HTML taslaklarını yan yana inceleme ve işaretleme aracı

**Repo:** https://github.com/tt-a1i/html-canvas · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
html-canvas, çalışan HTML taslaklarını tek panoda yan yana gösterir. Klasördeki her dosya bir sürüm olur; taslağı açıp deneyebilir, beğenebilir, reddedebilir veya belirli noktaya yorum koyabilirsin. Kodlama ajanın bu kararları dosyadan okuyup yeni sürüm hazırlar. İnceleme için tek HTML dosyası da gönderebilirsin.

## Kullanım alanları
- Üç farklı arama kutusu veya menü taslağını karşılaştırmak.
- Ekipten nokta atışı arayüz yorumu toplamak.
- Bir taslağın kısayolunu, diğerinin rengini seçtirmek.
- Ajanla sürüm sürüm prototip geliştirmek.

## Avantajlar
- **Gerçek etkileşim:** ekran resmi yerine çalışan düğme ve kaydırma inceleniyor.
- **Kaynak korunur:** kararlar ayrı dosyada, özgün HTML değişmiyor.
- **Kurulumsuz örnek:** indirilen demo internetsiz açılıyor.
- **Bağımlılıksız** ve MIT lisanslı.

## Dezavantajlar
- **Arayüz Basitleştirilmiş Çince;** Türkçe veya İngilizce arayüz bulunmuyor.
- **Dosya adı kimliktir:** ad değişince eski yorum ve karar taşınmıyor.
- **Giriş isteyen sayfalar bozulabilir:** dış dosya ve aynı kaynak depolaması sınırlı.
- **Dışa aktarım bütün kaynağı içerir:** gizli kodu veya yorumu yanlışlıkla paylaşabilirsin.
- **Taslak betikleri internete çıkabilir;** yalnız güvendiğin HTML'yi aç. Node.js 22+ gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **347** · Fork: **21** · Açık issue/PR: **1** · Son commit: [2026-12-19](https://github.com/tt-a1i/html-canvas/commit/d14f248589580dd6d87e6412ae0ddb936e10ee05) · Son sürüm: yok · Son push: 2026-12-19 · Arşiv: hayır · [GitHub](https://github.com/tt-a1i/html-canvas)
- Değerlendirme (2026-12-30): **durgun** — 19 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler incelendi, pano çalıştırılmadı.

## Best practices
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Dosyaları A, B, C olarak kesin adlandır; ajandan her taslakta yalnız bir düzen kararını değiştirmesini iste.
- **Senaryo:** Yorum → **Nasıl kullanılır:** "Bunu düzelt" yerine korunacak öğeyi ve istenen değişikliği aynı notta yaz.
- **Senaryo:** Paylaşım → **Nasıl kullanılır:** Dışa aktarılan dosyada API anahtarı ve özel metin ara, sonra gönder.

## Alternatifler
- **tastelab** — İngilizce arayüz ve ajanla soru-cevaplı seçim istiyorsan.
- **Storybook** — Hazır bileşenlerin durumlarını inceleyeceksen.
- **Figma** — Kod çalışmadan ortak görsel tasarım yapacaksan.

## Karar özeti
- ✅ **Kullan:** Birkaç çalışan HTML seçeneğini yerelde karşılaştırıp ajanına net yorum vermek istiyorsan.
- ❌ **Kullanma:** Çince arayüz sorun olacaksa, gerçek uygulama oturumu gerekiyorsa veya canlı ortak düzenleme arıyorsan.
