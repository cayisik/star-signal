# sagrada-familia — Sagrada Família’nın inşasını iki dakikada anlatan Blender filmi

**Repo:** https://github.com/krishnerkar/sagrada-familia · **Dil:** Python · **Lisans:** Genel lisans yok; müzik CC BY 4.0

## Ne işe yarar?
Bu depo, Sagrada Família'nın yapımını anlatan iki dakikalık 4K Blender filminin kaynaklarını paylaşır. Python betikleri yapıyı ve kamera hareketlerini kurar. Hazır bir uygulama değildir; daha çok kodla hazırlanmış büyük bir sahnenin nasıl düzenlendiğini gösterir. Filmin 01:43:16 sonrasındaki bölümü tahmini bir geleceği canlandırır.

## Kullanım alanları
- Kodla mimari sahne kurmayı öğrenmek.
- Tek bir film karesini yeniden üretmek.
- Uzun Blender filminde kamera planını incelemek.
- Yapım aşamalarını gösteren bir canlandırma tasarlamak.

## Avantajlar
- **Kaynak düzeni görünür:** sahne betikleri ve 19 kamera denemesi paylaşılmış.
- **Tek kareyle başlanabilir:** `tools/frame.py` bütün filmi beklemeden kontrol imkânı veriyor.
- **Tahmini bölüm ayrılmış:** geleceğin nerede başladığı dakika ve kare olarak yazıyor.
- **Sürüm belli:** Blender 4.5 LTS hedeflenmiş.

## Dezavantajlar
- **Genel lisans bulunmuyor:** kodu veya modeli ürüne katma izni açık değil; CC BY 4.0 yalnız müzik için belirtilmiş.
- **Depo tek başına bütün filmi üretmez:** tam işleme için ek dosyalar ve ayrı lisanslı modeller gerekiyor.
- **Tarihsel doğruluk tartışmalı:** açık kayıt yapı ayrıntılarına gelen bir eleştiriyi aktarıyor ([#1](https://github.com/krishnerkar/sagrada-familia/issues/1)).
- **4K işleme ağırdır:** iki dakika binlerce kare demektir; düşük çözünürlükte başlamak gerekir.
- **Tek günlük yayın:** 13 Aralık'tan beri ana dal değişmemiş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **206** · Fork: **17** · Açık issue/PR: **1** · Son commit: [2026-12-13](https://github.com/krishnerkar/sagrada-familia/commit/71d87ccac83fa75a53e5ab8b6de709be894d070e) · Son sürüm: [v1.0.0](https://github.com/krishnerkar/sagrada-familia/releases/tag/v1.0.0) (2026-12-13) · Son push: 2026-12-13 · Arşiv: hayır · [GitHub](https://github.com/krishnerkar/sagrada-familia)
- Değerlendirme (2026-12-30): **durgun** — 13 Aralık 2026'da açıldı ve aynı gün son kez değişti; v1.0.0 yayımlandı. Belgeler incelendi, film yeniden işlenmedi.

## Best practices
- **Senaryo:** Kurulum kontrolü → **Nasıl kullanılır:** `tools/frame.py` ile tek kare üretip dosya eksiklerini gör.
- **Senaryo:** Kamera çalışması → **Nasıl kullanılır:** 19 denemeden birini seçip odak uzaklığı ve kamera yolunu not al.
- **Senaryo:** Eğitim içeriği → **Nasıl kullanılır:** Yapım tarihlerini bağımsız kaynaktan doğrula ve tahmini bölümü ekranda belirt.

## Alternatifler
- **Three.js** — Tarayıcıda etkileşimli mimari sahne istiyorsan.
- **cinematic-city-blender** — Blender'da genel şehir sahnesi hazırlayacaksan.
- **BlenderGIS** — Gerçek harita ve arazi verisiyle başlayacaksan.

## Karar özeti
- ✅ **Kullan:** Büyük bir Blender filminin kodla nasıl parçalandığını öğrenmek istiyorsan.
- ❌ **Kullanma:** Lisansı açık hazır model, tek tuşla tam film veya kesin tarihsel canlandırma arıyorsan.
