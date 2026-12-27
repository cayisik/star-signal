# P-Accept — makale taslağını kabul edilmiş çalışmalarla karşılaştıran değerlendirme aracı

**Repo:** https://github.com/mikutyan4/P-Accept · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
P-Accept varsayılan olarak hedef konferansın önceki yıl kabul ettiği on benzer makaleyi seçer. Kimlik bilgilerini çıkarıp taslağı bu çalışmaların arasına karıştırır ve sıralamadan bir kabul olasılığı tahmin eder.

## Kullanım alanları
- ICLR başvurusu öncesinde taslağı değerlendirmek.
- Deney bölümündeki eksikleri belirlemek.
- Revizyon önceliklerini ortak yazarlarla tartışmak.

## Avantajlar
- Karşılaştırma için gerçek makaleler kullanır.
- Yerel arayüz PDF ve Markdown taslaklarını açar.
- Taslak ve rapor yan yana incelenebilir.

## Dezavantajlar
- Seçilen makalelerin konuya yakınlığı sıralamayı etkiler.
- Geçmiş yılın sonuçları yeni hakem kararlarını garanti etmez.
- Yerel arayüz kullanırken bile uzak model taslağı işleyebilir.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/mikutyan4/P-Accept/commit/8ecd7b1cb04b9aebf4a5e870cc019f3dd16939e6) · Yıldız: **1842** · Fork: 112 · Açık issue/PR: 5 · Son sürüm: yok
- Değerlendirme (2026-12-27): aktif. README v4.2’yi anlatıyor, GitHub sürümü yayımlanmamış.

## Best practices
- **Senaryo:** Ön kontrol → **Nasıl kullanılır:** Önizlemede formüllerin doğru okunduğunu kontrol edin.
- **Senaryo:** Konu uyumu → **Nasıl kullanılır:** Karşılaştırma kümesinde aynı problemi ele alan makaleleri sayın.
- **Senaryo:** Revizyon → **Nasıl kullanılır:** Rapordaki her deney eleştirisini ilgili tabloyla karşılaştırın.

## Alternatifler
- **OpenReview** — yayımlanmış hakem görüşlerini doğrudan incelemek için.
- **Semantic Scholar** — ilgili çalışmaları elle seçmek için.

## Karar özeti
- ✅ **Kullan:** Başvuru öncesinde karşılaştırmalı geri bildirimle taslağını geliştirmek istiyorsan.
- ❌ **Kullanma:** Kesin bir kabul kararı veya bağımsız uzman değerlendirmesi gerekiyorsa.
