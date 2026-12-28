# poseidons-kiss — Klozette su sıçramasını inceleyen iki boyutlu simülasyon

**Repo:** https://github.com/noclipepe/poseidons-kiss · **Dil:** Python · **Lisans:** Belirtilmemiş

## Ne işe yarar?
Çalışma 54 klozet geometrisini ve 40 kâğıt düzenini toplam 2.568 sanal düşüşle inceliyor. Modelde iki bitişik yaprak, 150 denemenin 115'inde kâğıtsız duruma göre sıçrama yüksekliğini düşürüyor.

## Kullanım alanları
- Akışkan hareketini derste göstermek.
- Hazne biçimlerini karşılaştırmak.
- Kâğıt yerleşimini incelemek.
- Derleyici ayarlarının etkisini araştırmak.

## Avantajlar
- Kod ve veriler birlikte sunulur.
- Filmler aynı düşüşü yan yana gösterir.
- Dört derleyici ayarı denenmiştir.
- Topluluk incelemesi hareket varsayımını sorgular.

## Dezavantajlar
- İki boyutlu modelde hava ve yüzey gerilimi yoktur.
- Kâğıt su emmez ve yırtılmaz.
- Cismin yolu önceden belirlenir.
- Fiziksel doğrulama ve ağ yakınsama çalışması yoktur.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **144** · Fork: **10** · Açık issue/PR: **8** · Son commit: [2026-12-20](https://github.com/noclipepe/poseidons-kiss/commit/9c4248d94d42259cb5ef2a7fac4f95da7d5c60f5) · Son sürüm: yok · Son push: 2026-12-20 · Arşiv: hayır · [GitHub](https://github.com/noclipepe/poseidons-kiss)
- Değerlendirme (2026-12-28): Yakın zamanda güncellendi. Yeniden kullanım öncesinde lisansı netleştirin.

## Best practices
- **Senaryo:** Kontrol → **Nasıl kullanılır:** Aynı düşüşü kâğıtlı ve kâğıtsız karşılaştırın.
- **Senaryo:** Duyarlılık → **Nasıl kullanılır:** Tek yaprak sonucunu dört derlemede karşılaştırın.
- **Senaryo:** Dağılım → **Nasıl kullanılır:** Ortancayı ve yüksek sıçrama sayısını ayrı raporlayın.

## Alternatifler
- **OpenFOAM** — Üç boyutlu akış modeli kurmak için.
- **Fiziksel deney** — Gerçek kâğıdın ıslanmasını ölçmek için.

## Karar özeti
- ✅ **Kullan:** Model varsayımlarının sonucu nasıl etkilediğini incelemek istiyorsan.
- ❌ **Kullanma:** Gerçek ürün için doğrulanmış performans verisi gerekiyorsa.
