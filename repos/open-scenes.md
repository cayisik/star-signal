# open-scenes — tek görselden etkileşimli WebGPU sahneleri

**Repo:** https://github.com/egeozin/open-scenes · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Open Scenes, tek görselden tarayıcıda hareket eden ve etkileşim kuran sahne hazırlayan bir projedir. Fotoğrafın değişmeyen bölümlerini korur; tahmini derinlikle bitki, yağmur, ışık, araç ve yürüyen kişi ekler. Üç hazır sahneyi doğrudan açabilirsin. Kendi görselini dönüştürmek ise model, Blender ve elle ayar isteyen daha uzun bir hazırlık sürecidir.

Hareket eden bölüm ile fotoğrafın kendisi ayrı tutulur. Duvar, yol ve ev özgün piksellerden gelir. Arkada ise aynı kameraya göre kurulmuş kaba üç boyutlu bir kopya bulunur. Araç duvarın arkasından geçince kaybolur, su birikintisine yansır ve gölgesini fotoğraftaki yola bırakır. Göz, iki dünyayı tek görüntü sanır.

Bu etkinin bedeli hazırlıktır. Derinlik ve kamera MoGe-2 ile tahmin edilir, gökyüzü ince tellere kadar maskelenir, ışıklar katmanlara ayrılır ve sahne Blender'da hizalanır. Tarayıcıda yalnız sonucu gördüğün için bu emek kolayca gözden kaçabilir.

## Kullanım alanları
- Etkileşimli sergi veya portfolyo sahnesi yapmak.
- Fotoğraftaki lamba ve hava durumunu değiştirmek.
- WebGPU ışık ve bitki hareketini öğrenmek.
- Tek görsel üzerine drone veya araç eklemek.
- Mağaza vitrininin gece ve yağmurdaki görünümünü ziyaretçiye değiştirtmek.
- Fotoğraf çeken sanatçının tek karesini kısa bir deneyime dönüştürmek.
- Bitki ve kablo hareketinin rüzgâra nasıl tepki verdiğini incelemek.

## Avantajlar
- **Hazır demo çok katmanlı:** ışık, yağmur, ses ve araçlar birlikte çalışıyor.
- **Asıl fotoğraf korunuyor;** sahnenin tamamı yeniden uydurulmuyor.
- **Telefon desteği:** WebGL 2 yedeği ve dokunarak kaydırma var.
- **Hazır sahneler anahtarsız düzenlenebilir;** lisans MIT.
- **Işıklar kapatılınca fotoğraf bozulmuyor:** lamba katmanları yüzde yüzdeyken özgün kareye geri toplanacak biçimde ayrılmış; yalnız üzerine karartma konmuyor.
- **Sahneler birbirinden farklı:** karlı sokak, yağmurlu çamaşırhane ve yeşil dağ evi aynı motorun değişik sınırlarını gösteriyor.
- **Etkileşim anlamlı:** drone alçalınca eğreltiler yatıyor, yaya yaklaşan araçtan kaçıyor. Efektler ayrı ayrı oynayan süslerden ibaret değil.
- **İki görüntü kipi var:** güvenlik kamerası görünümü ile temiz 60 kare kipini değiştirip hangi kusurların efektle saklandığını görebiliyorsun.

## Dezavantajlar
- **Tek tuş dönüştürücü değildir:** derinlik, maske, malzeme ve Blender geometrisi hazırlamak gerekir.
- **Yeni içerik dış hizmet isteyebilir:** Gemini görüntü onarımı ve fal ses üretimi kullanılıyor.
- **Gerçek 3B gezinme sınırlı:** fotoğrafta görünmeyen yüzeyler tahmindir.
- **Üç özel sahne genelleme kanıtı değildir;** karmaşık fotoğraf uzun elle düzeltme ister.
- **Bakım durmuş:** 9 Aralık'tan beri değişiklik ve sürüm yok.
- **Dosya ve bellek yükü yüksek:** 4K yüzey haritaları, bitki geometrisi ve ses birlikte iner. Mobil ziyaretçi ilk görüntüyü beklemeden sayfayı kapatabilir.
- **Her fotoğraf uygun değil:** kalabalık insan, ayna, çok ince dal ve belirsiz ışık kaynağı elle maskeleme işini hızla büyütür.
- **Kod sahneye özel parçalar taşır:** drone hangarı veya çamaşırhane kapısı gibi kurallar yeni fotoğrafa kendiliğinden taşınmaz.
- **Kamera serbest değildir:** kullanıcı evin arkasına dolaşamaz; daha çok tek açıdan yaşayan bir tablo düşünmelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **301** · Fork: **38** · Açık issue/PR: **1** · Son commit: [2026-12-09](https://github.com/egeozin/open-scenes/commit/d02d4e110444ad64c0930fad98c2be6a3312b549) · Son sürüm: yok · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/egeozin/open-scenes)
- Değerlendirme (2026-12-30): **durgun, güçlü demo** — 7 Aralık 2026'da açıldı. Belgeler incelendi, kendi görselimiz dönüştürülmedi.

## Best practices
- **Senaryo:** İlk bakış → **Nasıl kullanılır:** Highland ve Laundry sahnelerini masaüstü ile telefonda karşılaştır.
- **Senaryo:** Kendi projen → **Nasıl kullanılır:** Basit cephe veya oda seç; önce derinlik ve kamera hizasını düzelt, hareketi sonra ekle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** WebGL 2 yedeğini, dosya boyutunu ve azaltılmış hareket seçeneğini gerçek telefonda sına.
- **Senaryo:** Kare seçimi → **Nasıl kullanılır:** Ufku düz, ışığı belli ve ön planı sade fotoğraf kullan. Önce yalnız bir lamba ve hafif yağmur ekle; araç ve insanı sonraki aşamaya bırak.
- **Senaryo:** Hizalama → **Nasıl kullanılır:** Blender'daki kaldırım çizgisini fotoğrafın üstüne yarı saydam koy. Uzakta kayma varken bitki veya gölge eklemeye başlama.
- **Senaryo:** Işık testi → **Nasıl kullanılır:** Bütün lambaları yüzde 100 yapıp özgün resimle piksel farkına bak. Fark görünüyorsa kapatma efektinden önce katmanları düzelt.
- **Senaryo:** Telefon planı → **Nasıl kullanılır:** İlk açılışta küçük bir durağan resim göster. Asıl sahneyi kullanıcı dokununca indir ve veri boyutunu yaz.
- **Senaryo:** İçerik hakkı → **Nasıl kullanılır:** Fotoğrafın sahibinden türetilmiş etkileşimli kullanım için izin al. Projenin MIT lisansı seçtiğin görselin hakkını kapsamaz.
- **Senaryo:** Bakım → **Nasıl kullanılır:** Çalışan tarayıcı sürümünü not et ve kısa videosunu sakla. WebGPU değişince sergide boş ekran kalmasın.

## Alternatifler
- **playbanana3** — Hazır derinlikle daha basit bir fotoğraf sahnesi yetiyorsa.
- **Three.js** — Sahneyi baştan ve kendi mimarinle kuracaksan.
- **Kısa video** — Kullanıcı etkileşimi gerekmeden aynı görünüm yeterliyse.
- **PlayCanvas** — Etkileşimli web sahnesini görsel düzenleyici ve ekip düzeniyle yapmak istiyorsan.
- **Lumiere / canlı video** — Yalnız hafif rüzgâr ve ışık hareketi görünsün, kullanıcı bir şey seçmesin diyorsan.

## Karar özeti
- ✅ **Kullan:** WebGPU ve Blender ile özenli, tek görsel tabanlı bir demo hazırlayacak zamanın varsa.
- ❌ **Kullanma:** Fotoğrafı yükleyip hemen gezilebilir gerçek 3B mekân almak istiyorsan.
