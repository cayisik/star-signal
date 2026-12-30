# cinematic-city-blender — Blender ve Python ile on saniyelik Manhattan çekiminin yapımı

**Repo:** https://github.com/Prithvi-Web/cinematic-city-blender · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Bu repo, Manhattan üzerinde geçen on saniyelik 8K çekimi bütünüyle Python koduyla kuran bir Blender projesidir. Hazır film, sahne dosyası, kaynak kod, 15 bölümlük anlatım ve aynı yöntemi başka çekimlere uygulayan bir Claude Code becerisi birlikte gelir. Kamera ve güneşin referanstan nasıl bulunduğunu, dokuların ve sisin nasıl yapıldığını adım adım gösterir.

Projenin en öğretici tarafı, kameranın ayrıntılardan önce çözülmesidir. İlk sahne yalnız gri kutulardan oluşur; buna rağmen yön, mercek ve güneş yerindedir. Sonra tuğla, su deposu, araç, insan ve sis eklenir. Kamera yanlışsa üzerine konan daha çok ayrıntı da yanlış yerde durur.

Film on saniyeden kısa sanılsa da içinde 1.311 insan ve 150 araç var. Hareketleri yalnız kopyalayıp yapıştırmak yerine yol modeli ve yürüyüş hızı kullanılmış. Son renk ve havadaki ışık ayrı işlenir; bu yüzden Blender ekranında gördüğün gri sahne bitmiş filme benzemez.

## Kullanım alanları
- Kodla kurulmuş büyük bir Blender sahnesini incelemek.
- Referans videodan kamera yolu ve güneş yönü bulmayı öğrenmek.
- Beceriyle kendi kısa çekimini hazırlamak.
- Kalabalık, trafik ve bina çeşitliliği tekniklerini görmek.
- Gerçek video ile kod sahnesinin güneş yönünü karşılaştırmak.
- Büyük filmden yalnız su deposu veya tabela örneğini öğrenmek.
- Final üretmeden önce kaydırma ve yaya hareketini sınamak.

## Avantajlar
- **Yalnız sonuç değil süreç:** yapılan hatalar da ayrı bölümde anlatılıyor.
- **Tekrar kurulabiliyor:** ekip aynı kodun 7.496.077 üçgeni yeniden ürettiğini bildiriyor.
- **Dış model yok:** binalar, insanlar ve tabelalar kodla yapılmış.
- **Farklı giriş yolları:** filmi izleyebilir, sahneyi açabilir veya koddan başlayabilirsin.
- **Hata sayfaları açık:** taşınınca doku kaybı, fazla derin cam ve gürültü gibi sorunlar yalnız sonuç videosunda saklanmıyor; ayrı bölümde nasıl düzeltildiği yazıyor.
- **Hızlı kaynak kontrolü var:** dokular yaklaşık 50, şehir geometrisi 45 saniyede kurulabiliyor. Büyük 8K işlemden önce kaynağın çalıştığını görmek mümkün.
- **Çeşitlilik küçük kurallarla kurulmuş:** parçaların hafif renk ve konum farkı var. On binlerce benzersiz model hazırlamadan aynı duvarın kopya gibi görünmesini azaltıyor.
- **Üç başlangıç yolu:** yalnız film izleyen, hazır sahneyi inceleyen ve kaynaktan üreten kişi için ayrı bağlantılar verilmiş.
- **Karşılaştırma yapıldı:** ekip final karenin farklı alanlarında yaklaşık 50 kusur bulup düzelttiğini anlatıyor. Güzel tek ekran görüntüsü yerine ayrıntılı kontrol öneriyor.

## Dezavantajlar
- **Dosyalar büyük:** hazır sahne 1,2 GB, 8K film 193 MB.
- **Komutlar yalnız Mac'te denenmiş;** Blender 5.3+ gerekiyor.
- **Son görüntü tek tuş değil:** sis ve renk Blender'dan sonra ayrı işleniyor.
- **Yakın plana uygun değil:** yayaların yüzü yok, trafik ışıkları değişmiyor.
- **Uzun render:** tam üretim bir gece ve ertesi gün sürmüş; 8K işlem yaklaşık 17 GB bellek kullanmış.
- **Güneş ve kamera öğrenmesi zaman ister:** yalnız `./assemble.sh` çalıştırmak, yeni bir videonun doğru kamerasını bulmaz. Kendi görüntünden takip noktaları seçmen gerekir.
- **8K hedefi gereksiz ağır olabilir:** önizleme için 1080p yetecekken bütün film indirmek ve işlemek hem disk hem süre harcar.
- **Yerel hazırlık değişebilir:** Python paketi Mac'te kurulu değilse veya Homebrew farklı Python kullanıyorsa ilk komut çalışmayabilir; komutları tek tek kontrol etmek gerekir.
- **Şehir gerçek harita sayılmaz:** Manhattan'a benzeyen bina ve sokaklar, yön bulma veya mimari ölçü için doğrulanmış kaynak değildir.
- **Yazılar marka işi değildir:** sahnedeki tabelalar kurgusal; bunları gerçek reklam panosu ya da izinli marka arşivi gibi kullanamazsın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **701** · Fork: **81** · Açık issue/PR: **0** · Son commit: [2026-12-16](https://github.com/Prithvi-Web/cinematic-city-blender/commit/e507bb439a4e7f8b549265dad5738ed6b8b5b3d0) · Son sürüm: [v1.0](https://github.com/Prithvi-Web/cinematic-city-blender/releases/tag/v1.0) (2026-12-16) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/Prithvi-Web/cinematic-city-blender)
- Değerlendirme (2026-12-30): **tamamlanmış örnek** — 16 Aralık 2026'da 1.0 olarak açıldı ve değişmedi. Eğitim projesi için bu normal. Belgeler incelendi, sahne render edilmedi.

## Best practices
- **Senaryo:** Öğrenmek → **Nasıl kullanılır:** Önce kamera, gölge ve doku bölümlerini oku; büyük sahneyi sonra indir.
- **Senaryo:** Kendi çekimin → **Nasıl kullanılır:** Beceriden yalnız gri kutularla kamera eşlemesi iste, ayrıntıyı onaydan sonra ekle.
- **Senaryo:** Uzun render → **Nasıl kullanılır:** İlk kareyi tam boy aç, dokuları kontrol et ve süreyi ölçmeden bütün geceyi ayırma.
- **Senaryo:** İlk sahne → **Nasıl kullanılır:** Hazır Blender dosyasını açmadan önce bilgisayar belleğini kontrol et. Yalnız ana kamerayı göster, sonra bina, trafik ve insan koleksiyonlarını tek tek aç.
- **Senaryo:** Kaynak kurulumu → **Nasıl kullanılır:** `lib/textures.py` tamamlandı mı bak, sonra şehir betiğini çalıştır. Gri görünüm hata olmayabilir; görüntü kipini ve kamerayı kontrol et.
- **Senaryo:** Kamera eşleme → **Nasıl kullanılır:** Kendi kısa klibinde sabit yön levhası, insan ayağı ve gölge ucu işaretle. Mercek belli olmadan arka plana süs eklemeye başlama.
- **Senaryo:** Kare denetimi → **Nasıl kullanılır:** Yalnız ilk kareyi tam boy aç. Yazı, insan yüzü, su deposu ve araç gölgesini büyüterek kontrol ettikten sonra geceyi harca.
- **Senaryo:** Bellek planı → **Nasıl kullanılır:** Önce 1080p ve kısa kare aralığı üret. Grafik kartının ne kadar yer kullandığını yaz; 8K sonucu yalnız sahnenin sayısından tahmin etme.
- **Senaryo:** Teslim → **Nasıl kullanılır:** Kullanılan güneş yönü, komut ve sahne sürümünü filmle birlikte sakla. Bir yıl sonra sadece MP4 ile aynı şehri değiştirmek zorunda kalma.

## Alternatifler
- **bob** — Blender olmadan daha küçük sahneler üretmek istiyorsan.
- **BlenderGIS** — Gerçek harita ve yükseklik verisi gerekiyorsa.
- **Houdini** — Büyük yapımda ayarlanabilir şehir sistemi kuracaksan.
- **ScatterCity** — Hazır bina varyasyonlarıyla daha görsel bir şehir kurmak istiyorsan.
- **Blosm** — Gerçek açık harita verisinden Blender'da mahalle başlangıcı gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Bir ajanla kurulmuş ayrıntılı şehir çekiminin nasıl yapıldığını öğrenmek istiyorsan.
- ❌ **Kullanma:** Hazır oyun haritası, gerçek Manhattan verisi veya yakın plan karakter arıyorsan.
