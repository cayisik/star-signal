# mazat — oyunlar için iskeletli VRM karakter düzenleyicisi

**Repo:** https://github.com/maravillalabs/mazat · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Mazat, oyunlar için Chibi, Anime veya PS2 tarzında iskeletli karakter hazırlatan bir düzenleyicidir. Tarayıcıda saç, yüz, kıyafet ve renk seçer; sonucu VRM olarak alırsın. Düzenlenebilir proje JSON dosyasında kalır. Masaüstü paketiyle çevrimdışı kullanabilir veya ajanla var olan karakterin çeşitlerini üretebilirsin.

İlk seçim yüz veya saç değil, stildir. Chibi büyük baş ve küçük beden, Anime daha ayrıntılı yüz ve saç, PS2 ise düşük ayrıntılı eski oyun görünümü verir. Sonra beden, kıyafet ve aksesuar eklenir. Anime tarafında sol ve sağ bileğe farklı eşya koymak gibi küçük ayrılıklar da mümkündür.

İki dosyayı birlikte düşünmek gerekir. `.avatar.json` sonraki düzenleme için proje, `.vrm` ise oyuna giren sonuçtur. Yalnız VRM'yi saklarsan kumaş katmanlarını ve boyayı aynı kolaylıkla geri alamazsın. Buna karşılık proje dosyası özel modeli içine gömebildiği için herkese açık bir ayar dosyası sayılmamalıdır.

## Kullanım alanları
- Oyundaki yan karakter çeşitlerini hazırlamak.
- Kostüm renklerini aynı karakterde karşılaştırmak.
- VRM modelini Three.js, Unity veya Godot'a taşımak.
- Ajanla küçük kıyafet değişikliği yapmak.
- Oyun prototipinde aynı iskeleti kullanan köylü ekibi çıkarmak.
- Takım için kostüm paletlerini yan yana göstermek.
- Karakterin küçük telefon ekranında okunup okunmadığını sınamak.

## Avantajlar
- **Hızlı başlangıç:** hazır beden, saç ve kıyafetler var.
- **Projeyi sonra düzenleyebilirsin:** `.avatar.json` katmanları koruyor.
- **Oyun kamerası denemesi:** modeli hazır sahnede uzaktan görebilirsin.
- **MIT kaynak ve ticari karakter kullanımı** belirtiliyor.
- **Geniş hazır kitaplık:** 1.4 sürümünde 60 düzenlenmiş saç, 12 gözlük ve 36 aksesuar bulunuyor; yalnız renk değiştirmekle kalmıyorsun.
- **Küçük değişikliği koruyor:** ajana yalnız kapüşonlu kumaşı değiştirme, kenar ve ayakkabıyı bırakma talimatı verebiliyorsun.
- **Oyun içi önizleme var:** Canopy Walk sahnesine dışa aktardığın karakteri koyup uzaktan yürürken görebiliyorsun.
- **Düzeltmeler belgelenmiş:** 1.4.1'de etek kumaşının bacak arasında toplanması giderilmiş ve eski projeyi yeniden aktarmak gerektiği açıkça yazılmış.

## Dezavantajlar
- **Üç tarz odağı var:** gerçekçi insan veya özel yaratık için sınırlı.
- **VRM geri açılınca her katman dönmez;** `.avatar.json` dosyasını kaybetme.
- **Dış saç ve kıyafetin lisansı ayrıdır;** ticari projede kaynağını yaz.
- **Motorun VRM desteği gerekebilir:** her oyun motoru aynı saç ve gölgeyi göstermez.
- **Masaüstü paketi Python, ajan aracı Node.js ister;** paylaştığın JSON gömülü modelini de içerebilir.
- **Depo büyük:** yaklaşık 13.800 dosya, yalnız birkaç hazır parçaya ihtiyacı olan kişi için ağır bir klondur; masaüstü paketi daha uygun olabilir.
- **PR kabul edilmiyor:** topluluk çatallayabilir ama düzeltmeyi doğrudan ana projeye gönderemez. Bakım kararı küçük ekibe bağlıdır.
- **Hazır kitaplık benzerlik getirir:** aynı saç ve yüz başka oyunda da görülebilir. Ana karakterde ayrı biçim ve doku çalışması gerekir.
- **Oyun performansı otomatik ayarlanmaz:** ayrıntılı saç, saydam gözlük ve ayrı gölge aynı ekranda çok karakterle ağırlaşabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **229** · Fork: **56** · Açık issue/PR: **0** · Son commit: [2026-12-30](https://github.com/maravillalabs/mazat/commit/9b1d42a93d1ac96f98878bb40704cdbf3b2e0862) · Son sürüm: [studio-9b1d42a93d1a](https://github.com/maravillalabs/mazat/releases/tag/studio-9b1d42a93d1a) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/maravillalabs/mazat)
- Değerlendirme (2026-12-30): **aktif** — 17 Aralık 2026'da açıldı ve sık masaüstü paketi yayımlıyor; açık kayıt görünmüyor. Belgeler incelendi, karakter dışa aktarılmadı.

## Best practices
- **Senaryo:** İlk karakter → **Nasıl kullanılır:** Düşük ayrıntılı kıyafet seç, VRM'yi hedef motora alıp saç ve omuz hareketini kontrol et.
- **Senaryo:** Çeşitler → **Nasıl kullanılır:** Ajana yalnız kumaş rengini değiştirmesini söyle, eski proje dosyasını ayrı sakla.
- **Senaryo:** Paylaşım → **Nasıl kullanılır:** JSON içinde özel model veya lisanslı doku olup olmadığını kontrol et.
- **Senaryo:** Stil kararı → **Nasıl kullanılır:** Üç tarzı aynı oyun kamerasında gör. Yakın portrede güzel duran saç, yirmi metre uzakta ayrıntısız bir leke gibi kalabilir.
- **Senaryo:** Motor denemesi → **Nasıl kullanılır:** VRM'yi Unity veya Godot'a al, koş, otur ve başı çevir. Etek, omuz ve saçın bedene girdiği hareketi yaz.
- **Senaryo:** Dosya düzeni → **Nasıl kullanılır:** Karakter adı ve sürümüyle hem JSON hem VRM sakla. Oyundaki dosyayı değiştirmeden önce hangi projeden çıktığını bul.
- **Senaryo:** Toplu çeşit → **Nasıl kullanılır:** Beş ortak kıyafet, üç palet ve iki saç seç. Bütün eşyaları rastgele birleştirip hatalı kesişen kombinasyonu oyuna koyma.
- **Senaryo:** Ajan sınırı → **Nasıl kullanılır:** Tek değiştirme ve yeni dosya adı ver. Çıktıda dokunulmaması istenen kumaşın rengini ve parça sayısını asıl projeyle karşılaştır.
- **Senaryo:** Lisans listesi → **Nasıl kullanılır:** Dışarıdan eklenen saç, logo ve doku için kaynak ve izin yaz. Mazat ile üretmek, üçüncü taraf parçayı MIT lisansına dönüştürmez.

## Alternatifler
- **VRoid Studio** — Anime saç ve yüzünü daha ayrıntılı çizeceksen.
- **humanoit** — Gerçekçi beden, giysi kalıbı ve daha geniş çıktı istiyorsan.
- **Blender** — Özgün karakter geometrisini elle kuracaksan.
- **CharMorph** — Blender içinde açık kaynak insansı biçim ve karakter düzenlemek istiyorsan.
- **MakeHuman** — Daha gerçekçi temel bedeni ücretsiz araçta hazırlayacaksan.

## Karar özeti
- ✅ **Kullan:** Oyun için üç hazır tarzdan birinde hızlı ve düzenlenebilir VRM karakter istiyorsan.
- ❌ **Kullanma:** Gerçekçi portre, tamamen özgün geometri veya her motorda aynı görünüm gerekiyorsa.
