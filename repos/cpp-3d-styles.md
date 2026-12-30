# cpp-3d-styles — 630 kısa animasyonu C++ kaynak koduyla inceleme

**Repo:** https://github.com/petergpt/cpp-3d-styles · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
Bu repo, kodlama ajanlarının C++ ile yaptığı 630 kısa 3B filmi kaynak koduyla sunar. Her stil altı saniyelik video, görünümün kısa tarifi ve onu çizen koddan oluşur. Beğendiğin görünümü seçip ajana kendi hikâyeni verirsin; ajan kodu uyarlar, kareleri üretir ve MP4 hazırlar. Sora sahnelerinden 23 dakikalık film dizisine kadar daha uzun örnekler de var.

Ajanın çalışma sırası açıktır: önce üç görünüm önerir, seçtiğin stilin kodunu hikâyene uyarlar, kısa hareketli ön izleme üretir ve ancak sonra bütün filmi işler. Örnekte 503 numaralı "ıslak sokaklar" stili, tramvay yansıması yerine iskeledeki vapur ışıklarına uygulanıyor. Bu yaklaşım, yalnız "sinematik olsun" demek yerine incelenebilir bir kod ve kısa bir görsel kaynak veriyor.

Bu koleksiyon tek bir hazır film motoru değildir. Her örnek kendi kodunu taşıyabildiği için stili birebir seçmek kolay, bütün projeye ortak bir düzen kurmak ise senin veya ajanın işidir.

## Kullanım alanları
- Filme başlamadan önce ışık ve malzeme fikri bulmak.
- Yansıma, ıslak zemin veya kamera hareketinin kodunu incelemek.
- Ajana sözle anlatması zor bir görünümü tarifle göstermek.
- Kısa filmi tarayıcı veya Blender olmadan kodla üretmek.
- Aynı çekimde yalnız zamanlamayı değiştirip karşılaştırmak.
- Film ekibine aynı sahnenin üç farklı ışık yorumunu göstermek.
- Kısa filmin sesini ve görüntüsünü kare zamanına göre birlikte kurmak.

## Avantajlar
- **Örnek ile kod yan yana:** yalnız sonucu değil nasıl yapıldığını da görürsün.
- **Kolay seçim:** izleyicide videoya bakıp "Copy recipe" ile tarifi alırsın.
- **Ajan becerisi hazır:** stil önerme, kısa önizleme ve son inceleme adımlarını içeriyor.
- **Çevrimdışı arşiv:** filmler, beceri ve kaynak birlikte indirilebiliyor.
- **Geniş izin:** kod ve özgün filmler MIT kapsamında.
- **Uzun örnek sayısı yeterli:** Night Shift 13 filmle 23 dakika 44 saniye sürüyor; ritim ve sahne geçişi de incelenebiliyor.
- **Sahne tek tek açılıyor:** uzun filmlerin izleyicisinden belirli çekimin kodunu bulmak mümkün.
- **Küçük örnek var:** `wet-enamel` kendi başlıkları ve test dosyasıyla, bütün arşive girmeden başlanabilecek bir klasör.
- **Yeniden işlemesi parçalı:** nesnenin zamanı değiştiğinde ışık veya kamera kodunu korumak mümkün; hazır videoda bu ayrım yapılamaz.
- **Sınırlı arama düzeni:** beceri, aranan tek stilin tarifini betikten getiriyor ve yanıt bulunduğunda durmasını söylüyor; 630 tarifi ajanın bağlamına birden doldurmuyor.

## Dezavantajlar
- **Windows'ta şu an bozuk:** açık kayda göre çıktı bozuluyor ve hiçbir stil doğru işlenmiyor ([#5](https://github.com/petergpt/cpp-3d-styles/issues/5)).
- **Büyük indirme:** tam arşiv 1,1 GB, yalnız beceri 33 MB.
- **C++ derlemesi gerekir:** görsel zaman çizelgesi veya sürükle-bırak yok.
- **Kısa örnek uzun filmi garanti etmez:** sahneler arasında karakter ve ışık sürekliliğini ayrıca çözmelisin.
- **Üçüncü taraf görüntüler lisans dışı:** OpenAI ve Apple kaynaklı görüntü ve ses MIT'ye dahil değil.
- **Bakım yavaşlamış:** son değişiklik 20 Aralık; paralel işleme ve inceleme katkıları bekliyor.
- **630 seçenek kararı geciktirebilir:** ajan ve kullanıcı en fazla üç stil seçmezse asıl hikâyeye geçmeden uzun süre arşivde kalır.
- **Sesli ve etkileşimli örnekler aynı sistemlerde çalışmıyor:** bazı uzun filmler özellikle Mac veya Linux yolu üzerinden anlatılıyor.
- **Kod görünmesi kolay değiştirilir demek değil:** sahneye özel matematik ve sabit sayılar yeni hikâyede baştan ayar isteyebilir.
- **Sürüm değişikliği görüntüyü etkileyebilir:** derleyici veya sayı hesabındaki küçük fark, rastgele parçacık ve ışığı değiştirebilir. Yalnız kodu saklamak birebir aynı kareyi garanti etmez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **3.316** · Fork: **459** · Açık issue/PR: **4** · Son commit: [2026-12-20](https://github.com/petergpt/cpp-3d-styles/commit/21d98c164488e72c8a36d21b4824247d39ea9118) · Son sürüm: [v1.0.0](https://github.com/petergpt/cpp-3d-styles/releases/tag/v1.0.0) (2026-12-11) · Son push: 2026-12-20 · Arşiv: hayır · [GitHub](https://github.com/petergpt/cpp-3d-styles)
- Değerlendirme (2026-12-30): **durgun ama kullanılabilir** — 11 Aralık 2026'da açıldı, v1.0.0 yayımlandı. Arşiv niteliğinde olduğu için sık güncelleme şart değil. Belgeler ve açık kayıtlar incelendi, kare üretilmedi.

## Best practices
- **Senaryo:** Stil seçmek → **Nasıl kullanılır:** Aynı hikâye için iki veya üç tarif seç, ajandan her birinden tek kare iste.
- **Senaryo:** Windows → **Nasıl kullanılır:** Düzeltme gelene kadar WSL, Linux veya Mac kullan; doğrudan Windows'ta yeşil/mor yüz görürsen kendi kodunu suçlama.
- **Senaryo:** Hareket çalışması → **Nasıl kullanılır:** Kamerayı sabit tut, yalnız nesnenin süresini değiştir ve iki videoyu yan yana izle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Sora ve Parkour örneklerindeki dış görüntüyü kullanma; özgün sahne üret ve lisans notunu koru.
- **Senaryo:** Kısa film → **Nasıl kullanılır:** Altı saniyede başlangıç, tek hareket ve sonu yaz; oyuncu veya nesne sayısını ilk sürümde ikiyle sınırla.
- **Senaryo:** Stil uyarlama → **Nasıl kullanılır:** Önce özgün örneği hiç değiştirmeden üret, sonra yalnız ışık yönünü değiştir; böylece bozulmanın kaynağını bilirsin.
- **Senaryo:** Teslim → **Nasıl kullanılır:** MP4'ün yanında C++ dosyası, derleyici sürümü, kare hızı ve ses kaynağını sakla; aylar sonra aynı sahneyi yeniden kurabilirsin.
- **Senaryo:** Ses ekleme → **Nasıl kullanılır:** Önce görüntü olaylarının kare numaralarını yaz, sonra kısa sesleri bu listeye yerleştir. Kurgu değişince sesin kendiliğinden doğru kalacağını varsayma.
- **Senaryo:** Takım değerlendirmesi → **Nasıl kullanılır:** Karelere bakmadan önce anlatmak istediğin tek duyguyu yaz. Üç stil seçeneğini aynı cümleye göre değerlendirmek, yalnız teknik gösterişi seçmeni önler.

## Alternatifler
- **cpp-motion-guide** — Önce kamera hareketlerini öğrenmek istiyorsan.
- **Blender** — Sahneyi görsel arayüzde düzenlemek istiyorsan.
- **hyperframes** — Hareketli yazı ve ürün videosunu HTML ile hazırlamak daha uygunsa.
- **Manim** — Matematik ve ders grafikleri 3B film görünümünden daha önemliyse.
- **Three.js** — Kısa sahnenin web sayfasında etkileşimli çalışması gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Bir ajanla C++ kısa filmi yapacak ve hazır görünüm koddan başlayacaksan.
- ❌ **Kullanma:** Yalnız Windows kullanıyorsan, kod derlemek istemiyorsan veya uzun kurgu düzenleyicisi arıyorsan.
