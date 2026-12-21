# jev-ultrafast — Ekrana bakmadan, numaralı sayfa elemanları arasından seçim yapan hızlı web ajanı

**Repo:** https://github.com/browser-use/jev-ultrafast · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Klasik tarayıcı ajanları ekran görüntüsünü okuyup eylem metni yazar; bu deneme ise her adımda sayfadaki görünür kontrolleri `[1] button · Change ticket type` gibi numaralı bir tabloya çevirir ve TypeSafe'in Jev modeline tek istekte "hangi işlem + hangi eleman" sorusunu sorar. Metin üretimi yalnızca `TYPE_TEXT` seçildiğinde küçük bir LLM'e düşer; geri kalan her şey tıklama, seçme, kaydırma, bekleme gibi kapalı bir eylem kümesidir. Model çıktısı asla seçici, koordinat veya JavaScript'e dönüşmez; gözlemlenen düğüm üzerinden çalışır.

Önemli not: README'ye göre bu fikir artık `browser-use` paketinin içine **ultrafast modu** olarak taşındı (`Agent(task, mode='ultrafast')`, bulut tarafında `bu-ultrafast` modeli). Bu depo, Browser Use × TypeSafe iş birliğinin özgün deneysel sürümü olarak yayında tutuluyor.

## Kullanım alanları
- Tek adımlık, net hedefli form ve arama akışları: uçuş arama, otel filtreleme, Wikipedia makalesi açma
- Hızlı web ajanı fikrini ve "yazmak yerine seç" (System One modeli) mimarisini incelemek, fork'lamak
- Kendi tarayıcı ajanına düşük gecikmeli bir eylem katmanı prototipi kurmak (toplam ~6 dosyalık okunabilir çekirdek)
- Yerel bir gözlemci arayüzüyle (port 8766) her adımda işlem/eleman olasılıklarını izleyip hata ayıklamak
- TypeSafe Jev + açık kaynak küçük metin modeli kombinasyonunu kendi senaryonda denemek

## Avantajlar
- Hızlı: README'deki kendi ölçümüyle Google Flights görevi 7,1 saniye; 6 dönüşümlü denemenin 3/3'ü geçilmiş, medyan süre 9,45 sn → 7,09 sn (yaklaşık %25 düşüş), tarayıcı protokol çağrısı 1.092 → 101
- Küçük ve denetlenebilir kod tabanı: `agent.py` tüm döngü, `snapshot.js` atomik DOM okuması; model çıktısı seçici/JS/shell komutuna asla dönüşmez
- Güvenlik kontrolleri: tıklama öncesi hedef doğrulama, güncellik ve örtülme (occlusion) kontrolü; gizli sekmelerde render koruması
- MIT lisansı, Python, `uv sync` ile kurulum; offline testler ve `scripts/check_guards.py` ile model çağırmadan doğrulama
- Ücretsiz deneme arayüzü: yerel inspector'da numaralı elemanlar, olasılıklar ve "sonraki adımı seç" duraklatması

## Dezavantajlar
- **Bağımsız ürün olarak durdurulmuş sayılır:** README açıkça "artık Browser Use içinde ultrafast modu" diyor; depo özgün denemenin arşivi. Yeni işler için `browser-use` paketi önerilir
- Zorunlu dış servis: TypeSafe API anahtarı (kararlar için) + OpenRouter benzeri bir metin modeli anahtarı; ücretsiz/yerel çalışmaz
- Olgunluk düşük: 214 açık issue/PR, hiç release/tag yok; kurulumu kopyala-çalıştır değil, klonla + `.env` + Chrome'da remote debugging izni gerektirir
- Kapsam dar (README'de MVP): shadow DOM, iframe, canvas, dosya yükleme, yeni sekme/popup, iç içe kaydırma ve özel klavye kontrolleri desteklenmiyor; `DONE` kararı bağımsız doğrulama ister
- Sağlayıcıya sıkı bağ: açık issue'larda karar uç noktasının `api.typesafe.ai`'ye sabit olduğu, Vercel AI Gateway gibi alternatiflerde 401 verdiği ve sağlayıcının ayrıştırılmasının talep edildiği görülüyor
- Benchmark dar: tek görev, tek tarayıcı profili, üç tekrar (kendi ölçümü); genel güvenilirlik iddiası değil
- Bazı sahada raporlanan davranışlar: katalog gezinmesinde döngüye girme (ürünleri sıralamak yerine geziniyor) gibi görev-başarısızlığı issue'ları

## Repo sağlığı
- Son commit: **2026-11-30** · Yıldız: **25.111** · Fork: 1.920 · Açık issue/PR: **214** · Son sürüm: **yok** (release/tag yok) · Oluşturma: 2026-09-16 · Son push: 2026-11-30 (GitHub API, 2026-12-21)
- Değerlendirme: **bakımda** — GitHub'da arşivli işaretli değil ve 3 hafta önce commit var, ancak README projeyi açıkça `browser-use` içine taşınmış "özgün deneme" olarak konumluyor; standalone geliştirme fiilen durmuş.

## Best practices
- **Yeni projede:** Bu depoyu klonlamak yerine `pip install browser-use` → `Agent(task, mode='ultrafast')` (veya bulutta `model: "bu-ultrafast"`) kullan; aynı fikir daha uzun çok adımlı görevlerle birlikte geliyor.
- **Mimariyi inceliyorsan:** `uv sync` → `.env` dosyasına `TYPESAFE_API_KEY` ve `TEXT_MODEL_API_KEY` (OpenRouter; örnekte `inception/mercury-2.5`, reasoning kapalı) → `uv run jev` ve `http://127.0.0.1:8766` inspector'ında "Choose next" ile adım adım izle.
- **Chrome bağlantısı:** İlk kurulumda `uv run browser-harness --doctor` çalıştır; Chrome'da remote debugging iznini ver. Ayrı, boş bir profil kullan — sekmeler mevcut Chrome profiliyle paylaşılır.
- **Kendi senaryona uyarlama:** `examples/run.py --url ... --goal '...'` ile dene; başarıyı ajanın `DONE` demesine değil, kendi doğrulama betiğine (örn. `examples/flights.py` gibi rota/tarih kontrolü) bağla.
- **Üretime almadan önce:** 214 açık issue'yu ve kapsam dışı kontrolleri (shadow DOM, iframe, canvas, upload) gözden geçir; kritik akışlarda tıklama sonrası durum doğrulaması ve bellek/içerik denetimi ekle.

## Alternatifler
- **browser-use (yerleşik ultrafast modu)** — Bu deponun resmi devamı; yeni projeler için öncelikli tercih
- **UMBR-A/BLUE-WIZARD** — Aynı tel formatını kullanan, tamamen yerel/API anahtarsız açık kaynak Jev alternatifi
- **dennisonbertram/jev-browser** — Aynı "numaralı kontrol tablosu" fikrini bağımsız kütüphane olarak uygulamak isteyince (daha yavaş: medyan 10,1 sn)
- **Playwright / Stagehand + LLM** — Kendi karar mantığını, tam kontrol ve geniş tarayıcı kapsamıyla kurmak istiyorsan
- **Browser Use Cloud `bu-ultrafast`** — Altyapı ve tarayıcı yönetimini düşünmeden barındırılan hizmetle ilerlemek istiyorsan

## Karar özeti
- ✅ **Kullan:** Yeni ürün için Browser Use'ın yerleşik ultrafast modu; ayrıca System One / "seç, yazma" yaklaşımını öğrenmek, fork'lamak veya dar kapsamlı tek adımlı form arama akışlarını prototiplemek için bu depo.
- ❌ **Kullanma:** Release'li, olgun ve bağımsız bakımı süren bir kütüphane arıyorsan; TypeSafe/OpenRouter gibi ücretli dış API'lersiz çalışması şartsa; çok adımlı, iframe/canvas/dosya yükleme içeren karmaşık iş akışlarını üretimde otomatikleştireceksen.
