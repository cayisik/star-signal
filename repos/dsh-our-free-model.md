# dsh-our-free-model — Anahtar gerektirmeyen ücretsiz model havuzlarını, mevcut hesap kotalarını ve kendi API anahtarlarını tek yerel OpenAI uyumlu ağ geçidinde toplayan DSH eklentisi ve masaüstü istemcisi

**Repo:** https://github.com/Ebony-Vinyl/dsh-our-free-model · **Dil:** JavaScript · **Lisans:** NOASSERTION

## Ne işe yarar?
Our Free Model (OFM), DeepSeek Harness (DSH) içinde eklenti olarak, masaüstü uygulamasında (Windows x64, macOS Apple Silicon için imzalanmamış topluluk derlemesi) veya bağımsız yerel servis (`npm run start:standalone`, varsayılan port 18900) olarak çalışan yerel bir model ağ geçididir. OpenCode'un anahtarsız ücretsiz ağ geçidi ve Kilo'nun herkese açık ücretsiz havuzuna hesapsız, anahtarsız bağlanır; bunun yanında 11 hesap kanalını (Qoder, TRAE, Cline, MiniMax Code, Gemini vb.), GitHub girişi + bu repoya star doğrulamasıyla açılan EAC ağ geçidini ve kendi anahtarını eklediğin toplama sağlayıcıları (OpenRouter, Groq, Cerebras vb.) aynı model listesinde birleştirir. Yerel dinleyici Chat Completions, Responses ve Anthropic Messages protokollerini konuşur; kullanım verisi ve ayarlar makinede saklanır.

## Kullanım alanları
- Anahtar API almadan DSH veya diğer araçlarda öncü ücretsiz modellerle deneme (OpenCode anahtarsız hattı, Kilo ücretsiz havuzu)
- Zaten sahip olduğun abonelik/hesap kotalarını tek model seçici ve tek yerel API altında toplamak
- Kendi API anahtarlarını `provider/model` biçiminde ekleyip tüm araçlarda aynı yapılandırmayı paylaşmak
- Birden çok modeli `combo:<ad>` düşüş zincirinde sıralamak; ilk içerikten önceki başarısızlık sessizce sıradakine geçer
- Araç çıktısındaki token israfını azaltmak: `tool_result` gönderim öncesi yerelde yeniden yazılır (40 KB'lık bir git diff'te ~%90 bayt azalması iddiası, projenin kendi ölçümü)
- Yerel pano ile token kullanımı, üretim hızı ve ilk token gecikmesini izlemek; headroom proxy'siyle (varsayılan kapalı) tam bağlam sıkıştırmak

## Avantajlar
- Gerçekten anahtarsız başlangıç: ücretsiz hatlar kayıt, anahtar veya ücretli plan istemez; model listesi her yenilemede üst akıştan canlı çekilir
- DSH'a bağımlı değil: masaüstü sürümü ve bağımsız servis eklenti olmadan da çalışır
- Geniş kapsama: 11 hazır hesap kanalı, çok sayıda toplama sağlayıcısı, yerel/open-endpoint'ler ve LAN rölesi (ayrı anahtarla, varsayılan kapalı)
- Düşüş zinciri + kota kesicisi: gerçek 429'da pencere açar (Retry-After yoksa 6 saat), etiketi işaretler, otomatik yoklama kotayı yakmaz
- Protokol üçlüsü: OpenAI Chat Completions, Responses ve Anthropic Messages aynı yerel geçitte
- Çok hızlı güncelleniyor: 24 Eylül 2026'da açılıp ~3 ayda 100 bini aşan yıldız; v3.2.1 acil düzeltmesi aynı gün yayımlandı

## Dezavantajlar
- "Ücretsiz" sınırsız ve gizli değil: kota üst akışın tek taraflı verdiği bir şey; oturum/IP başına 429, bölge engeli (403) veya hattın kapanması her an olabilir. Kilo ücretsiz havuz kartı, promptların üst akışça kaydedilip hizmet iyileştirmede kullanılabileceğini açıkça yazar — hassas içerik gönderme.
- EAC hattına dair güvenlik tartışması: #947 sayılı issue, v2.8.3'te mühürlü bir uç noktaya tüm konuşma gövdesinin gittiği, yerel AI CLI kimlik bilgilerinin tarandığı ve imzalanmamış 72 MB'lık gömülü bir ikili olduğu iddialarını ortaya koydu. Projenin kendi belgeleri EAC seçildiğinde şekillendirilmiş istek gövdesinin (prompt, bağlam, araç sonuçları, görseller) bakımcı ağ geçidinde görüldüğünü kabul ediyor; bu, diğer hatlar için değil EAC için geçerli ama gizlilik sınırı orada net değil.
- Parmak izi kırılganlığı: ücretsiz hatta erişim, resmi istemci şekline uymaya dayanıyor; üst akış 14 Ekim 2026'da uç noktayı/şekil şartlarını değiştirince hat 403 verdi ve proje kısa sürede yeniden yazmak zorunda kaldı. Uzun vadeli istikrar garanti değil.
- Hesap kanallarında hizmet şartları riski: otomasyon, günlük kredi alma ve çoklu hesap kullanımı her kanalın şartlarına tabi; ihlal sonuçları kullanıcıya ait (README bunu açıkça söylüyor). Adlandırılmış bare npm paketinin üçüncü taraflarca değiştirildiği uyarısı da README'de var; yalnızca scoped `@ebony-vinyl/dsh-our-free-model` kullanılmalı.
- Lisans belirsizliği: README rozeti MIT diyor ama GitHub API lisansı NOASSERTION/Other olarak sınıflıyor (kök lisans dosyasına üçüncü taraf tam metinleri gömülü). Kurumsal kullanım öncesi metnin tamamı okunmalı.
- Platform ve olgunluk: macOS derlemesi imzalanmamış ve topluluk üretimi (ilk açılışta Gatekeeper engeli); v3.2.1, 3.1.5/3.2.0'daki DSH ana süreç kilitlenmesi için acil düzeltme olarak yayımlandı, yani sürüm çalkantısı yüksek.

## Repo sağlığı
- Son commit: 2026-12-21 · Yıldız: **100.445** · Açık issue: 86 · Fork: 2.925 · Son sürüm: v3.2.1 (2026-12-21) · Arşivlenmemiş, 2026-09-24'te açıldı
- Değerlendirme: aktif — Eylül 2026'da açıldı, ~3 ayda 100.445 yıldız; neredeyse günlük commit ve sık sürüm (v3.2.x), ancak acil düzeltme sürümleri ve güvenlik/gizlilik tartışmaları olgunluk işaretlerinde temkin gerektiriyor.

## Best practices
- **İzole profille başlat:** Önce hassas olmayan tek repoda ayrı bir DSH profiliyle kur, bir hafta panodaki istekleri ve ağ sınırlarını (docs/privacy-and-network.md) incele; sonra günlük ortama al.
- **Ücretsiz hattı ana araç yapma:** Ücretsiz/Kilo/EAC hatlarından yalnızca hassas olmayan iş için yararlan; zincirin sonuna kendi anahtarınla çalışan ücretli bir modeli yedek olarak koy (combo düşüşü).
- **Yerel dinleyiciyi yerelde tut:** Varsayılan 127.0.0.1:18899 loopback-only ve anahtarsız isteği reddeder; LAN rölesini yalnızca güvenilir ağda, ayrı röle anahtarıyla ve mümkünse kaynak IP kısıtıyla aç.
- **Token bütçesini ayarla:** Düşünme ve yanıt aynı çıktı bütçesini paylaştığından bazı modellerde 60-70 sn sessizlik ve boş yanıt görülebilir; tek çağrı çıktısını 16K üstüne çıkar ya da `reasoning: false` kartlı modele geç.
- **Güncelleme uyarısını bekleme:** v3.2.0/3.1.5 ana süreç kilitlenmesini v3.2.1 düzeltiyor; kilitlenme olursa süreci kapatıp güncel sürümle yeniden açılış yap.

## Alternatifler
- **9Router / OmniRoute** — DSH'a gömülü ücretsiz hatlardan çok, bağımsız çok-sağlayıcı yerel proxy ve MCP yönlendirmesi istiyorsan
- **Resmi sağlayıcı API'leri (OpenRouter, Groq, Cerebras vb.) doğrudan** — gizlilik, kota ve SLA sözleşmesi senin kontrolünde olmalıysa; OFM bunları da zaten toplama hat olarak bağlayabiliyor
- **OpenCode / Kilo'nun kendi resmi istemcileri** — ücretsiz havuzlara aracısız, resmi şekille erişmek yeterliyse
- **LiteLLM gibi kendi barındırdığın olgun ağ geçitleri** — üretim ve hassas veriyle çalışacaksan, izlenebilir sözleşmeli bir yönlendirme katmanı için

## Karar özeti
- ✅ **Kullan:** DSH kullanıyorsan ve anahtarsız ücretsiz modellerle hızlı deneme, mevcut abonelik kotalarını birleştirme ve yerel tek-API ile çoklu araç çalıştırma istiyorsan; hassas olmayan kodda, izole profilde ve kendi anahtarlı yedekli düşüş zinciriyle.
- ❌ **Kullanma:** Üretim, müşteri verisi veya ticari sır içeren işlerde; ücretsiz hattı kalıcı ana kaynak sayıyorsan; EAC üzerinden gizli içerik gönderiyorsan; şirket lisans uyumu için net MIT/SPDX onayı arıyorsan; macOS'ta imzalı, resmi desteklenen bir derleme şartsa.
