# TsubuNova — Tarayıcıda çevrimdışı 3B oyun efektleri tasarlayan editör

**Repo:** https://github.com/HarukiExplorer/TsubuNova · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
TsubuNova, oyunlar için kıvılcım, duman, ışın ve büyü efekti hazırlayan bir tarayıcı düzenleyicisidir. 256 parçayı birleştirebilir veya 88 hazır efektten başlayabilirsin. Efekti döndürür, ağır çekimde izler ve ses ekleyebilirsin. Sonucu Unreal, Unity, Godot paketi ya da şeffaf PNG kareleri olarak alırsın. İndirilen sürüm internetsiz çalışır.

Çalışma parçalardan kurulur. Hazır bir birleşim açarsın, rengini, hızını veya katmanlarını değiştirirsin ve sahneyi döndürerek her yönden bakarsın. "Playtest" kipinde beceriyi basılı tutup şarj eder, nişan alır ve bırakırsın; böylece efektin yalnız güzel mi, yoksa oynarken de okunur mu olduğunu görürsün. Vuruşu sonradan yavaşlatıp aynı çarpma anını tekrar oynatabilirsin.

Web sayfası denemek, indirilen sürüm ise üretmek içindir. Motor paketi, PNG kareleri ve ajan bağlantısı indirilen sürümde çalışır. Windows için hazır başlatıcı var; diğer sistemlerde Node.js ile küçük bir yerel sunucu açılır.

## Kullanım alanları
- 2B oyun için duman animasyonu hazırlamak.
- Büyünün hazırlık, atış ve çarpma anını tasarlamak.
- Aynı efekti üç oyun motorunda denemek.
- Ajanla MCP üzerinden efekt çeşitleri üretmek.
- Oyun tasarım belgesine şeffaf arka planlı efekt örneği koymak.
- Buz, su yansıması ve şimşek gibi çarpmaları yan yana karşılaştırmak.
- Kodlama bilmeyen tasarımcıya zamanlama denemesi yaptırmak.

## Avantajlar
- **Hazır başlangıç bol:** 88 birleşim ve 10 düzenlenebilir beceri var.
- **Motor bağımsız:** Unreal, Unity, Godot ve PNG çıktısı veriyor.
- **Vuruş yeniden oynatılır:** aynı girdiyi kaydedip çarpma anını inceleyebilirsin.
- **Temel kullanım çevrimdışı ve anahtarsız;** lisans MIT.
- **Hazır kareler doğrudan indirilebilir:** 88 birleşimin her biri için 64 karelik şeffaf PNG dosyası arşivde geliyor. Düzenleyiciyi hiç açmadan 2B oyunda deneme yapabilirsin.
- **Proje düzenlenebilir kalıyor:** JSON veya düzenlenebilir PNG saklayıp başka bilgisayarda sürdürebiliyorsun; yalnız bitmiş video vermiyor.
- **Ses aynı yerde ayarlanıyor:** isteğe bağlı Stable Audio 3 ile becerinin her aşaması için yerel ses üretip görüntüyle birlikte dinleyebiliyorsun.
- **Motor örneği çalışır durumda:** Unreal Blueprint, Unity Prefab ve Godot sahnesi veriliyor. Ayarların doğru aktarıldığını kendi oyununa dokunmadan görebilirsin.

## Dezavantajlar
- **Web demosu sınırlı:** motor paketi, PNG atlası ve MCP için yerel sürüm gerekir.
- **WebGL 2 ister;** Mac ve Linux'ta Node.js 22.15+ ile başlatılır.
- **Kayıtlar 30 saniyeyi geçemez;** PNG karelerinde kamera açısı sabitlenir.
- **Yapay zekâ ses üretimi ayrı kurulum:** Python, model erişimi ve ek disk ister.
- **Uyumluluk denetimi oyununu test etmez:** performans ve görünümü motorda kontrol etmelisin. Arayüzde Türkçe yok.
- **Katman sayısı sınırlı:** proje başına en çok 24 katman var. Çok aşamalı bir final sahnesini birkaç ayrı efekte bölmen gerekir.
- **Kare dosyaları büyüyebilir:** 64 kareyi yüksek çözünürlükte almak bellek kullanımını hızla artırır; telefonda daha az kare veya motor içi parçacık daha uygun olabilir.
- **Mermi havuzu küçük:** örnek pakette bir havuzda en çok sekiz atış var. Kalabalık savaş sahnesi için kendi yönetim kodunu yazman gerekir.
- **Tarayıcı verisine güvenme:** beğendiğin ses ve ayarlar tarayıcıda saklanabiliyor. Geçmişi temizlersen dışa aktarmadığın iş kaybolabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **522** · Fork: **56** · Açık issue/PR: **1** · Son commit: [2026-12-30](https://github.com/HarukiExplorer/TsubuNova/commit/67954b354f3043e28263e00df5db0811a2352315) · Son sürüm: [v5.1.0](https://github.com/HarukiExplorer/TsubuNova/releases/tag/v5.1.0) (2026-12-26) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/HarukiExplorer/TsubuNova)
- Değerlendirme (2026-12-30): **çok aktif** — 15 Aralık 2026'da açıldı, 5.1.0 yayımlandı, tek açık PR var. Belgeler incelendi, efekt dışa aktarılmadı.

## Best practices
- **Senaryo:** İlk efekt → **Nasıl kullanılır:** Moon Garden'ı aç, tek renk ve hız değiştir, sonra JSON olarak sakla.
- **Senaryo:** 2B oyun → **Nasıl kullanılır:** Kamera açısını oyundaki görünüme sabitle, 64 karelik PNG'nin bellek boyutunu ölç.
- **Senaryo:** Motor testi → **Nasıl kullanılır:** Önce verilen örnek sahneyi çalıştır, sonra aynı anda 20 efektle kare hızına bak.
- **Senaryo:** Okunurluk → **Nasıl kullanılır:** Efekti açık, koyu ve kalabalık üç arka planda izle. Oyuncu çarpma anını yarım saniyede fark edemiyorsa parçacık eklemek yerine parlaklık ve süreyi değiştir.
- **Senaryo:** Üç aşama → **Nasıl kullanılır:** Hazırlık, atış ve çarpma için ayrı süre yaz. Çarpma işaretini oyunun hasar koduna bağla; animasyonun bitmesini bekleme.
- **Senaryo:** 2B aktarım → **Nasıl kullanılır:** Önce 32 kareyi dene, sonra 64 ile yan yana oynat. Fark görünmüyorsa küçük olanı kullan ve atlasın kenar boşluğunu kontrol et.
- **Senaryo:** Ajan kullanımı → **Nasıl kullanılır:** MCP ile tek seferde bir değişiklik iste ve önceki projeyi sakla. Açık bir PR, tam proje yanıtında bazı elle yazılmış alanların silinebildiğini düzeltiyor.
- **Senaryo:** Ses modeli → **Nasıl kullanılır:** Kurulumdan önce model izni, disk alanı ve lisansını kontrol et. Üretilen sesi oyunda kullanacaksan hangi model ve istemden çıktığını dosya yanına yaz.
- **Senaryo:** Sürüm → **Nasıl kullanılır:** Arşivi `SHA256SUMS.txt` ile doğrula ve paketi oyunla birlikte sabitle. Yeni sürümde aynı projeyi açıp görünüm farkına bakmadan güncelleme.

## Alternatifler
- **Niagara** — Yalnız Unreal içinde ayrıntılı efekt yapacaksan.
- **Unity VFX Graph** — Bütün üretimin Unity'deyse.
- **pixelfx** — Piksel tarzında 2B efekt yetiyorsa.
- **EffekseerForWebGL** — Web oyununda Effekseer efektlerini doğrudan oynatacaksan.
- **PopcornFX** — Birden çok motor kullanan stüdyoda ticari destekli bir efekt aracı arıyorsan.

## Karar özeti
- ✅ **Kullan:** Tek efekti farklı motorlara taşımak veya hızlıca oyun efekti fikri üretmek istiyorsan.
- ❌ **Kullanma:** Yalnız web demosuyla paket almak, uzun sahne hazırlamak veya motora özgü ince ayar yapmak istiyorsan.
