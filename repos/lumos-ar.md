# lumos-ar — Quest 3’te el hareketleriyle lambalar arasında ışık taşıma demosu

**Repo:** https://github.com/ardov/lumos-ar · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
Lumos AR gerçek odanın görüntüsü üzerine lamba işaretleri yerleştirir. Bir lambadan avucunuza çektiğiniz ışığı başka bir lambaya gönderebilirsiniz. Demo üç sanal lambayla çalışır.

## Kullanım alanları
- El takibiyle renk seçimini denemek.
- Odadaki sabit noktalara sanal kontroller bağlamak.
- Akıllı ev sistemi için hareket tabanlı arayüz tasarlamak.

## Avantajlar
- Sanal lambalar çevrimdışı çalışır.
- Başlık lamba konumlarını yerel olarak saklar.
- Testler geciken ve eksik cihaz yanıtlarını da kapsar.

## Dezavantajlar
- Videodaki gerçek lambalar için gereken bağlantı kodu pakette yok.
- Quest 3, geliştirici modu ve Android derleme araçları gerekir.
- Yeniden başlatınca sanal lambaların renkleri ve açık/kapalı durumları sıfırlanır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **320** · Fork: **24** · Açık issue/PR: **0** · Son commit: [2026-12-14](https://github.com/ardov/lumos-ar/commit/bbd3f9a45a24abc51ee496de8cd3170dfba9a055) · Son sürüm: yok · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/ardov/lumos-ar)
- Değerlendirme (2026-12-28): Henüz yayımlanmış sürüm yok. Kaynaktan derlenebilen bir prototip.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** İki işaret yerleştirip ışığı iki yönde taşıyın.
- **Senaryo:** Entegrasyon → **Nasıl kullanılır:** Önce tek bir lambanın durumunu sağlayıcı arayüzünden okuyup fiziksel durumla karşılaştırın.

## Alternatifler
- **Home Assistant** — gerçek lambaları panelden yönetmek için.
- **Unity XR Interaction Toolkit** — farklı el etkileşimleri geliştirmek için.

## Karar özeti
- ✅ **Kullan:** Quest 3 üzerinde mekânsal etkileşim tasarlıyorsan.
- ❌ **Kullanma:** Kurulumdan hemen sonra evindeki lambaları yönetmek istiyorsan.
