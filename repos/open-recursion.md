# open-recursion — deney sonuçlarındaki iyileşme iddialarını denetleme

**Repo:** https://github.com/DeepNeuron/open-recursion · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Open Recursion, yapay zekâ araştırmalarındaki sonuç iddialarını deney kayıtlarıyla denetlemeye çalışan açık bir girişimdir. Örnek araç, "yüzde 40 iyileşme" sözünde hangi denemelerin sayılmadığını gösterir. Zaman aşımı başarısız sayılınca sonuç değişebilir. Depoda araştırma ilkeleri, etkileşimli hesaplar ve geniş gelecek hedefleri birlikte bulunur; kendi kendini geliştiren bir zekâ sistemi değildir.

## Kullanım alanları
- Bir kıyaslama raporunda eksik denemeyi sorgulamak.
- Göreli ve mutlak artış farkını öğretmek.
- İki değerlendirmecinin kararını karşılaştırmak.
- Araştırma sonucunu izlenebilir kayıtla yayımlamak.

## Avantajlar
- **Somut örnek:** puanlama kuralını değiştirip sonucun nasıl kaydığını görürsün.
- **Tarayıcıda yerel deneme** yapılabiliyor.
- **Olumsuz sonuca yer veriyor;** belirsizlik ve itiraz ilkeleri açık.
- **Topluluk katkısı ve Apache 2.0 lisansı** var.

## Dezavantajlar
- **Büyük hedef gerçekleşmiş değil:** proje üstün zekâyı uzun vadeli ve tartışmalı amaç olarak tanımlıyor.
- **Kapsam dağınık:** felsefe, deney, yönetim ve araçlar aynı depoda; başlangıç zor.
- **Kayıt doğrulama hakikat garantisi değildir:** yanlış veya eksik kaynak dosya da düzenli saklanabilir.
- **Bazı gösterimler model çalıştırmaz:** Craftax örneğindeki eylemler rastgele veya betikli.
- **Hazır denetim standardı yok:** araştırma ekibin kuralı baştan yazmalı.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **323** · Fork: **61** · Açık issue/PR: **7** · Son commit: [2026-12-30](https://github.com/DeepNeuron/open-recursion/commit/f5574146dc0473eeeccf1494fc7fb4c251ef277f) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/DeepNeuron/open-recursion)
- Değerlendirme (2026-12-30): **aktif topluluk projesi** — 9 Aralık 2026'da açıldı, sürüm yok; çok sayıda araştırma PR'ı bekliyor. Belgeler incelendi, bütün deneyler doğrulanmadı.

## Best practices
- **Senaryo:** Rapor okumak → **Nasıl kullanılır:** Planlanan bütün denemeleri payda yaz, zaman aşımı ve hatayı gizleme.
- **Senaryo:** Karşılaştırma → **Nasıl kullanılır:** Mutlak puan artışı, göreli artış ve güven aralığını yan yana göster.
- **Senaryo:** Katkı → **Nasıl kullanılır:** Önce tek iddia ve ham veriyi seç, geniş felsefe metninden ayrı incelet.

## Alternatifler
- **MLflow** — Kendi model deneylerini düzenli kaydetmek istiyorsan.
- **DVC** — Veri ve sonuç sürümünü saklayacaksan.
- **OpenML** — Paylaşılan görev ve deney karşılaştırması arıyorsan.

## Karar özeti
- ✅ **Kullan:** Araştırma iddialarında eksik deneme ve puanlama etkisini öğretmek veya incelemek istiyorsan.
- ❌ **Kullanma:** Çalışan üstün zekâ, hazır model eğitimi veya bağlayıcı bir denetim sertifikası arıyorsan.
