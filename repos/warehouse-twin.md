# Warehouse Twin — Depo kayıtlarını üç boyutlu oynatan simülasyon altyapısı

**Repo:** https://github.com/crateosai/warehouse-twin · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
warehouse-twin, depodaki ürün ve araç hareketlerini 3B planda yeniden oynatan web uygulamasıdır. CSV, XLSX veya EPCIS kayıtlarını okur. Geçmişte ne olduğunu göstermeye yarar; canlı takip için ayrıca sürekli veri bağlantısı kurman gerekir.

## Kullanım alanları
- Depodaki yoğun geçişleri görmek.
- Ürünün hangi noktalardan geçtiğini incelemek.
- Raf düzeni değişikliğini tartışmak.
- Örnek veriyle dijital ikiz sunumu yapmak.

## Avantajlar
- **Tanıdık dosyalar:** CSV ve Excel ile başlanabiliyor.
- **Tahmin gizlenmiyor:** kaydı olmayan güzergâh ayrı etiketleniyor.
- **EPCIS desteği:** tedarik zincirinde kullanılan olay kayıtları okunuyor.
- **Açık lisans:** Apache-2.0 ticari uyarlamaya da izin veriyor.

## Dezavantajlar
- **Geliştirici ön izlemesi:** canlı depo operasyonuna hazır ürün gibi sunulmuyor.
- **Bütün demo verisi yapay:** gerçek depoda kazanç gösteren bir örnek yok.
- **Tahmini yol kanıt değildir:** çalışanın veya aracın gerçekten nereden geçtiğini kanıtlamaz.
- **Canlı takip bağlantısı hazır değil:** okuyucu, araç veya depo sisteminden akışı sen sağlarsın.
- **Ekran kartı gerekir:** WebGL 2 bulunmayan eski cihazda çalışmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **161** · Fork: **37** · Açık issue/PR: **1** · Son commit: [2026-12-18](https://github.com/crateosai/warehouse-twin/commit/a1ead1f3d9bf1d86a2775005a76aabee40bd2d85) · Son sürüm: [v0.1.3](https://github.com/crateosai/warehouse-twin/releases/tag/v0.1.3) (2026-12-16) · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/crateosai/warehouse-twin)
- Değerlendirme (2026-12-30): **etkin** — v0.1.3 yayımlanmış, son değişiklik 18 Aralık 2026'da. Belgeler incelendi, gerçek veriyle çalıştırılmadı.

## Best practices
- **Senaryo:** Veri denemesi → **Nasıl kullanılır:** Bir günlük, kişisel bilgisi silinmiş CSV ile saat ve konumları karşılaştır.
- **Senaryo:** Yoğunluk → **Nasıl kullanılır:** Yalnız kayıtlı geçişleri say; tahmini yolları ayrı tut.
- **Senaryo:** Düzen kararı → **Nasıl kullanılır:** 3B görüntüyü sahadaki ölçüm ve çalışan görüşüyle doğrula.

## Alternatifler
- **FlexSim** — Gelecekteki yerleşim ve iş yükünü simüle edeceksen.
- **Grafana** — 3B plan olmadan canlı ölçü ve uyarı yeterliyse.
- **Excel ısı haritası** — Küçük depoda tek seferlik yoğunluk analizi yapacaksan.

## Karar özeti
- ✅ **Kullan:** Hareket kayıtların var ve geçmiş akışı 3B plan üzerinde açıklamak istiyorsan.
- ❌ **Kullanma:** Hazır canlı takip, kanıtlanmış verim artışı veya kritik depo kontrolü gerekiyorsa.
