# ProcThreeTree — Tarayıcıda düzenlenebilir ağaçlar ve orman sahneleri üreten TreeGen Studio

**Repo:** https://github.com/SamG-Coder/ProcThreeTree · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
TreeGen Studio, tarayıcıda ağaç, bitki, kaya ve orman sahnesi hazırlatan bir araçtır. Her ağaç boy, yaş, dal, kabuk ve yaprak ayarlarını tutan bir tariften üretilir; bu yüzden sonradan değiştirebilirsin. Kitaplığında 2.277 model bulunuyor. Sonucu Unity, Unreal, Godot, Blender, Roblox veya Three.js'e aktarabilirsin.

İki ana yol vardır. Studio'da hazır türlerden birini seçip kaydırıcıları değiştirir, dalları elle çizer veya ağacın yaşla büyümesini izlersin. Kod tarafında ise `ThreeJSTreeGen` sınıfına tür, başlangıç sayısı ve yükseklik verirsin. Aynı başlangıç sayısı benzer sonucu yeniden kurmaya yardım eder; kayıtlı tarif de ağacın sonradan düzenlenmesini sağlar.

Program tek ağaçla sınırlı değildir. Araziyi şekillendirebilir, çim boyayabilir, duvara sarmaşık asabilir ve basit davranışları görsel olarak bağlayabilirsin.

## Kullanım alanları
- Oyun sahnesine özgün ağaçlar eklemek.
- Aynı ağacın genç ve yaşlı hâlini üretmek.
- Uzak görünüm için hafif sprite ve ayrıntı seviyesi hazırlamak.
- Arazi, çim ve sarmaşıkla tam sahne kurmak.
- Three.js içinde rüzgârla sallanan ağaç üretmek.
- Animasyonda kütüğün kesilmesini veya ağacın büyümesini göstermek.
- Oyundan önce orman yoğunluğunu ve yolları kaba biçimde tasarlamak.
- Ders veya sergi için aynı türün mevsim ve yaş farklarını yan yana hazırlamak.

## Avantajlar
- **Düzenlenebilir tarif:** çıktı alsan bile ağacı yeniden büyütüp değiştirebilirsin.
- **Yerel çalışır:** model ve doku yüklenmez; çevrimdışı sürüm var.
- **Geniş aktarım:** GLB, FBX, OBJ, USDZ, LOD, çarpışma, rüzgâr ve Nanite desteği.
- **Motor eklentileri hazır:** Unity, Unreal, Godot ve Blender için ayrı paketler var.
- **MIT lisansı** ürettiğin bitkileri ticari projede kullanmana izin veriyor.
- **Öğretici örnekler gerçek türlere dayanıyor:** meşe, servi ve sekoya gibi ağaçlar ön ve yan görüntüyle çizilebiliyor. Yalnız kaydırıcı ezberlemek yerine biçimin nedenini öğreniyorsun.
- **Boya ile geometri ayrılmış:** kabuk ve yaprağı ağaca çizebilir, malzeme haritasını sonradan değiştirebilirsin.
- **Dış motorda tam sahne açılabiliyor:** tek GLB vermekle kalmıyor; Unity, Unreal ve Godot projelerinin taşınan parçaları ayrıca belgelenmiş.
- **Çevrimdışı dil modeli sınırlı işe yarıyor:** kısa İngilizce tarif, türü ve temel biçimi bulmaya yardım edebiliyor; hesap bağlamak gerekmiyor.
- **Belgeler başlangıç sırasını veriyor:** önce tek ağaç, sonra sahne, ardından oyun motoruna aktarma anlatılıyor. Büyük araçta nereden başlayacağını aramak zorunda kalmıyorsun.
- **Three.js paketi ayrı:** Studio arayüzünü siteye taşımadan yalnız ağaç üreten sınıfı kullanabilirsin. Uygulama döngüsünde rüzgârı ayrıca güncellemek yeterli.

## Dezavantajlar
- **Türkçe yok:** çevrimdışı sürümün dil listesinde Türkçe bulunmuyor; kitaplık araması özgün ve bilimsel adlarla çalışıyor.
- **WebGL2 zorunlu;** büyük sahneler zayıf ekran kartını zorlayabilir.
- **Bilimsel benzetim değil:** gerçek türe benzer görünüm üretir, büyümeyi doğrulamaz.
- **Motor sürümüne bağlı:** sahne projeleri Unity 6, Unreal 5.9, Godot 4.5+ ve Blender 5.2+ için hazırlanmış.
- **Lisans notu gerekir:** README dosyalarla MIT metnini eklemeni söylüyor. Dışarıdan aldığın doku kendi lisansını korur.
- **Çok hızlı sürüm:** kısa sürede 2.33'e gelmiş; projede paket sürümünü sabitlemek gerekir.
- **Her dışa aktarma eşit değildir:** OBJ geçmişte bazı bitkilerin rengini kaybetmiş ve kaktüsler dışa aktarılmamış; bu hatalar 2.33.1'de giderildi, ama hedef dosyanı yine açıp kontrol et.
- **2.277 model uzun seçim yaratır:** kitaplıkta gezinmek üretken görünse de sahnenin performansı çoğu zaman üç dört iyi türle sınırlı kalır.
- **Rüzgâr ve davranış motorlar arasında aynı olmayabilir:** dosyanın açılması, gölge, çarpışma ve hareketin de doğru geldiğini kanıtlamaz.
- **Araç dil listesi gelişiyor ama eksik:** çevrimdışı 17 dil bulunsa da Türkçe kullanıcı ayar adlarını İngilizce öğrenmek zorunda; ekipte ortak kısa bir terim listesi yararlı olur.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.231** · Fork: **311** · Açık issue/PR: **3** · Son commit: [2026-12-30](https://github.com/SamG-Coder/ProcThreeTree/commit/0a246aff3b4439c457edbe6ea6d10490749690b3) · Son sürüm: [v2.33.0](https://github.com/SamG-Coder/ProcThreeTree/releases/tag/v2.33.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/SamG-Coder/ProcThreeTree)
- Değerlendirme (2026-12-30): **çok aktif** — 11 Aralık 2026'da açıldı ve yalnız birkaç açık kaydı var. Belgeler incelendi, dışa aktarma denenmedi.

## Best practices
- **Senaryo:** Oyun ormanı → **Nasıl kullanılır:** Üç dört ağaçla başla, hedef telefonda LOD ve kare hızını ölç, sonra çoğalt.
- **Senaryo:** Düzenleme → **Nasıl kullanılır:** GLB ile birlikte tarifi ve tohum değerini sakla.
- **Senaryo:** Motor aktarımı → **Nasıl kullanılır:** Rüzgâr, çarpışma ve yaprak saydamlığını tek ağaçta kontrol et.
- **Senaryo:** Three.js → **Nasıl kullanılır:** npm komutundaki sürümü sabitle; aynı tohumla sonucu ekran görüntüsünden karşılaştır.
- **Senaryo:** Mobil sahne → **Nasıl kullanılır:** Yakın, orta ve uzak ağaç için üç ayrıntı seviyesi üret. Saydam yaprakların maliyetini yalnız üçgen sayısına bakarak ölçme.
- **Senaryo:** Tekrar üretim → **Nasıl kullanılır:** Tarif dosyası, Studio sürümü, tohum ve dış dokuları aynı klasörde sakla. Yalnız GLB kalırsa sonraki düzenleme zorlaşır.
- **Senaryo:** Bitki doğruluğu → **Nasıl kullanılır:** Belgesel veya eğitim işinde gerçek fotoğraf ve ölçülerle karşılaştır; bilimsel ad arama kutusunda bulunması modelin botanik kontrol gördüğünü göstermez.
- **Senaryo:** Performans kararı → **Nasıl kullanılır:** Aynı ormanı 20, 100 ve 500 ağaçla dene. Yalnız ortalama kareyi değil, kamerayı hızlı çevirdiğinde oluşan en kötü takılmayı da yaz.
- **Senaryo:** İçe aktarma → **Nasıl kullanılır:** GLB'yi önce boş bir projede aç. Kendi ışık ve malzemenle sorun çıkarsa Studio hatasıyla sahne ayarını ayırmak kolaylaşır.

## Alternatifler
- **SpeedTree** — Büyük stüdyoda yerleşik bitki üretim hattı istiyorsan.
- **Blender Geometry Nodes** — Kuralları Blender içinde kendin kuracaksan.
- **Hazır varlık paketi** — Ağaçları değiştirmeyeceksen ve zamanın azsa.
- **Tree It** — Windows'ta küçük, ücretsiz bir ağaç üreticisi yetiyorsa.
- **ez-tree** — Three.js içinde daha küçük bir açık kaynak ağaç kütüphanesi istiyorsan.

## Karar özeti
- ✅ **Kullan:** Oyun veya web sahnesi için değiştirilebilir, ücretsiz ve çok çeşitli bitkiler istiyorsan.
- ❌ **Kullanma:** Botanik doğruluk, Türkçe arayüz veya WebGL2'siz cihaz desteği gerekiyorsa.
