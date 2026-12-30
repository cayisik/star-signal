# sagrada-familia — Sagrada Família’nın inşasını iki dakikada anlatan Blender filmi

**Repo:** https://github.com/krishnerkar/sagrada-familia · **Dil:** Python · **Lisans:** Genel lisans yok; müzik CC BY 4.0

## Ne işe yarar?
Bu depo, Sagrada Família'nın yapımını anlatan iki dakikalık 4K Blender filminin kaynaklarını paylaşır. Python betikleri yapıyı ve kamera hareketlerini kurar. Hazır bir uygulama değildir; daha çok kodla hazırlanmış büyük bir sahnenin nasıl düzenlendiğini gösterir. Filmin 01:43:16 sonrasındaki bölümü tahmini bir geleceği canlandırır.

Film 17 bölüm, 2.880 kare ve 24 kare hızla iki dakikaya sığıyor. İlk taş kireç harcına oturuyor, çevredeki tarlalar Barselona'nın ızgara sokaklarına dönüşüyor ve sonunda haçın son parçası yerine çekiliyor. İşçiler, platform ve yük ayrı zamanlarla hareket ediyor; sahne tek parça gibi kaymıyor.

Depo yalnız Blender dosyası değildir. 12 kamerayı filmle yan yana gösteren site, 2022 LiDAR ölçümü, 132 tarihî ve güncel kaynak ve hangi tarihlerin çeliştiğini anlatan notlar da vardır. Yazar işçi hareketini, havayı ve sokak hayatını kendisinin canlandırdığını açıkça söylüyor.

## Kullanım alanları
- Kodla mimari sahne kurmayı öğrenmek.
- Filmdeki bir anın hangi sahne karesine denk geldiğini bulmak.
- Uzun Blender filminde kamera planını incelemek.
- Yapım aşamalarını gösteren bir canlandırma tasarlamak.
- Mimarlık dersinde LiDAR ölçümü ile çizilmiş modeli karşılaştırmak.
- Yıllara yayılan bir yapıyı iki dakikaya sığdırma kararlarını incelemek.
- Kaynak ve hak listesinin film projesinde nasıl tutulduğunu görmek.

## Avantajlar
- **Kaynak düzeni görünür:** sahne betikleri ve 19 kamera denemesi paylaşılmış.
- **Her an izlenebiliyor:** `tools/frame.py`, film zamanını sahnenin kare numarasına çeviriyor; görüntü üretmiyor, kaydı buluyor.
- **Tahmini bölüm ayrılmış:** geleceğin nerede başladığı dakika ve kare olarak yazıyor.
- **Sürüm belli:** Blender 4.5 LTS hedeflenmiş.
- **Paket istemeyen denetim var:** kare bulucu yalnız Python 3 ile çalışıyor; her ana kareyi kesim listesi ve işleme kaydıyla karşılaştırabiliyor.
- **Küçük dosyayla başlanıyor:** 17 MB'lık apsis sahnesi, bütün film ortamını indirmeden kamera ve geometriyi açmaya yetiyor.
- **Kaynak bolluğu yararlı:** plan, hava fotoğrafı ve çizimler ayrı katalogda. Yalnız filmin son görüntüsüne inanmak zorunda kalmıyorsun.
- **Görsel karşılaştırma hazır:** aynı kameradan film karesi ve Blender görünümü yan yana duruyor; ışıkla geometrinin payını ayırabiliyorsun.

## Dezavantajlar
- **Genel lisans bulunmuyor:** kodu veya modeli ürüne katma izni açık değil; CC BY 4.0 yalnız müzik için belirtilmiş.
- **Depo tek başına bütün filmi üretmez:** tam işleme için ek dosyalar ve ayrı lisanslı modeller gerekiyor.
- **Tarihsel doğruluk tartışmalı:** açık kayıt yapı ayrıntılarına gelen bir eleştiriyi aktarıyor ([#1](https://github.com/krishnerkar/sagrada-familia/issues/1)).
- **4K işleme ağırdır:** iki dakika binlerce kare demektir; düşük çözünürlükte başlamak gerekir.
- **Tek günlük yayın:** 13 Aralık'tan beri ana dal değişmemiş.
- **Zaman gösterimi karışabilir:** 01:43:16, saat değil dakika, saniye ve karedir. Notlarını saat biçimiyle yazarsan yanlış bölüme gidersin.
- **Yıl sayacı ölçüm değildir:** bilinen tarihler arasını yumuşak geçişle dolduruyor. Belirli ayda hangi taşın konduğunu bu sayaçtan çıkarmamalısın.
- **Düzenlenebilir zaman çizgisi hazır resim taşır:** bazı bölümler bitmiş görüntüyle gelir; kamerayı değiştirince her sahne kendiliğinden yeniden oluşmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **206** · Fork: **17** · Açık issue/PR: **1** · Son commit: [2026-12-13](https://github.com/krishnerkar/sagrada-familia/commit/71d87ccac83fa75a53e5ab8b6de709be894d070e) · Son sürüm: [v1.0.0](https://github.com/krishnerkar/sagrada-familia/releases/tag/v1.0.0) (2026-12-13) · Son push: 2026-12-13 · Arşiv: hayır · [GitHub](https://github.com/krishnerkar/sagrada-familia)
- Değerlendirme (2026-12-30): **durgun** — 13 Aralık 2026'da açıldı ve aynı gün son kez değişti; v1.0.0 yayımlandı. Belgeler incelendi, film yeniden işlenmedi.

## Best practices
- **Senaryo:** İlk kontrol → **Nasıl kullanılır:** `python3 tools/frame.py --verify` ile kayıtların tutarlılığını sına, sonra 17 MB'lık apsis dosyasını Blender'da aç.
- **Senaryo:** Kamera çalışması → **Nasıl kullanılır:** 19 denemeden birini seçip odak uzaklığı ve kamera yolunu not al.
- **Senaryo:** Eğitim içeriği → **Nasıl kullanılır:** Yapım tarihlerini bağımsız kaynaktan doğrula ve tahmini bölümü ekranda belirt.
- **Senaryo:** İzleme sırası → **Nasıl kullanılır:** Önce filmi kesintisiz izle, sonra siteden 12 kamera çiftini aç. Sevdiğin sahnenin zamanını `tools/frame.py` ile kare numarasına çevir.
- **Senaryo:** Blender incelemesi → **Nasıl kullanılır:** Küçük apsis dosyasında taşları, kamerayı ve ışığı ayrı ayrı kapat. Hangi parçanın büyüklük hissi verdiğini not et.
- **Senaryo:** Kaynak eşleme → **Nasıl kullanılır:** Seçtiğin bir yapım yılı için iki fotoğraf ve bir çizim bul. Tarihler çelişiyorsa filmdeki yılı "yaklaşık" diye yaz.
- **Senaryo:** Kendi binan → **Nasıl kullanılır:** On kilit tarih ve üç kamera seç. Bütün 144 yılı canlandırmak yerine görünür değişim olan anlarla başla.
- **Senaryo:** Hak denetimi → **Nasıl kullanılır:** `CREDITS.md` içindeki model, doku, fotoğraf ve müziği ayrı satırlara ayır. Tek bir CC BY notunu bütün depoya uygulama.

## Alternatifler
- **Three.js** — Tarayıcıda etkileşimli mimari sahne istiyorsan.
- **cinematic-city-blender** — Blender'da genel şehir sahnesi hazırlayacaksan.
- **BlenderGIS** — Gerçek harita ve arazi verisiyle başlayacaksan.
- **Heritage 3D arşivleri** — Kurgu film değil, ölçülmüş tarihî yapı verisi arıyorsan.
- **SketchUp** — Yapım aşamalarını sade kütlelerle hızlı anlatmak yeterliyse.

## Karar özeti
- ✅ **Kullan:** Büyük bir Blender filminin kodla nasıl parçalandığını öğrenmek istiyorsan.
- ❌ **Kullanma:** Lisansı açık hazır model, tek tuşla tam film veya kesin tarihsel canlandırma arıyorsan.
