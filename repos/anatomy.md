# anatomy — Bir fikri "çalışan bir makine" olarak çizen agent skill'i (izometrik, interaktif)

**Repo:** https://github.com/wheresryan22/anatomy · **Dil:** TypeScript / JavaScript (Node.js) · **Lisans:** MIT

## Ne işe yarar?
Agent skill'i (Claude Code, OpenCode, Codex, Antigravity): tek satırlık bir fikir verirsin, agent o fikrin çalışma prensibi olan fiziksel bir makine icat eder ve onu interaktif izometrik SVG figürü olarak çizer — parçaları sürükleyip basabileceğin, okuma ekranı canlı bir "masa üstü cihazı". Örnek: "LRU cache nasıl boşaltır?" → kitap rafı makinesi. İsteğe bağlı WebGL shader'ları (ateş, su, ışık) ve beta 3D dönüş destekler. Çıktı yerelde, sıfır npm bağımlılığıyla üretilir.

## Kullanım alanları
- Dokümantasyon/blog/landing page için açıklayıcı figür ("Mermaid grafiği düz kalır" durumları)
- Eğitim/sunum materyali: ders, konferans slaytı, README görseli
- Teknik kavramları fiziksel metaforla anlatma (DNS, mutex, token bucket, TCP handshake...)
- React/Next.js siteleri için interaktif açıklayıcı bileşenler
- WebGL/shader görselleştirmeleri (ateş, duman, su, ışık — makine çiziminin içinde)
- "Ürün nasıl çalışır" tarzı açıklama odaklı pazarlama görselleri

## Avantajlar
- Özgün çıktı: kutular+oklar değil, tanınabilir makineler; görsel stil modele değil skill'e bağlı (7 farklı modelle aynı stilde figür çıktı)
- Sağlam mühendislik: sıfır npm bağımlılığı (yalnız Node built-in); geometri audit'i (hiçbir boru bir şeyin içinden geçmez), ekran görüntüsü/çizgi kontrolleri; örnekler byte-byte yeniden üretilebilir
- Çoklu çıktı: standalone HTML, tek `.svg`, React/Next bileşeni; açık/koyu tema; 5 tema + token ile renk override
- Model esnekliği: Opus, GPT-6.1 Sol, Gemini, Kimi, Grok ile çalışan figürler üretildi; OpenCode dahil popüler agent'larda çalışır (Hermes'e resmi port var)
- Zengin vaka kütüphanesi: 52 figürlük koleksiyon, 8 tam örnek, community galerisi (PR ile yayınlama)
- MIT lisans + aktif bakım (açık issue sayısı çok düşük, hızlı yanıt)

## Dezavantajlar
- Yavaş (bilinçli): figür başına 22-37 dk; Raptor örneği 10,5 saat, turbofan 14 saat — token maliyeti yüksek ("Ultracode" modu token yakar)
- Soyut fikirlerde zayıf: somut makineler güçlü, soyut kavramlar açıklama başlığına muhtaç kalabiliyor (bazen düz bar chart daha okunur)
- Rakamlar doğrulanmalı: figürün okuma ekranı, modelin yazdığı küçük modele dayanır; müşteri önüne koymadan önce sayıları kontrol et
- Genç proje: Ekim 2026'da yayınlandı (≈1 haftalık); 3D modu beta (380 parçalı testte 20fps, mobilde 13-15fps); 225 testin 5'i React yokken fail ediyor
- Güçlü model şart: 1,7B yerel modelle denemelerde gerçek figür çıkmadı — skill zayıf modeli kurtarmıyor
- Kurulum pürüzü raporu: `npx skills add` Node 20'de çöküyor (skill'in kendisi Node 20.10+ desteklese de)
- Grafik kütüphanesi değil: eksen/seri/veri grafiği yok; insan/yüz/harita çizmiyor

## Repo sağlığı
- Son commit: 14 Eki 2026 (dün) · Yıldız: ~11,4k · Fork: ~814 · Açık issue: 3 · Açık PR: 16
- Son sürüm: 1.1.0 (12 Eki 2026) · 124 commit · 8-10 Eki 2026'da yayınlandı (≈1 haftalık)
- Değerlendirme: **çok aktif** (launch'ta 1,3M görüntüleme, 6 günde 10k yıldız; açık issue 3 — hızlı bakım; ancak proje henüz çok genç)

## Best practices
- **Senaryo:** Blog/docs için açıklayıcı figür → **Nasıl kullanılır:** `/anatomy "<fikir> + gerçek sayılar"` (örn. TTL 60s, 10 bağlantı) + nerede yaşayacağını söyle (standalone HTML / .svg / React) + tema seç; "fikri söyle, çizimi değil" — makineyi skill icat etsin
- **Senaryo:** Soyut kavramı anlatma → **Nasıl kullanılır:** Kavramı somut bir makineye çevirmeyi dene (kilit, raf, musluk); olmuyorsa başlık/açıklama eklemeyi planla veya düz diyagram aracına dön
- **Senaryo:** Üretime hazır figür → **Nasıl kullanılır:** İlk versiyonu oyna ve "neresi ters geliyor" diye geri bildirim ver (kalite 2. bakışta gelir); okuma ekranındaki sayıları doğrula; güçlü frontier model kullan ve token bütçesi ayır
- **Senaryo:** Tutarlı görsel dil → **Nasıl kullanılır:** 5 temadan birini seç, `tokens` ile renkleri override et; birden çok figürde aynı temayı koru — stil skill'den geldiği için set tutarlı çıkar
- **Senaryo:** İlham/topluluk → **Nasıl kullanılır:** En yakın örneği `examples/` içinden aç (skill bunu otomatik yapar); 52 figürlük koleksiyondan ilham al; iyi figürü "publish this figure to the community gallery" ile PR olarak paylaş

## Alternatifler
- **Mermaid / D2 / PlantUML** — hızlı, standart, dokümana gömülü diyagramlar; yapı şeması istiyorsan (açıklama sanatı değil)
- **Excalidraw / Figma (elle çizim)** — tam kontrol ve marka uyumu istiyorsan; ama üretim yavaş ve tekrar edilemez
- **Agent'a düz "izometrik çizim" istetmek** — 3 dakikada grafik-benzeri çıktı; hız önemliyse ve craft tutarlılığı gerekmiyorsa yeterli
- **Diğer diyagram skill'leri (concept-diagrams, system-atlas vb.)** — farklı görsel diller; makineli anlatım istemiyorsan

## Karar özeti
- ✅ **Kullan:** Claude Code/OpenCode/Codex kullanıyor ve düzenli olarak sistem anlatıyorsan (docs, sunum, ders); README/slider için "bir tane çarpıcı figür" istiyorsan; somut makinelerle anlatılan teknik konularda; tutarlı görsel dil önemliyse; süre ve token maliyetini göze alabiliyorsan
- ❌ **Kullanma:** Nötr, konvansiyonel mimari diyagramları gerekiyorsa (Mermaid yeterli); hızlı ve ucuz çıktı istiyorsan; zayıf/yerel model kullanıyorsan; 3D'ye bugün güvenmen gerekiyorsa (beta); müşteriye gidecek figürde sayıları doğrulayacak vaktin yoksa
