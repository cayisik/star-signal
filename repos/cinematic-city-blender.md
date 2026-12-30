# cinematic-city-blender — Blender ve Python ile on saniyelik Manhattan çekiminin yapımı

**Repo:** https://github.com/Prithvi-Web/cinematic-city-blender · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Bu repo, Manhattan üzerinde geçen on saniyelik 8K çekimi bütünüyle Python koduyla kuran bir Blender projesidir. Hazır film, sahne dosyası, kaynak kod, 15 bölümlük anlatım ve aynı yöntemi başka çekimlere uygulayan bir Claude Code becerisi birlikte gelir. Kamera ve güneşin referanstan nasıl bulunduğunu, dokuların ve sisin nasıl yapıldığını adım adım gösterir.

## Kullanım alanları
- Kodla kurulmuş büyük bir Blender sahnesini incelemek.
- Referans videodan kamera yolu ve güneş yönü bulmayı öğrenmek.
- Beceriyle kendi kısa çekimini hazırlamak.
- Kalabalık, trafik ve bina çeşitliliği tekniklerini görmek.

## Avantajlar
- **Yalnız sonuç değil süreç:** yapılan hatalar da ayrı bölümde anlatılıyor.
- **Tekrar kurulabiliyor:** ekip aynı kodun 7.496.077 üçgeni yeniden ürettiğini bildiriyor.
- **Dış model yok:** binalar, insanlar ve tabelalar kodla yapılmış.
- **Farklı giriş yolları:** filmi izleyebilir, sahneyi açabilir veya koddan başlayabilirsin.

## Dezavantajlar
- **Dosyalar büyük:** hazır sahne 1,2 GB, 8K film 193 MB.
- **Komutlar yalnız Mac'te denenmiş;** Blender 5.3+ gerekiyor.
- **Son görüntü tek tuş değil:** sis ve renk Blender'dan sonra ayrı işleniyor.
- **Yakın plana uygun değil:** yayaların yüzü yok, trafik ışıkları değişmiyor.
- **Uzun render:** tam üretim bir gece ve ertesi gün sürmüş; 8K işlem yaklaşık 17 GB bellek kullanmış.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **701** · Fork: **81** · Açık issue/PR: **0** · Son commit: [2026-12-16](https://github.com/Prithvi-Web/cinematic-city-blender/commit/e507bb439a4e7f8b549265dad5738ed6b8b5b3d0) · Son sürüm: [v1.0](https://github.com/Prithvi-Web/cinematic-city-blender/releases/tag/v1.0) (2026-12-16) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/Prithvi-Web/cinematic-city-blender)
- Değerlendirme (2026-12-30): **tamamlanmış örnek** — 16 Aralık 2026'da 1.0 olarak açıldı ve değişmedi. Eğitim projesi için bu normal. Belgeler incelendi, sahne render edilmedi.

## Best practices
- **Senaryo:** Öğrenmek → **Nasıl kullanılır:** Önce kamera, gölge ve doku bölümlerini oku; büyük sahneyi sonra indir.
- **Senaryo:** Kendi çekimin → **Nasıl kullanılır:** Beceriden yalnız gri kutularla kamera eşlemesi iste, ayrıntıyı onaydan sonra ekle.
- **Senaryo:** Uzun render → **Nasıl kullanılır:** İlk kareyi tam boy aç, dokuları kontrol et ve süreyi ölçmeden bütün geceyi ayırma.

## Alternatifler
- **bob** — Blender olmadan daha küçük sahneler üretmek istiyorsan.
- **BlenderGIS** — Gerçek harita ve yükseklik verisi gerekiyorsa.
- **Houdini** — Büyük yapımda ayarlanabilir şehir sistemi kuracaksan.

## Karar özeti
- ✅ **Kullan:** Bir ajanla kurulmuş ayrıntılı şehir çekiminin nasıl yapıldığını öğrenmek istiyorsan.
- ❌ **Kullanma:** Hazır oyun haritası, gerçek Manhattan verisi veya yakın plan karakter arıyorsan.
