# ui-harness — Chrome ve yerel Mac uygulamalarını MCP üzerinden yöneten araç

**Repo:** https://github.com/browser-use/ui-harness · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
Go ile yazılan sunucu Chrome sekmelerine bağlanır. Ayrı bir macOS yardımcısı, erişilebilirlik ağacı ve ekran görüntüleri üzerinden masaüstü uygulamalarını ajana açar.

## Kullanım alanları
- Test sayfasından Notes’a örnek metin aktarmak.
- Tarayıcıdan açılan uygulama penceresini doğrulamak.
- Bir formun erişilebilirlik etiketlerini incelemek.

## Avantajlar
- Aynı MCP istemcisi iki ortamı yönetebilir.
- Mevcut Chrome oturumunu kullanabilir.
- Ekran görüntüsü öğelerin görsel bağlamını verir.

## Dezavantajlar
- Masaüstü desteği macOS’a özgüdür.
- Yardımcı uygulama ayrı derlenir.
- Erişilebilirlik ve ekran kaydı izinleri hassas içerikleri açığa çıkarabilir.
- Chrome bağlantısı uzaktan hata ayıklama izni ister.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **124** · Fork: **6** · Açık issue/PR: **5** · Son commit: [2026-12-16](https://github.com/browser-use/ui-harness/commit/fcb0b1820c876b264834bea36d5fb8b81c240ece) · Son sürüm: [v0.1.1](https://github.com/browser-use/ui-harness/releases/tag/v0.1.1) (2026-12-16) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/browser-use/ui-harness)
- Değerlendirme (2026-12-28): Aktif, erken sürüm. İzin kapsamını pilot kullanımda değerlendirin.

## Best practices
- **Senaryo:** Deneme → **Nasıl kullanılır:** Örnek verilerle ayrı bir Mac hesabı kullanın.
- **Senaryo:** Form testi → **Nasıl kullanılır:** Gönderimden önce durup alanları elle doğrulayın.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Ekran kaydı öncesinde ilgisiz pencereleri kapatın.

## Alternatifler
- **Playwright** — tekrarlanabilir web testleri için.
- **Shortcuts** — sabit Mac iş akışları için.

## Karar özeti
- ✅ **Kullan:** Kontrollü bir Mac ortamında Chrome ve masaüstü arasında geçiş gerekiyorsa.
- ❌ **Kullanma:** Geniş masaüstü izinleri veremiyorsan.
