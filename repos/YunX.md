# YunX — Android'de Çin bulut disklerinin ve video platformlarının paylaşım linklerini çözüp paralel indiren açık kaynak uygulama

**Repo:** https://github.com/CYQawa/YunX · **Dil:** Kotlin · **Lisans:** AGPL-3.0

## Ne işe yarar?
YunX (云析), Android için bir paylaşım linki çözümleyici ve indirme yöneticisidir. Panoya kopyaladığın linki tanır, Çin bulut disklerinin (Quark, UC, Xunlei, Baidu, 139, 123, 115, GuangYa, Lanzou) paylaşımlarını açıp gerekirse dosya listesini gösterir; Douyin, Xiaohongshu, Kuaishou, Weibo, AcFun, Bilibili ve Pixiv linklerinden de video/görsel galerisi çıkarır. İndirme Range parçalı ve paralel (en fazla 32 bağlantı) yapılır, duraklatıp devam ettirilebilir; görsel, video ve ses yerinde önizlenebilir. Bazı kaynaklar için kendi hesabınla (WebView çerezi, parola/SMS kodu veya JWT) giriş yapman gerekir.

## Kullanım alanları
- Quark/UC/123/Lanzou gibi disklerdeki paylaşım linklerini, dosyayı kendi hesabına aktarmadan telefona indirmek
- Baidu/Xunlei/GuangYa paylaşımlarından tek seferlik dosya çekip geçici aktarımı otomatik temizlemek
- Douyin, Bilibili, Xiaohongshu vb. platformlardan videosuz dosyayı (video/görsel galerisi) tek uygulamada indirip önizlemek
- Birden çok hesabı olan kullanıcının çerez/JWT yedeğini AES-GCM şifreli dosyaya alıp yeni cihaza taşımak
- Çin servislerine bağımlı bir Android kullanıcısının telif/kişisel kullanım sınırları içinde arşiv çekmesi

## Avantajlar
- Tamamen ücretsiz ve AGPL-3.0 açık kaynak; reklam ve analitik SDK'sı yok, kimlik bilgileri cihazda tutuluyor
- Geniş kapsam: 10 bulut disk + 7 video/galeri platformu, ekranda otomatik önek ve ayıklama kodu algılama
- Sağlam indirme altyapısı: Range parçalı paralel indirme, duraklat/devam, otomatik gruplama, yerinde oynatma, Bilibili ses/video birleştirmeyi ffmpeg olmadan yapma
- Hızlı ve görünür geliştirme: 4,5 ayda 223 commit, 15 sürüm, 14 katkıcı; son haftalarda yol geçişi (path traversal) ve log'da kimlik bilgisi maskeleme güvenlik yamaları geldi
- Kurulum ve güncelleme tek APK'dan: v1.3.1 APK (~6 MB) 176 binden fazla indirilmiş
- Masaüstü ihtiyacı için ayrı bir resmi sayılabilecek kardeş proje var: tidain/YunX-Desktop (PC tarafını repo sahibi değil, katkıcı yürütüyor)

## Dezavantajlar
- Yalnızca Android 7.0+; PC sürümü bu repoda değil ve ayrı bakımda, özellikler (örn. 115 desteği) eşit değil
- Arayüz ve README Çince öncelikli; İngilizce seçilebilir ama dokümantasyon ağırlıklı Çince
- Baidu Netdisk kullanımı README'de açıkça uyarılıyor: hesap risk kontrolü / geçici ban riski var. Topluluk yorumlarında da "bir kez denedim hesap kısıtlandı", "403", "çökme" şikâyetleri paylaşılıyor — kalıcı arşiv için Baidu'yu bu araçla riske atma
- Platformların resmi olmayan arayüzlerine dayanıyor; platform değişince çözümleme bozulabilir. Açık issue sayısı yüksek (107) ve son dönemde Lanzou indirme hatası, Baidu giriş düşmesi gibi raporlar birikiyor
- Performans/hype çelişkisi: kısa videolarda "512 iş parçacığı" iddiaları dolaşıyor, kodda sınır 32; bazı kullanıcılar Quark'ta resmi istemci kadar hız görmediklerini yazıyor. Hız garanti değil, sağlayıcı ve kotaya bağlı
- Dağıtım yalnızca GitHub Releases APK'sı (Play/F-Droid'de yok); sahte "ücretli YunX" paketleri dolaştığı için yalnızca resmi Release'ten indirmek şart
- AGPL-3.0 copyleft: kodu ürününe gömerken dağıtımda kaynağı da AGPL altında açmak zorunlu; Çin dışı platformlar (X, Instagram vb.) desteklenmiyor
- Proje yeni (Ağustos 2026'da açıldı) ve yüksek yıldız artışı hype kaynaklı olabilir; API olgunluğu ve uzun vadeli bakım garantisi yok

## Repo sağlığı
- Canlı (2026-12-21): Yıldız: **11.286** · Fork: **531** · Açık issue: **107** · Son commit: 15 Aralık 2026 · Son sürüm: **v1.3.1** (31 Ekim 2026)
- Değerlendirme: aktif — 6 Ağustos 2026'da açıldı; 223 commit, 15 sürüm, 14 katkıcı, 128 kapatılmış issue ve 5 açık PR var. Son commit güvenlik odaklı (15 Aralık); sürüm kadansı Ekim'den sonra yavaşlamış olsa da geliştirme sürüyor, issue yükü yüksek.

## Best practices
- **Şüpheli linkten önce pilot:** Küçük, önemsiz bir dosyayla Quark/UC/Lanzou'dan indirmeyi dene; hızı ve çözümlemeyi doğrula, sonra düzenli kullanıma geç. Baidu hesabını asla ana arşivinle test etme.
- **Hesap izolasyonu:** Bu tür çözümleyiciler için mümkünse ayrı bir bulut disk hesabı kullan; kritik veri taşıyan hesapta oturum açma. Baidu için README'deki uyarıyı harfiyen uygula.
- **Yedek ve parola:** Ayarlar → kimlik doğrulama yedeğini güçlü bir parolayla dışa aktar (AES-GCM, parola anahtarı türetir); yedeği düz metin olarak bulutta tutma, parolayı kaybetmeyince yedek açılmıyor.
- **APK güncellemeleri:** Yalnızca `github.com/CYQawa/YunX/releases` son sürümünü indir, sürüm numarasını uygulamanın "Hakkında" ekranıyla karşılaştır; üçüncü taraf APK siteleri ve "ücretli sürüm" ilanları sahte.
- **Bozulma takibi:** Bir platformda çözümleme bozulunca önce uygulamayı güncelle; sorun sürüyorsa GitHub issue'sunda "platform + hata" arat, mevcut kaydı takip et. Kendi build'in için Android Studio + JDK 17 gerekir (minSdk 24, targetSdk 34).

## Alternatifler
- **yt-dlp / gallery-dl** — Yalnızca video ve galeri çekmek istiyorsan; daha olgun, betiklenebilir, çok platformlu ve PC'de çalışır (X, Instagram dahil). Çin bulut disk paylaşımlarını çözmez.
- **Gopeed / Motrix / Aria2** — Elinde zaten doğrudan indirme linki varsa veya çoklu bağlantılı genel indirme yöneticisi arıyorsan; link çözümleme sende kalır.
- **1DM+ / ADM** — Android'de çoklu indirme ve tarayıcı yakalama yeterliyse; bulut disk çözümlemesi yok.
- **YunX-Desktop (tidain)** — Bilgisayarda indirme yapmak istiyorsan; GitHub tarayıcısı ve daha yüksek iş parçacığı sınırı sunar.
- **Resmi bulut/video uygulamaları ve abonelik** — Hesap güvenliği her şeyden önemliyse (özellikle Baidu) veya yüksek hız garantisi istiyorsan; risk yok ama ücret ve platform başına uygulama var.
- **Diğer açık kaynak Çin disk çözümleyicileri** — Belirli bir diske (örn. yalnız Quark) odaklı, daha küçük araçlar bakım yükünü azaltabilir; kapsam ve destek farkını test etmek gerekir.

## Karar özeti
- ✅ **Kullan:** Android'de Çin bulut diskleri ve video platformlarının linklerini sık kullanıyorsan; açık kaynak, reklamsız, ücretsiz ve toplu indirme/önizleme akışı istiyorsan; Baidu dışındaki hesaplarınla, küçük ve kritik olmayan indirmelerle başlayacaksan.
- ❌ **Kullanma:** Ana arşivin Baidu'da ise veya hesap güvenliği kritikse; PC'de çalışması şartsa; Çin dışı platformlardan indirme bekliyorsan; Play Store üzerinden güncelleme ve düşük issue yükü gibi olgunluk sinyalleri arıyorsan; AGPL-3.0'ın copyleft şartlarını uygulayamıyorsan.
