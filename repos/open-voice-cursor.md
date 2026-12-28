# open-voice-cursor — Mac’te sesli komutlarla fare ve klavye kontrolü

**Repo:** https://github.com/voice-cursor/open-voice-cursor · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Sağ Command tuşunu basılı tutup istediğiniz işlemi söyleyin. Menü çubuğundaki uygulama ekran görüntüsünden hedefi bulup tıklar, metin yazar veya sayfayı kaydırır.

## Kullanım alanları
- TextEdit’te taslak yazmak.
- Uzun bir sayfayı kaydırarak özetletmek.

## Avantajlar
- Hedef uygulamaya eklenti gerekmez.
- Komutu klavyeyle de verebilirsiniz.

## Dezavantajlar
- Ekran Kaydı ve Erişilebilirlik izinleri gerekir. Yanlış hedefe tıklayabilir.
- Ekran ve komutlar seçilen sağlayıcıya, ses ise Claude seçilse bile OpenAI’a gider. API kullanımı ücret doğurabilir.

## Repo sağlığı
- Son commit: [2026-12-23](https://github.com/voice-cursor/open-voice-cursor/commit/f81054c92b487ea0d15f640ec8008b7fd4f4dabb) · Yıldız: **519** · Fork: 16 · Açık issue/PR: 6 · Son sürüm: [v0.1.0](https://github.com/voice-cursor/open-voice-cursor/releases/tag/v0.1.0) (2026-12-17)
- Değerlendirme (2026-12-28): İlk sürümden sonra geliştirme sürüyor. Hassas pencereleri kapatın.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Boş bir belgede kısa bir cümle yazdırın.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Deneme için örnek verilerle ayrı bir masaüstü hazırlayın.
- **Senaryo:** Taslak → **Nasıl kullanılır:** Gönderme adımını kendiniz yapın.

## Alternatifler
- **macOS Sesle Denetim** — yerleşik komutlar için.
- **macOS Dikte** — yalnızca metin girişi için.

## Karar özeti
- ✅ **Kullan:** Mac uygulamalarını sesle yönlendirmek ve adımları izlemek istiyorsan.
- ❌ **Kullanma:** Ekran görüntülerinin cihazdan çıkması yasaksa.
