# nightglass-afterstrike — Three.js için zamanlanmış 11 saldırı efekti

**Repo:** https://github.com/kevintngo/nightglass-afterstrike · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Nightglass Afterstrike, Three.js ile hazırlanmış 11 oyun saldırı efektini kaynak koduyla sunar. Kılıç izi, patlama ve kamera hareketi gibi parçalar zaman çizgisinde çalışır. Hazır oyun değildir; efektleri inceleyip kendi sahnene uyarlayabileceğin bir örnek paketidir.

İki koleksiyon vardır. II, aynı avluda geçen altı kısa saldırı ve 21 oyun işareti; III ise beş farklı sahne, 26 saniye ve 69 işaret içerir. Oyuncuya hasar verme anı bu işaretlerden gelir. Örneğin çanın önce iki dalga üretip sonra yere düşmesi, tek "animasyon bitti" olayından daha doğru zamanlama sağlar.

Kendi oyununda sahneyi ve kamerayı sen verirsin. `cast()` saldırıyı başlatır, `update()` her karede ilerletir. Modül kendi gölgelendiricisini ve ses üreticisini taşır, ancak örnek sessizdir. Web Audio bağlantısını ayrıca eklemezsen sesin oyunda kendiliğinden çalacağını varsaymamalısın.

III koleksiyonundaki beş saldırı Crownfall, Razor Noon, Slipstitch, Split Second ve Afterbell adını taşır. Her birinin zamanlaması farklı olduğu için yalnız renge bakarak seçmek yanıltır. Aynı kılıç vuruşu bir oyunda hızlı kombo, diğerinde uzun hazırlık isteyen güçlü saldırı olabilir. İşaret dosyasını JSON olarak alıp hangi karede kaç vuruş bulunduğunu okuyabilirsin.

## Kullanım alanları
- Tarayıcı oyununa saldırı efekti uyarlamak.
- Vuruş zamanlamasını öğrenmek.
- Kısa aksiyon sahnesi denemek.
- Three.js ışık ve parçacık kodunu incelemek.
- Bir vuruşun 24 kare üzerinden hangi anda okunur hâle geldiğini çalışmak.
- Kristal, su ve taş gibi farklı malzeme tepkilerini kıyaslamak.
- Oyun toplantısında karakter olmadan yalnız saldırı gücünü göstermek.

## Avantajlar
- **On bir örnek:** hafif ve ağır saldırılar yan yana karşılaştırılabiliyor.
- **Vuruş anları yazılı:** 90 işaret, hasar ve ses eklemeyi kolaylaştırıyor.
- **Çevrimdışı görüntüleyici:** efektler internetsiz izlenebiliyor.
- **MIT lisansı:** kendi oyununda değiştirip kullanabilirsin.
- **Kare kare inceleme var:** virgül ve noktayla 24 fps adımlayıp köşeli parantezle sonraki vuruşa geçebiliyorsun.
- **Bölümden ayrılabiliyor:** Isolate seçeneği sahnenin güzel zeminini gizliyor. Efektin boş oyunda da okunup okunmadığını görebiliyorsun.
- **Ses dosyası alınabiliyor:** `npm run audio`, on bir ayrı 48 kHz stereo WAV üretiyor; kendi ses programında yeniden karıştırabilirsin.
- **Testler zamanı da denetliyor:** yalnız kodun açılması değil, geometri, ileri sarma ve vuruş anı ayrı kontrol ediliyor.

## Dezavantajlar
- **Parlak ışık içerir:** hızlı yanıp sönme ve kamera hareketi bazı kişilere zarar verebilir.
- **Koordinatlar ortak değil:** II ve III numaralı saldırılar farklı düzen kullanıyor; doğrudan değiştirmek kaydırabilir.
- **Oyuna ekleyince sessiz başlar:** ses üreticisi modülün içinde, ama Web Audio bağlantısını sen kurarsın.
- **Sürüm hassas:** örnekler three 0.187.0 ve Node 22.12+ hedefliyor.
- **Bakım belirsiz:** bütün geçmiş tek güne ait.
- **Dünya ölçüsü oyunundan farklı olabilir:** başlangıçta güzel görünen beş metrelik halka, küçük karakterinin bütün ekranını kaplayabilir.
- **Birden çok aynı saldırı ağırlaşabilir:** gösteri tek saldırı üzerinden ayarlanmış; on oyuncunun aynı anda kullanması yeni ekran kartı ölçümü ister.
- **Ses varsayılan olarak sessiz kalır:** birleştirme örneğindeki Web Audio adımını atlarsan modül içindeki ses üreticisi oyuncuya bir şey duyurmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **180** · Fork: **29** · Açık issue/PR: **0** · Son commit: [2026-12-17](https://github.com/kevintngo/nightglass-afterstrike/commit/f79f9874764a84ff2ccf8a0191d762327a26aa7e) · Son sürüm: yok · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/kevintngo/nightglass-afterstrike)
- Değerlendirme (2026-12-30): **durgun** — 17 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler incelendi, efektler çalıştırılmadı.

## Best practices
- **Senaryo:** İlk uyarlama → **Nasıl kullanılır:** Tek saldırıyı boş sahneye al, konum ve ölçek düzgünse karakterine bağla.
- **Senaryo:** Hasar zamanı → **Nasıl kullanılır:** Hasarı animasyon süresine değil, dosyadaki vuruş işaretine bağla.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Parlamayı ve ekran sarsıntısını kapatan ayar ekle.
- **Senaryo:** Seçim → **Nasıl kullanılır:** Oyunundaki silahı ve hasar süresini yaz. On bir saldırıyı değil, aynı hisse yakın yalnız ikisini boş arenada karşılaştır.
- **Senaryo:** Koordinat → **Nasıl kullanılır:** II ve III için dönüş ile konumu ayrı sına. Düşmanı kuzey, doğu ve yüksek zemine koyup hasar halkasının gerçekten orada açıldığını gör.
- **Senaryo:** Ses bağlama → **Nasıl kullanılır:** Tarayıcıda oyuncunun ilk tıklamasından sonra Web Audio aç. Görüntü ve ses işaretini yavaş kare hızında da karşılaştır.
- **Senaryo:** Çok oyunculu test → **Nasıl kullanılır:** Aynı saldırıyı on kez başlat, bitince nesne ve gölgelendirici belleğinin geri geldiğini kontrol et. `dispose()` çağrısını unutma.
- **Senaryo:** Güvenli görüntü → **Nasıl kullanılır:** Parlaklık, sarsıntı ve kamera hareketi için ayrı ayar bırak. Bir efektin tamamını kapatmak yerine oyuncunun gerekli bilgiyi görmesini sağla.
- **Senaryo:** Teslim → **Nasıl kullanılır:** `three` sürümünü, saldırı koleksiyonunu ve değiştirdiğin GLSL dosyasını not et. Oyun güncellenirken efekt sessizce farklılaşmasın.
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `npm ci && npm run build` çalıştır, sonra `dist/index.html` dosyasını aç. Kendi oyununa geçmeden hazır sahnenin bilgisayarında akıcı çalıştığını gör.
- **Senaryo:** İlk kullanım → **Nasıl kullanılır:** Saldırı oyunda ilk kez açılırken takılıyorsa önceden hazırlama adımını yükleme ekranında çağır. İkinci saldırının akıcı olması ilk takılmayı gizlemesin.
- **Senaryo:** Vuruş verisi → **Nasıl kullanılır:** Dışa aktarılan işareti oyunun hasar kuralına bağla, süreyi elle ikinci yerde tekrar yazma. Efekt değişince iki kaynağın birbirinden ayrılmasını önlersin.

## Alternatifler
- **three.quarks** — Three.js içinde genel parçacık sistemi istiyorsan.
- **Unity VFX Graph** — Unity'de görsel düzenleyiciyle çalışıyorsan.
- **Effekseer** — Farklı oyun motorlarına efekt taşıyacaksan.
- **VFX-JS** — Oyun saldırısı değil, web sayfasındaki öğelere küçük gölgelendirici efekti istiyorsan.
- **Babylon.js Particle Editor** — Parçacığı görsel ayarlarla ve başka web motorunda hazırlamak yeterliyse.

## Karar özeti
- ✅ **Kullan:** Three.js biliyor ve saldırı zamanlamasını gerçek kod üzerinden uyarlamak istiyorsan.
- ❌ **Kullanma:** Hazır karakter, bölüm ve uzun süreli bakım içeren oyun paketi arıyorsan.
