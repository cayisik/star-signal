# humanoit — Tarayıcıda 3B karakter, saç ve giysi tasarımı

**Repo:** https://github.com/azakhary/humanoit · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Humanoit, 3B karakterin yüzünü, saçını, giysisini ve temel animasyonunu tek tarayıcı sekmesinde düzenleten açık kaynak bir düzenleyicidir. Yüzü işaretçilerle şekillendirir, saç tutamlarını tek tek tarar ve keser, giysiyi iki boyutlu kalıptan dikersin. Vücut ölçüsünü değiştirince kıyafetin nasıl oturduğunu aynı projede yeniden görürsün. Gerçekçi karakterin yanında anime şablonu da var. Kumaş simülasyonu ve 3B saç üretimi gibi ağır işler, bilgisayara kurulan Companion adlı yardımcı uygulamayla çalışır.

Dört ana çalışma alanı vardır: yüzü işaretçilerle çekiştirdiğin Sculpt, saç tutamlarını seçip boyadığın Groom, kalıp panellerini düzenlediğin Pattern ve parmak ucundan bileğe kadar uzunlukları kontrol ettiğin Measure. İlk proje için hazır karakter Petite açılır. Boyu sabitleyip diğer ölçüleri değiştirir, `F` ile gövdeyi ekrana sığdırırsın. Yapay zekâ ajanı da MCP üzerinden bağlanabilir; eşleşme için editörün verdiği tek kullanımlık kod gerekir.

## Kullanım alanları
- Oyun veya kısa film için aynı karakterin yüz ve saç varyasyonlarını hazırlamak.
- Bir ceket veya eteği farklı vücut ölçülerinde denemek.
- Saçın yakayla veya yüzle kesiştiği yerleri erken bulmak.
- Karakteri GLB olarak alıp oyun motoruna ya da Blender'a taşımak.
- Ön, üç çeyrek, yan ve arka görünümlü karakter sayfası çıkarmak.
- MetaHuman, Ornatrix ve Marvelous Designer mantığını tek yerde öğrenmek.
- Ajana MCP üzerinden küçük düzenlemeler yaptırmak.
- Hazır duruş ve parmak pozlarını karakter üzerinde denemek.

## Avantajlar
- **Üç iş tek projede:** vücut, saç ve giysi arasında dosya taşımadan çalışırsın.
- **Ölçüyle kontrol:** boyu sabitleyip diğer ölçüleri değiştirebilir, hedef ve sonuç değerlerini CSV alabilirsin.
- **Zengin çıktı:** düzenlenebilir `.humanoit`, pozlu veya iskeletli GLB, OBJ, PNG ve karakter sayfası.
- **Tarayıcıda başlar:** basit yüz, saç ve kalıp düzenlemesi için yerel önizleme Companion istemiyor.
- **Türkçe belge var:** README'nin Türkçe sürümü `docs/tr.md` dosyasında.
- **Kod MIT lisanslı:** düzenleyici ve Companion kodu serbestçe değiştirilebilir.
- **Dosyaların yeri belli:** Companion'ın indirdikleri `~/Humanoit` altında toplanıyor, `HUMANOIT_HOME` ile değiştirilebiliyor.
- **Karakter dosyası olmadan test edilir:** `npm run test:public` katkı vereceklerin lisanslı modelleri indirmeden kodu sınamasını sağlıyor.
- **Geri dönülebilir hareket denemesi:** animasyonu durdurup beğendiğin kareyi tutabilir veya Esc ile ilk poza dönebilirsin.

## Dezavantajlar
- **MIT her şeyi kapsamaz:** modeller, veriler, görseller ve üçüncü taraf parçalar ayrı koşullara bağlı. Dışa aktardığın karakteri satmadan önce `LICENSES.md` dosyasına bak.
- **Kurulum iki adımlı:** Node.js 22.12+ gerekir, kurulum betiği karakter dosyalarını yayıncı koşullarını onaylatarak indirir; ilk açılışta yaklaşık 83 MB daha iner.
- **Ağır özellikler tarayıcıda değil:** kumaş simülasyonu ve 3B saç üretimi Companion ile uygun donanım ister.
- **Tarayıcı kısıtı:** masaüstü Chrome veya Edge için hazırlanmış.
- **Bazı özellikler dış hizmete bağlı:** Nano Banana ve Tripo gibi sağlayıcılar anahtar ister ve ücret doğurabilir; bağlantıyı kesmek gönderilmiş işi durdurmaz.
- **Kurulum pürüzleri sürüyor:** açık kayıtlarda Python indirme hatası ([#207](https://github.com/azakhary/humanoit/issues/207)) ve Webroot'un derlenmiş dosyayı karantinaya alması ([#191](https://github.com/azakhary/humanoit/issues/191)) var.
- **Tek kişinin projesi:** Avetis Zakharyan başlatmış ve sürdürüyor; biriken PR kuyruğu inceleme hızını sınırlayabilir.
- **Düşük çokgenli oyun modeli belirsiz:** bu konuda açık bir soru var (#244); mobil oyunda modeli ayrıca sadeleştirmen gerekebilir.
- **VRM ifadeleri çakışabiliyor:** yüz ifadeleriyle ilgili kayıt açık (#245), sanal yayıncı karakteri için önce tek ifadeyi dene.
- **Depo çok büyük:** 3.000'den fazla dosya var; kaynakta aradığın bölümü bulmak zaman alır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **8.950** · Fork: **1.302** · Açık issue/PR: **44** · Son commit: [2026-12-30](https://github.com/azakhary/humanoit/commit/9d20ce218584fd5d6663d3d4cdbd76bc00de18ef) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/azakhary/humanoit)
- Değerlendirme (2026-12-30): **çok aktif, çok genç** — 15 Aralık 2026'da açıldı ve günde birden çok değişiklik alıyor; GitHub sürümü yok. Açık kayıtların çoğu bekleyen katkılar. Belgeler incelendi, düzenleyici yerelde kurulup denenmedi.

## Best practices
- **Senaryo:** İlk karakter → **Nasıl kullanılır:** Önce humanoit.dev'deki düzenleyiciye bak. Yerelde Petite ile başla, boyu sabitle ve tek seferde yalnız bir ölçü değiştir.
- **Senaryo:** Giysi kontrolü → **Nasıl kullanılır:** Kalıbı en dar ve en geniş vücutta dene, Wireframe görünümünde kesişmeleri ara; simülasyonu en sona bırak.
- **Senaryo:** Oyun motoruna aktarım → **Nasıl kullanılır:** Pozlu model ile animasyon iskeleti ayrı seçenektir; animasyon için "Animation rig" GLB'sini al ve motorda önce tek klip dene.
- **Senaryo:** Dosya güvenliği → **Nasıl kullanılır:** Her dışa aktarmadan önce `.humanoit` projesini kaydet. Sürüm olmadığından kullandığın commit'i de not et.
- **Senaryo:** Ücretli sağlayıcı kullanımı → **Nasıl kullanılır:** Harcama sınırını sağlayıcının kendi panelinden koy ve önce tek küçük iş gönder.
- **Senaryo:** Ajanla çalışma → **Nasıl kullanılır:** Eşleşme kodunu yalnız editör açıkken ver, ajandan önce projeyi incelemesini iste ve her değişiklikten sonra kaydet.
- **Senaryo:** Ölçü kontrolü → **Nasıl kullanılır:** Measure görünümünde kılavuzu aç, Wireframe'e geçip ölçünün gerçekten hangi noktalardan geçtiğine bak.
- **Senaryo:** Anime karakter → **Nasıl kullanılır:** Şablonu açtıktan sonra beden ve yüzü ayrı ayrı uygula, ardından çizim ayarını ve görüntüleyiciyi seç; sırayı atlamak eksik görünüm bırakabilir.

## Alternatifler
- **Blender** — Sahne, ışık, modelleme ve animasyonun tamamını tek ücretsiz araçta istiyorsan.
- **MetaHuman Creator** — Unreal içinde fotogerçekçi insan üretmek ana işinse.
- **Marvelous Designer** — Üretim kalitesinde kalıp ve kumaş çalışacaksan.
- **mazat** — VRM karakterleri oyun için düzenlemek yetiyorsa.
- **VRoid Studio** — Anime tarzı VRM karakteri daha oturmuş ve kolay bir araçla hazırlamak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Karakterin yüzünü, saçını ve kıyafetini birlikte denemek istiyor, genç bir aracın sık değişmesini kabul ediyorsan.
- ❌ **Kullanma:** Kurulumsuz kumaş simülasyonu, oturmuş bir üretim hattı veya lisansı tek satırda net karakter dosyaları arıyorsan.
