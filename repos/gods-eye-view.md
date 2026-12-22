# gods-eye-view — tarayıcıda fotorealistik 3B kürede gerçek kamuya açık sinyalleri (uçuş, gemi, uydu, kamera, deprem, hava durumu) tek kokpitte birleştiren açık kaynak uzamsal istihbarat simülatörü

**Repo:** https://github.com/bilawalsidhu/gods-eye-view · **Dil:** JavaScript · **Lisans:** MIT (kod; GitHub API `NOASSERTION` — veri/lisanslar ayrı, aşağıya bak)

## Ne işe yarar?
Casus uydu simülatörü görünümünde ama verisi gerçek: Cesium/WebGL tabanlı 3B kürede uçak transponderları, gemi beacon'ları (AIS), uydu yörünge öğeleri (TLE), kamuya açık kameralar, sismograflar, hava durumu, yangınlar, roket fırlatışları ve radyo yayınlarını aynı haritada tıklayıp izleyebilirsin. Yerelde tarayıcıda çalışır, kaynak kodu incelenebilir; her katman ayrı modüldür, kendi veri kaynağını ekleyebilirsin. Sesle soru sorma ("gezegene sor"), kokpit görünümü, FLIR/NVG/CRT gibi GLSL sensör görünümleri, Director Mode ve ajanların (MCP) aynı resmi sorgulamasına izin veren bir MCP sunucusu da var.

## Kullanım alanları
- Küresel farkındalık / OSINT keşfi: uçuş, gemi, uydu, deprem, yangın, fırtına ve halka açık kameraları tek kürede gezmek, bir nesneye tıklayıp izlemek
- Olay takibi: yangın çevresine kutu çizip Sentinel-2 görüntülerini anahtarsız çekmek, hava durumu animasyonunu zaman ekseninde geri/ileri oynatmak, transit/radyo katmanlarını izlemek
- Sunum ve demo çekimi: Director Mode ile sinematik kamera turları, çizim/rota eklemeleri ve paylaşılabilir sahne URL'leri (kamera, katman ve izlenen hedefi serileştirir)
- Ajanlarla çalışma: MCP üzerinden kodlama/araştırma ajanlarına aynı canlı resmi sorgulatmak, bulguları ortak tuvale ekletmek
- Kendi katmanını ekleme: her veri kaynağı ayrı modül; SDR/RF alıcısı bağlayıp tespitlerini küre üzerinde görselleştirmek, 3B filo modellerinden (125 prosedürel model) yararlanmak

## Avantajlar
- Anahtarsız başlama: hesap/API anahtarı gerekmez; Esri uydu görüntüsü + anahtarsız araziyle açılır, Esri'ye ulaşılamazsa OSM fallback'i devreye girer — uçuşlar, askeri trafik, uydular, depremler, kameralar, radyo ve fırlatışlar anahtarsız çalışır
- Zengin canlı katmanlar: 125 prosedürel 3B model, kokpit görünümü (üçüncü kişi + kokpit), FLIR/NVG/CRT/Noir görünümleri, tespit kutuları, askeri HUD, GFS/ECMWF rüzgârı ve siklon konileri anahtarsız hava durumu
- Yerel-first ve genişletilebilir: kod MIT lisanslı, her katman ayrı modül; Pinokio ile tek tık (Windows/macOS/Linux), terminal (`npm run dev`, `http://localhost:4173`) veya Docker Compose yolları var
- Ajan/MCP dostu: sesli doğal dil sorguları küreyi işaretler; MCP sunucusu ajanların aynı resmi sorgulamasını sağlar
- Çok aktif: Haziran 2026'da açılıp ~6 ayda 69.875 yıldıza ulaştı, GitHub Trending'de #1 oldu; son commit dün, CI ve düzenli sürümler var

## Dezavantajlar
- **Veri her zaman "gözlem" değil:** Trafik gerçek yollar üzerinde simüle edilir; CCTV kamera pozları ve roket yörüngeleri kaba tahminlerdir. README uyarır: veri gecikmeli, eksik, modellenmiş veya yanlış olabilir; uçuş/deniz navigasyonu, acil müdahale veya güvenlik-kritik kararlarda kullanma, yetkili kaynaktan doğrula
- **Sürüm 1.0 öncesi ve hızlı hareket ediyor:** v0.4.0 (Aralık 2026) hâlâ olgun değil; issue numaraları 2.400'leri buldu, 423 açık issue var, kırılan akış riski yüksek (eski sürümler OSM Overpass reddi yüzünden boş katmanlarla çalıştı)
- **Lisans bölünmüş:** Kod MIT ama paketlenmiş/üçüncü taraf verisi MIT değil — GitHub bu yüzden `NOASSERTION` diyor. Örn. TeleGeography denizaltı kablo verisi CC BY-NC-SA 3.0 (ticari kullanım yok), OSM türevleri ODbL 1.0; ticari kullanımda veri dosyalarını ayıklamak gerekir
- **Dış beslemelere bağımlı:** Bazı katmanlar üçüncü taraf servisleri kapatınca kırılıyor (örn. AISStream'in 31 Aralık 2026'da kapanması öncesi değiştirilmesi gereken bir issue açık); kamera sağlık kontrolünde "HTTP 200 resim geldi ama içerik yok/yayın kartı" durumu bağımsız incelemede not edilmiş
- **İstemci performansı tarayıcıya bağlı:** Pinokio'nun gömülü görünümünde takılma bildiren kullanıcı, aynı sunucuyu harici hızlandırmalı tarayıcıda açınca akıcılık kazandığını rapor etmiş (issue #365); kök neden gömülü tarayıcı, donanım şartı değil
- **Ticari anahtar karmaşıklığı ve paylaşım riski:** Fotorealistik 3B için Cesium ion token'ı (kişisel/ticari olmayan) veya ücretli Google Maps anahtarı gerekir; örneklemeyi genişletirsen Provider Settings anahtarları da dışarı açar — README güvenlik notlarını oku, `.env`'i elle koy

## Repo sağlığı
- **Canlı (2026-12-22):** Yıldız: **69.938** · Fork: **13.942** · Açık issue/PR: **420** · Son commit: **2026-12-22** · Son sürüm: **v0.4.0** (2026-12-04) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme: **aktif** — Son commit ve son push bugün (2026-12-22), son sürüm 18 gün önce (v0.4.0, 2026-12-04); açılışının ~6. ayında 69.938 yıldızla çok yüksek tempolu hareket sürüyor.

## Best practices
- **Tek tık kurulum:** Pinokio 8.2+ ile kur → başlat. Küre gömülü pencerede takılırsa sunucu URL'sini kopyalayıp normal (GPU hızlandırmalı) tarayıcıda aç (issue #365'teki çözüm)
- **Terminal yolu:** Node.js 24.x (24.14.0 veya üzeri; 24.22.1+ güvenlik düzeltmelerini içerir) → `npm ci && npm run doctor && npm run dev` → `http://localhost:4173`. Anahtarsız Esri/OSM ile başla; fotorealistik 3B istersen POWER UP panelinden Cesium ion token veya Google anahtarı ekle
- **OSINT notu tutarken:** Kaynak + zaman damgasını notuna yaz. Simüle/tahmini katmanlar (trafik simülasyonu, kamera pozları, roket yörüngeleri) ile gerçek telemetriyi aynı cümlede karıştırma; önemli iddiayı yetkili kaynaktan doğrula
- **Paylaşılabilir sahne:** İzlediğin hedefi tek tıkla URL'e serileştirip başkasına gönder; canlı hedef "yer imi" değil devir teslimdir. Linki açan aynı katmanları görür
- **Ajanlarla:** MCP sunucusunu ajanının bağlamına bağla; ajan küreyi sorgulasın, bulgularını Director tuvaline eklesin. Docker altında yerel MCP ve ChatGPT OAuth sesinin olmadığını unutma (ses için OpenAI anahtarı gerekir)

## Alternatifler
- **CesiumJS** — bu tür bir küreyi hazır besleme paketi değil, kütüphane olarak kendin inşa etmek istiyorsan
- **Kepler.gl** — kendi coğrafi veri setini keşfetmek birincil işin ise (hazır canlı beslemeler değil)
- **NASA Worldview** — bilimsel uydu görüntü odaklı, istihbarat kokpiti arayüzü istemiyorsan
- **Flightradar24 / ADS-B Exchange** — sadece uçak takibi yeterliyse; Flightradar24 kapalı/freemium, burası çok katmanlı ve kendi sunucunda
- **Windy** — sadece hava durumu küresi istiyorsan, geri kalan OSINT katmanlarına gerek yoksa
- **Google Earth** — güzel küre yeterliyse; canlı OSINT katmanları (transponder, AIS, kamera ağı) yok

## Karar özeti
- ✅ **Kullan:** Kamuya açık uçuş/gemi/uydu/kamera/deprem/hava beslemelerini tek keşfedilebilir kürede izlemek, sunum/demo turları çekmek, MCP ile ajanlara canlı resmi sorgulatmak veya her katmanı ayrı modül olarak inceleyip kendi kaynağını eklemek istiyorsan; anahtarsız yerel başlangıç ve çok aktif gelişim senin için önemliyse.
- ❌ **Kullanma:** Navigasyon, acil müdahale, tıbbi/yatırım veya güvenlik-kritik kararlarda tek kaynak olarak; paketlenmiş veriyi ticari ürüne MIT lisanslı sanıp gömmek için (TeleGeography verisi ticari olmayan CC BY-NC-SA, ODbL şartları var); 1.0 öncesi bir projede stabil API/uzun vadeli besleme garantisi arıyorsan; GPU'suz/gömülü tarayıcıda kesintisiz 3B performans şartsa.
