# poseidons-kiss — Klozette su sıçramasını inceleyen iki boyutlu simülasyon

**Repo:** https://github.com/noclipepe/poseidons-kiss · **Dil:** Python · **Lisans:** Yok — depoda lisans dosyası bulunmuyor

## Ne işe yarar?
Bu proje, klozette suyun sıçramasını azaltacak biçimi bilgisayarda arar. İki boyutlu simülasyonda 54 klozet kesiti ve 40 kâğıt yerleşimi, toplam 2.568 düşüşle denenmiş. En iyi sonuç iki bağlı kâğıt yaprağında çıkmış: sıçrama 150 denemenin 115'inde azalmış.

## Kullanım alanları
- Basit akışkan simülasyonunu öğrenmek.
- Tasarım adaylarını otomatik taramak.
- Deney sonucunu eleştirel okumak.
- Yapılacak fiziksel deneye başlangıç fikri bulmak.

## Avantajlar
- **Sayılar açık:** deneme sayısı ve başarısız sonuçlar paylaşılmış.
- **Tek yaprak öyküsü abartılmıyor:** 150'de 76 sonuç yazı turaya yakın diye belirtiliyor.
- **Kayıtlar yeniden incelenebiliyor:** dışarıdan biri simetri hatasını aynı veriden bulmuş.
- **Sınırları yazıyor:** gerçek klozet deneyi olmadığı saklanmıyor.

## Dezavantajlar
- **Fiziksel test yok:** sonuç gerçek tuvalette aynı oranda çalışacağını kanıtlamaz.
- **Model basit:** iki boyutlu; yüzey gerilimi ve hava hesaba katılmıyor.
- **Simetri beklenen kadar tutmuyor:** 64 aynalı çiftin 8'inde yüksek sıçrama sonucu değişiyor ([#4](https://github.com/noclipepe/poseidons-kiss/issues/4)).
- **Lisans yok:** kodu yeniden dağıtma veya ürüne katma izni belirtilmemiş.
- **Tek günlük çalışma:** 20 Aralık'tan sonra değişiklik yok, dış inceleme kaydı açık (#2).

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **148** · Fork: **10** · Açık issue/PR: **8** · Son commit: [2026-12-20](https://github.com/noclipepe/poseidons-kiss/commit/9c4248d94d42259cb5ef2a7fac4f95da7d5c60f5) · Son sürüm: yok · Son push: 2026-12-20 · Arşiv: hayır · [GitHub](https://github.com/noclipepe/poseidons-kiss)
- Değerlendirme (2026-12-30): **durgun** — 20 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler ve kayıtlar incelendi, simülasyon çalıştırılmadı.

## Best practices
- **Senaryo:** Sonucu okuma → **Nasıl kullanılır:** 115/150 oranını yalnız bu simülasyon koşulları için kullan.
- **Senaryo:** Yeniden deneme → **Nasıl kullanılır:** Aynı düşüşü sol ve sağdan çalıştırıp farkı ölç.
- **Senaryo:** Fiziksel sınama → **Nasıl kullanılır:** Temiz su ve aynı ağırlıkta güvenli bir nesneyle, kamera karşısında en az 30 tekrar yap.

## Alternatifler
- **OpenFOAM** — Üç boyutlu ve daha ayrıntılı akışkan çözümü gerekiyorsa.
- **PySPH** — Parçacık tabanlı akışkan yöntemini Python ile öğrenmek istiyorsan.
- **Gerçek su deneyi** — Tek amacın hangi kâğıt düzeninin işe yaradığını görmekse.

## Karar özeti
- ✅ **Kullan:** Basit simülasyonla tasarım taramasını ve sonuç sınırlarını öğrenmek istiyorsan.
- ❌ **Kullanma:** Sağlık, ürün veya fiziksel sıçrama hakkında kanıtlanmış karar verecek veri arıyorsan.
