# ashen-engine — Windows PC'de yerel ajanla 3D film üretmeye yönelik, Python/OpenGL tabanlı sinematik prosedürel sahne render'ı

**Repo:** https://github.com/nkieswetter/ashen-engine · **Dil:** Python · **Lisans:** Apache-2.0 (özgün yazılım + rehber) + CC BY 4.0 (adlandırılmış görseller/dokular)

## Ne işe yarar?
Ashen Engine, adım adım kod yazmadan "izleyici ne görsün?" sorusuyla 3D film üretmek için tasarlanmış bir çekirdek: `ashen_core` adıyla pip'e kurulabilen, OpenGL 3.3 ile arayüzsüz (offscreen) render yapan bir Python paketi. Sahne API'si (kutu, silindir, lathe, halka, üçgen mesh, malzeme, güneş/gölge, gökyüzü, yansımalı zemin, kamera) ve `render` / `sequence` komutlarıyla PNG kareleri ve WebM film üretiyor. Repo ayrıca yerel bir kodlama ajanına okutulmak üzere yazılmış rehberler içeriyor; ajan önce donanımı doğrular, izin ister, kurulum yapar, tek bir "çekim" (take) üretir ve kullanıcının yönlendirmesiyle yeni sürümler çıkarır. İki hazır film var: çekirdekle 5 saniyelik bakır halka gün batımı ve ayrı Bridge paketiyle 8 saniyelik taş kemerden geçip yanan şehre uçuş.

## Kullanım alanları
- Kodlama ajanına "bu sahnede şunu göster" diyerek kısa sinematik 3D klipler yönetmek (konuşma diliyle yönetmenlik; film sessiz)
- Örnek dünya üzerinde ışık, kamera, renk, saat, yansıma gibi kontrolleri değiştirip varyasyon (take) üretmek
- API ile kendi prosedürel sahnelerini dogrudan Python'da kurmak (`Scene`, `Camera`, `Renderer`, `Material`)
- Küçük bir 3D render motorunun (gölge haritası, malzeme yaklaşımı, sıralı çizim geçişleri) sade bir uygulamasını incelemek veya genişletmek
- Yerel bir ajanın "izin isteyerek, doğrulayarak, dosyaları saklayarak" nasıl bir kurulum ve üretim akışı yürütebileceğine örnek dokümantasyon olarak bakmak
- Eğitim/demo: AI destekli üretimde güvenlik doğrulaması (SHA-256, kilitli paketler) ve sürüm saklama disiplinini göstermek

## Avantajlar
- **Hedef kitleye net:** "Ajan rehberliğinde film yap" akışı baştan sona yazılmış (`AGENTS.md`, `START_HERE.md`, `TESTING.md`): önce onay, sonra doğrulama, en sonda izleme ve tekrar yönlendirme.
- **Küçük ve okunabilir çekirdek:** ~107 dosyalık repo; çekirdek modüller yaklaşık 600 satır Python (cli 64, renderer 173, scene 146, geometry 83, output 37, ordered_v1 115) ve 6 GLSL shader'ı
- **Bağımsız çalışır:** hesap, ödeme, bulut gerekmez; kurulumdan sonra yerelde internetsiz çalışır; çıktılar PNG + sessiz WebM
- **Sıkı tedarik zinciri yaklaşımı:** sürüm paketleri için bağımsız SHA-256 parmak izleri, kilitli wheel'ler (`windows-build.lock`, `windows-runtime.lock`), imza ve pip doğrulaması, yalnız PyPI dosya alan adları
- **Dürüst kapsam:** `API.md` motorun sınırlarını açıkça yazıyor (saydam hacim yok, doku yükleyici yok, fiziksel sıvı yok, CPU-only mod yok, özel shader eklentisi yok)
- **Kullanım hakları net:** Apache-2.0 yazılım/rehber + CC BY 4.0 görseller; üretilen kendi filmini satabilme/sergileyebilme ve türetilmiş dünyayı paylaşabilme kuralları `WHAT_CAN_I_DO.md`'de örnekli

## Dezavantajlar
- **Çok yeni ve tek kişilik:** 21 Aralık 2026'da açılmış (2 günlük), 99 yıldız, 28 fork; 3 commit + 1 bot commit'i, 1 açık issue (`#3`, Linux x64 desteği isteği). Bakım/güvenlik geçmişi neredeyse yok; README "AI-assisted development" diyor
- **Platform ve ortam kısıtı sıkı:** yalnız Windows x64, CPython 3.14.10+ (tam 3.14 serisi) zorunlu; masaüstü OpenGL 3.3, depth texture ve 4x sample şart; desteklenen CPU-only film modu veya cihaz seçici yok
- **Hâlâ ön sürüm:** sürüm v0.1.0rc6 (prerelease) ve sürüm etiketi/dal geçmişi çok sığ; arayüz kararlılığı, geriye uyum ve performans garantisi yok
- **Depoda yalnız Core kaynağı var:** repodaki `Ashen Core` klasörü 107 dosya; 8 saniyelik Bridge uçuşu 72 MB'lık ayrı sürüm varlığı (`Ashen-Bridge-0.1.0rc6.zip`) ve ayrı belgeler (`BRIDGE.md`) gerektiriyor; repoyu indiren biri ikinci filmi doğrudan göremez
- **Renderer yetenekleri kısıtlı:** standart sahne API'sinde saydam hacim, doku yükleyici, fiziksel sıvı ve keyfi shader eklentisi yok; `ordered_v1` modülü yalnız güvenilen koda açık ve stüdyo araçları varsayılmıyor
- **Ağır ajan rehberi, dar yazılımcı yüzeyi:** repo bir kütüphaneden çok "ajana talimat seti"; ajan olmadan elle kurulum yapmak isteyen için dokümantasyon yoğun (PowerShell adımları, lisans/atıf kuralları), ayrıca otomatik test kapsamı 12 renderer + 5 launcher + 3 ordered-pass testiyle sınırlı
- **Sessiz film ve sınırlı çıktı:** filmlere ses parçası dahil değil; ses, müzik ve dış görselleri kullanıcı kendisi ekleyip haklarını temizlemek zorunda

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **99** · Fork: **28** · Açık issue/PR: **1** (yeni) · Son commit: **2026-12-22** · Son sürüm: **v0.1.0rc6** (2026-12-21, prerelease) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — iki günlük repo, 2026-12-22 son commit'i aldı ve tek yazarlı ilerliyor; "aktif" yalnızca taze hareketi gösterir, olgunluk veya sürdürülebilirlik kanıtı değil.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Repoyu kaynak arşivi olarak indirmeden, sürümdeki `Ashen-Core-0.1.0rc6.zip` (2,68 MB) dosyasını kullan; SHA-256'yı ashenengine.com'daki sahibin bağımsız parmak iziyle ve boyutla karşılaştır; boş bir klasöre aç; `TESTING.md` adımlarını sırayla PowerShell'de bir komut bir komut yürüt.
- **Senaryo:** Ajanla film yönetmek → **Nasıl kullanılır:** Ajana repo linkini verip `README.md` + `ONBOARDING.md` okut; izin olmadan indirme/kurulum/render yapılmamasını, çekimleri saklamasını ve önce tam kalitede tek kare göstermesini iste. Bridge uçuşu için iki ZIP'i birlikte doğrula.
- **Senaryo:** Kendi sahneni kodlamak → **Nasıl kullanılır:** `scene.py` içindeki `build(t)` fonksiyonunu `API.md`'deki `Scene`, `box`, `cylinder`, `Material`, `Camera.look_at` çağrılarıyla düzenle; `& $py -I -B .\scene.py "Take adı"` ile yeni bir ad vererek render et, eski scripti silme.
- **Senaryo:** İlk filmi değiştirmek → **Nasıl kullanılır:** `PICTURES.md`'deki ikili alıştırmalarla başla; `shot.py`'yi kopyalayıp `RIM`, `HOUR`, `EYE`, `AIM` gibi kontrolleri tek tek değiştir; önce `--film` olmadan tek kareyi karşılaştır, sonra yeni adla tam filmi al.
- **Senaryo:** Sistem uygun değilse → **Nasıl kullanılır:** Python 3.14 yoksa `recover_python.ps1` yalnız PowerShell 7 + kullanıcı onayıyla kullanılabilir; OpenGL 3.3 doğrulanamıyorsa render zorlamayın, API ve sahne planlamasıyla sınırlı kalın; yönetici yetkisi, PATH veya sürücü değiştirmeyin.
- **Senaryo:** Kurumsal/paylaşım öncesi hak kontrolü → **Nasıl kullanılır:** `NOTICES.md` + `WHAT_CAN_I_DO.md`'deki atıf örneklerini kopyala; değiştirdiğin dosyaları işaretle, görselleri CC BY 4.0 atfıyla paylaş, USGS arazi verisi ve harici bağımlılık lisanslarını ayrı taşı.

## Alternatifler
- **Blender (Python/bpy + CLI)** — Olgun, ücretsiz, doku/hacim/fizik/parçacık dahil çok daha geniş render yelpazesi ve geniş topluluk; ajanla salt kod üretimi yerine sahne dosyası arka plan render'ı yeterliyse bunu seç
- **Three.js / React Three Fiber + headless Chromium** — Tarayıcı tabanlı 3D sahneleri kodla üretip ekran görüntüsü/ekran kaydı almak istiyorsan; platform bağımsız çalışır
- **Manim / Motion Canvas** — Animasyon ve matematiksel/teknik anlatım videoları öncelikliyse; sinematik 3D ışık/gölge yerine 2D/vektörel anlatım güçlü
- **POV-Ray / Mitsuba 3** — Fizik tabanlı offline render ve araştırma kalitesi istiyorsan; Python API ve prosedürel sahne desteği var ama ajan rehberi/GUI yok
- **Godot / Unity headless** — Oyun motoru seviyesinde gerçek zamanlı 3D ve araç zinciri gerekiyorsa; kurulum daha ağır, ama topluluk ve olgunluk çok daha yüksek
- **Kendi OpenGL/Python betiğin** — İhtiyaç tek bir sahne/çıktıysa ve motorun sınırlı API'siyle yetinmek istemiyorsan; çekirdek ~600 satır, referans olarak okunabilir

## Karar özeti
- ✅ **Kullan:** Windows x64 + Python 3.14 + OpenGL 3.3 ortamın varsa, yerel bir kodlama ajanıyla 5–8 saniyelik prosedürel 3D klipler üretmeyi denemek, küçük bir OpenGL render çekirdeğini okumak/öğrenmek ya da "ajanın izin alarak kurulum ve film üretme" akışına örnek bakmak istiyorsan.
- ❌ **Kullanma:** Üretim kalitesinde, bakım garantili, çok platformlu bir render altyapısı arıyorsan; macOS/Linux'ta çalışması gerekiyorsa; sesli, doku/hacim/fizik destekli karmaşık sahneler planlıyorsan; iki günlük tek kişilik, rc sürümü kritik işe emanet etmek istemiyorsan.
