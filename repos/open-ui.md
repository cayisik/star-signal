# Open UI — Mobil uygulamalardaki etkileşimleri gösteren video ve tasarım rehberi arşivi

**Repo:** https://github.com/21ar/open-ui · **Dil:** Python · **Lisans:** Belirtilmemiş

## Ne işe yarar?
Open UI, 500’den fazla uygulamadan 2.400’ü aşkın etkileşimi derliyor. Kayıtlar hareketi gösterirken DESIGN.md dosyaları aynı davranışı kendi bileşenlerinize uyarlamanıza yardımcı oluyor.

## Kullanım alanları
- Kaydırmalı seçim ekranlarını karşılaştırmak.
- Bir panel açılırken hangi öğelerin sabit kaldığını incelemek.
- Tasarım incelemesinde geçişleri örnekle anlatmak.
- Kodlama ajanına hareket referansı vermek.

## Avantajlar
- Videolar ara durumları da gösterir.
- Etiketler aynı hareketi farklı uygulamalarda bulmayı kolaylaştırır.
- Uygulama dizini tek bir ürünün örneklerini toplar.
- guides/index.json ile örnek seçimi otomatikleştirilebilir.

## Dezavantajlar
- Hazır bileşen kodunu ayrıca yazmanız gerekir.
- Kayıttan kesin yay parametreleri çıkarılamaz.
- Dokunma örnekleri klavye davranışını açıklamayabilir.
- GitHub bir lisans göstermiyor. Kayıtları yeniden yayımlamadan önce izinleri kontrol edin.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **5.839** · Fork: **593** · Açık issue/PR: **4** · Son commit: [2026-12-24](https://github.com/21ar/open-ui/commit/9cb21bdeb84792eefdb07a08a99145890113c048) · Son sürüm: yok · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/21ar/open-ui)
- Değerlendirme (2026-12-27): aktif. Galerideki örnekleri proje gereksinimleriyle karşılaştırın.

## Best practices
- **Senaryo:** Seçici → **Nasıl kullanılır:** İki kayıtta parmak bırakıldığında seçimin ne zaman değiştiğini karşılaştırın.
- **Senaryo:** Ajanla çalışma → **Nasıl kullanılır:** AI.md dosyasını okutun ve kullanılan iki örneğin bağlantısını isteyin.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Hareketi azalt ayarı açıkken seçimin anlaşılır kaldığını doğrulayın.

## Alternatifler
- **Mobbin** — tüm ekran akışlarını incelemek için.
- **Storybook** — kendi çalışan bileşenlerinizi belgelemek için.

## Karar özeti
- ✅ **Kullan:** Bir hareketi uygulamadan önce gerçek ürünlerdeki örneklerini karşılaştırmak istiyorsan.
- ❌ **Kullanma:** Doğrudan projeye eklenebilen bir bileşen paketi arıyorsan.
