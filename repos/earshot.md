# earshot — kodlama ajanına sözle tarif edileni koddan ses efektine çeviren CPU'lu üretim ve dinleme araç seti

**Repo:** https://github.com/Leonxlnx/earshot · **Dil:** Python · **Lisans:** MIT (modeller: CLAP Apache-2.0, AST BSD-3-Clause)

## Ne işe yarar?
earshot, kodlama ajanına ses yapar ve yaptığı sesi dinler: ajanın İngilizce tarifini ("three footsteps on gravel", çakılda üç adım) 922 tasarımlık katalogdan (384 aile: arayüz sesleri, günlük foley, ambiyans, oyun sesleri, chiptune, davullar, film/hareket efektleri, üç kısa müzik döngüsü) eşleştirip koddan yeni bir çekim renderlar. Katalogda olmayanı `earshot build` kayıt parçalarından tarif (reçete) kurar — 99 tariflik bir kitapla gelir; sonra dinleme modeliyle sonucu ölçüp neyin tutmadığını söyler. Dinleme ekstrası dosya tarif eder (`describe`), uyumu ölçer (`match`/`rank`), uzun kayıtta en iyi anı bulur (`find`), gerçek kayıt mı kod sentezi mi ayırır (`realness`), film müziğinin saniye saniye analizini ve senkron eleştirisini çıkarır (`timeline`/`critique`). Repoda ses dosyası yoktur; her ses kodla üretilir. CLI, Python paketi, 20 araçlı MCP sunucusu ve Claude Code plugin'i olarak tamamen CPU'da çalışır.

## Kullanım alanları
- Oyun, uygulama ve film için ses efektini sözle isteme: `earshot make "three footsteps on gravel"` tek çağrıda ses üretir
- Katalogda olmayan sesi parçalardan kurma: `earshot build` kayıt parçalarını bulur, reçeteyle dizer, dinleme modeliyle ayarlar
- Ajanın ürettiği arayüz seslerinin kalitesini ölçme: `match`/`rank` verdict ve z skoruyla alternatifleri karşılaştırma
- Uzun kayıtlarda belirli sesi/anı bulma; podcast/video kurgusuna işaret çıkarma
- Ses efektlerini kod olarak saklayıp sürüm kontrolünde deterministik üretme (ses kütüphanesi ikili dosyası yerine)
- Lisans/provenans triyajı: gerçek kayıt mı kod sentezi mi ayırma (`realness`)
- Film sesine senkron/son kontrol: `timeline` cut/cue eşleşmeleri, `critique` "FIX FIRST" maddeleri

## Avantajlar
- Üretim temel kurulumda modelsiz: `make` ~350 MB kurulum (numpy/scipy/soundfile/soxr/numba) getirir, ses yaparken hiçbir şey indirilmez; dinleme ekstrası iki açık modeli (~1,1 GB indirme, ~2,2 GB disk) sabit revizyonla alır, `EARSHOT_OFFLINE=1` ile tamamen çevrimdışı çalışır
- Katalog gerçek kayıtların kodu: 922 tasarımın 309'u 692 kamu malı kayıttan öğrenilmiş, yeni çekimler koddan renderlanır; repoda ses dosyası yok, tüm 922 sesi tarayıcıda dinleyebilirsiniz — üretilen sesler atıfsız ve ticari olarak kullanılabilir
- Dürüst doğrulama sayıları yöntemleriyle: 125 tutulan kayıtta `match` "strong" kararı %98 doğru tür, %61 tam varyant; gerçek/kod ayrımında ROC-AUC 0,92; 60 sn film miksinde efekt bulma %93; yöntem `docs/VALIDATION.md`'de
- Dinleme modeli kendini de sınar: üretilen seslerde kendi modellerinin insan beğenisini öngöremediğini açıkça yazıyor. Formülden icat edilen gerçekçi sesler (adım, yumruk, patlama) başarısız olmuş, kayıtlardan öğrenilenler ise kayıtlar kadar iyi bulunmuş
- Ajan entegrasyonu olgun: 20 MCP aracı, Claude Code plugin'i (iki komut), iki skill; eksik extra'da tek cümlelik `pip install` yönergesi, `doctor` kurulu durumu listeler
- MIT kod, atıflı modeller (CLAP Apache-2.0, AST BSD-3-Clause); film tarafında 252 efektlik kod bankası, kitler, `forge` ve `fit` aynı pakette

## Dezavantajlar
- **Türkçe istek anlamaz:** istekler İngilizce yazılmalı (Almanca yalnız kelime tablosuyla kısmen okunur). 30 Aralık'taki denememizde "three footsteps on gravel" doğru adım sesini verdi; "üç adım çakılda" ise alakasız bir tok ses üretti ve "write it in English" uyarısı döndürdü
- Tek geliştirici baskınlığı ve PR kuyruğu: katkıların ezici kısmı Leonxlnx'te (174; diğerleri ≤6), 24 açık PR birikmiş (1 açık issue) — inceleme kapasitesi tek kişide; v1.0.0 (20 Kasım) sonrası son commit 19 Aralık'ta sponsorluk docs'u, yani sürüm sonrası tempo yavaşlamış
- Ses kalitesi kararı araçta yok: README'nin kendisi, insan beğenisini hiçbir dinleme modelinin öngöremediğini ve seslerin bakımcı tarafından kör olmayan dinlemeyle yargılandığını söyler; en yeni arayüz/film/reçete/`build` sesleri "ölçüldü ama henüz kimse yargılamadı" durumda
- Katalog sabit ve ruh hali tarifi zayıf: `make` 384 aileden seçer; gerçekçi ses yalnızca birilerinin kamu malına bırakıp kaydettiği şeylerde var — ruh hali tarifleri, sesin adını söyleyen isteklerden daha kötü anlaşılıyor. Önceden görülmemiş 220 istekte ilk seçim %69,1, ilk üç seçimden biri %76,4 doğru (geliştirme setlerinde ilk seçim %92–97); konuşma/şarkı/melodi üretmez, enstrümanlar tek nota/kısa figürle sınırlı
- `build` her sese yol değil: dokular ve nabız atan şeyler (arı uğultusu, kamp ateşi, kedi mırlaması) iyi, alkış "henüz taslak" çıkıyor; yeni yüzeyde yağmur/dolu ve başka motordan araç geçişi kurulamamış; uyum dinleme modelinden, insan kulağından değil
- Dinleme sınırları ve maliyet: iki model ~1,1 GB indirme ve 2,2 GB disk ister, 60–90 sn film CPU'da ~1,5 dk sürer; yoğun miks içi etiketler, tür ve ruh hali ipucudur; tat, duygu, lisans, konuşma içeriği ve 14 kHz üstü yargılanamaz
- Kurulum sürtünmesi: PyPI'daki `earshot` adı başka bir projeye ait olduğundan `pip install "earshot @ git+https://..."` gerekir; Linux'ta varsayılan torch indeksi CUDA'lı büyük tekerlek getirir (CPU indeksi önerilir); GUI yok, çıktı terminal/JSON (statik dinleme sayfası hariç)

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **8.167** · Fork: **697** · Açık issue: **1** · Açık PR: **24** · Son commit: [2026-12-19](https://github.com/Leonxlnx/earshot/commit/613c86743cc912c1dbbbf7a8c54ac472184b5b05) · Son sürüm: [v1.0.0](https://github.com/Leonxlnx/earshot/releases/tag/v1.0.0) (2026-11-20) · Son push: 2026-12-19 · Arşiv: hayır · [GitHub](https://github.com/Leonxlnx/earshot)
- Değerlendirme (2026-12-30): **aktif ama sürüm sonrası yavaşlamış** — v1.0.0 20 Kasım'da çıktı, 19 Aralık'tan beri kod değişikliği yok (son commit sponsorluk docs'u); yıldız 22 Aralık'taki 7.624'ten 8.167'ye çıktı, 24 açık PR tek geliştiricide kuyruk oluşturuyor.

## Best practices
- **Senaryo:** Sözle ses üretme → **Nasıl kullanılır:** Temel kurulumla `earshot make "three footsteps on gravel" -o step.ogg` deyin; Türkçe fikri ajana İngilizceye çevirtin; çıktıyı dinleyin, `also:` satırındaki alternatiflere bakın — ilk çağrıda numba derlemesi yavaş olabilir, sonrakiler anında başlar
- **Senaryo:** Katalogda yoksa kurma → **Nasıl kullanılır:** `earshot build` ile parçaları İngilizce adlandırın; uyum ölçümü için `listen` ekstrasını kurun; reçete JSON'u repoda tutun, dinleme modelinin "hâlâ ne eksik" raporunu okuyup bir tur daha ayarlayın (alkış gibi taslaklarda yetinmeyin)
- **Senaryo:** Ajanın ses seçimini doğrulamak → **Nasıl kullanılır:** `earshot match dosya.ogg "a deep thocky mechanical keyboard press" --alts "..."` ile verdict ve z'yi okuyun; "strong"u tek başına yeterli saymayın, alternatifleri de karşılaştırın
- **Senaryo:** Çevrimdışı/gizlilik → **Nasıl kullanılır:** `earshot doctor --fetch` ile modelleri önceden indirin, sonra `EARSHOT_OFFLINE=1` kullanın; önbellek bozulursa araç sessizce yeniden indirmez, hatayı görürsünüz
- **Senaryo:** Ajan entegrasyonu → **Nasıl kullanılır:** MCP'yi `EARSHOT_THREADS=3` ile kaydedin ve ilk çağrıda model yüklemesi için istemci zaman aşımını artırın; `llm` eleştirisi için API anahtarını ortam değişkeninden verin

## Alternatifler
- **music-skill** — ses efekti değil enstrümantal müzik (MIDI/stem/loop) istiyorsanız
- **Freesound + kulak** — insan seçimi ve hazır kayıt kütüphanesi istiyorsanız; ajan entegrasyonu ve deterministik kod çıktısı yok
- **CLAP/AST doğrudan** — daha düşük seviye; ölçüm/verdict ve katalog katmanını kendiniz kurarsınız
- **iZotope RX** — profesyonel ses onarımı ve GUI istiyorsanız; ücretli, ajan dostu değil, kod çıktısı yok
- **Sonic Pi / SuperCollider** — kodla ses üretimi istiyorsanız; hazır katalog, dinleme modeli ve ajan ölçüm katmanı yok

## Karar özeti
- ✅ **Kullan:** Ajanla yürüyen oyun/uygulama/film projende sözle arayüz ve foley sesi üretmek, katalog dışı sesi parçalardan kurmak, CPU-only yerel çalışmak ve senkron/uyum gibi ölçülebilir kontrolleri otomatikleştirmek istiyorsan.
- ❌ **Kullanma:** Türkçe isteklerle doğrudan çalışmasını bekliyorsan; Yaratıcı ses tasarımı kararını (tat, marka tonu, ruh hali) ajanın vermesini bekliyorsan; konuşma/şarkı/melodi üretimi ya da müzikal besteleme istiyorsan (üç kısa döngü dışında müzik yok); 14 kHz üstü kritikse; ya da GUI'li bir ses editörü arıyorsan.
