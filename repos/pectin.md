# pectin — macOS'u Raspberry Pi 5, Compute Module 5 ve Pi 500+'ta sanallaştırmasız, Metal hızlandırmalı çalıştıran deneysel proje

**Repo:** https://github.com/Cosmo/pectin · **Dil:** C · **Lisans:** MIT

## Ne işe yarar?
Pectin, macOS'u bir sanal makine (VM — sanallaştırma) olmadan doğrudan Raspberry Pi 5, Compute Module 5 (CM5) ve Raspberry Pi 500+ üzerinde çalıştırır; macOS kendi sürücüsünden önyüklenir, geri dönmek sürücüyü çekip çıkarmak kadar kolaydır. Sonuçlar macOS 27.2.1 (26B131) üzerinde belgelenir: donanım hızlandırmalı Metal grafikler (120 fps'ye kadar), çift ekran, Wi-Fi/Bluetooth, USB, GPIO ve NVMe desteği çalışır durumda gösterilir. Kurulum, Apple silicon bir Mac'te yedek bir sürücüyü hazırlamak için tek komutluk `./pectin-prepare` betiğidir.

## Kullanım alanları
- Ucuz, cep boyutunda Mac masaüstü: günlük yazı, tarayıcı ve hafif işler için Pi 5 (8 GB) ya da Pi 500+ (16 GB) üzerinde gerçek macOS deneyimi
- Çift ekranlı kurulum: 4K 60 Hz + 1440p 144 Hz ya da ultrawide 120 Hz, System Settings'ten çözünürlük/ölçekleme ve sıcak takma (hot-plug) ile
- Geliştirme ve test tezgâhı: ARM macOS uygulamalarını derleme/koşturma, Swift/Xcode zincirini Apple donanımı olmadan deneme
- Donanım sevenler için kelebekler: 40 pimli GPIO, UART/I²C/SPI, HEVC donanım çözme, Pi kamera modülü ve fan eğrisi/Stats izlemesi üzerinde oynama
- Geri dönüşlü deneme: her sistem kendi sürücüsünde çalışır; Pectin'den vazgeçmek sürücüyü çıkarıp normal Pi kurulumuna dönmektir, ana diske dokunulmaz
- Malum ile karşılaştırma: düzenli varsayılanlar isteyen Pectin'i, ayarı kurcalamayı seven Malum'u seçer; ikisi de aynı gerçek masaüstünü hedefler

## Avantajlar
- Gerçek macOS, sanallaştırma yok: kendi sürücüsünden önyüklenen sistem; VideoCore VII üzerinde donanım Metal, 120 fps'ye kadar, iki ekranda da donanım imleç
- Portların çoğu çalışır: Apple'ın kendi USB sürücüsü, çift HDMI çıkışı, Gigabit Ethernet, WPA2/WPA3 Wi-Fi, Bluetooth, PCIe NVMe (500 MB/s üzeri), microSD ve CM5'te eMMC denemesi
- Geri dönüş kolaylığı: `pectin-prepare` Apple'dan indirip doğrular ve sürücüyü yazar; bir sistem = bir sürücü olduğundan Pi'yi bozma korkusu olmadan denersiniz
- Üç kişi, iki proje şeffaflığı: Cosmo (Pectin), Cam396 (Project Malum) ve Jeff Geerling birlikte çalışır; kod/test sonuçları paylaşılır, hangisini seçeceğinizi README açıkça söyler
- Dürüst durum tabloları: her özelliğin "çalışıyor / kısmen / sürüyor" durumu ve bilinen sınırlar (Metal kısmen, Safari simge eksikleri, büyük pencere takılmaları) gizlenmez
- MIT lisans (yalnızca özgün Pectin kodu/belgeleri; üçüncü taraf bileşenler kendi şartlarına tabi)

## Dezavantajlar
- Deneysel ve çok yeni: 16 Aralık 2026'da açıldı, yalnızca macOS 27.2.1 üzerinde belgelenmiş sonuçlar; 8 katkıcı ama çekirdek küçük bir ekibin omuzunda
- Sürüm (release) yok: GitHub'da yayınlanmış ikili/imaj yok, süreci kendiniz koşturursunuz — `./pectin-prepare` sürücünün tamamını siler, yanlış sürücüyü seçmek veri kaybı demektir
- Donanım gereksinimleri dar: desteklenen kartlar Pi 5, CM5 (IO Board üzerinde) ve Pi 500+ ile sınırlı; hazırlık için Apple silicon Mac ve en az 32 GB yedek sürücü şart; NVMe denetleyicisi 4 KiB bellek sayfalarını desteklemeli
- Çalışmayanlar açıkça yazılı: Apple Pay, FairPlay korumalı içerik ve Secure Enclave isteyen özellikler yok; Neural Engine Pi'de fiziksel olarak yok; Rosetta 2 desteği ayrı belgede tutuluyor
- Kısmi grafik olgunluğu: Metal uygulamaları/render kısmen, yeni gölgelendirici (shader) derleme duraklamaları yapabilir; Safari'de simge eksikleri (issue #29 geçici çözümü var); büyük pencereleri taşımak hâlâ takılabilir
- İlk açılış yavaş: yeni kurulumda ilk önyükleme çeyrek saat kadar sürebilir; UART/I²C/SPI ancak ilk pinler açık, gerisi "sürüyor" durumunda ve bazı satırlar eski derlemede gösterilmiş (dipnot ¹)

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **2378** · Fork: **150** · Açık issue: **14** · Son commit: [2026-12-27](https://github.com/Cosmo/pectin/commit/03ea77ba20b14832c48d4f58e1d1756a1b1821a8) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/Cosmo/pectin)
- Değerlendirme (2026-12-27): **aktif ama deneysel** — 11 günde 2.378 yıldız ve 8 katkıcıyla yoğun tempo; fakat sürüm yok, çekirdek ekip küçük ve sonuçlar tek bir macOS sürümüne bağlı.

## Best practices
- **Senaryo:** Tehlikesiz ilk deneme → **Nasıl kullanılır:** Önce `tools/prepare/README.md` kurulum kılavuzunu okuyun, hazırlığı yedek bir USB SSD/NVMe/SD üzerine yapın (en az 32 GB); ana sürücüyü asla hedef seçmeyin, `./pectin-prepare` tüm sürücüyü siler
- **Senaryo:** Doğru önyükleme sürücüsü seçimi → **Nasıl kullanılır:** Pi 5'te USB SSD ya da microSD, CM5'te PCIe NVMe ya da USB SSD, Pi 500+'ta iç NVMe kullanın; NVMe denetleyicisinin 4 KiB sayfa desteğini ve PCIe HAT gereksinimini önceden doğrulayın
- **Senaryo:** Ekran ve soğutma ayarı → **Nasıl kullanılır:** Çözünürlük/yenileme/ölçeklemeyi System Settings'ten yapın (ekran yoksa sanal 1080p masaüstü devreye girer); fan eğrisini `config.txt`'ten, sıcaklık/saat/fan hızını Stats'tan izleyin
- **Senaryo:** Safari simge eksikleri → **Nasıl kullanılır:** Issue #29'daki geçici çözümü uygulayın; Metal takılmalarında yeni gölgelendirici derlemesinin duraklama yapabileceğini kabul edip ilk açılışları boşta bırakın (ilk önyükleme ~15 dk sürebilir)
- **Senaryo:** Malum mu Pectin mi → **Nasıl kullanılır:** Hazır varsayılanlar ve basitlik istiyorsanız Pectin, her ayarı kendiniz kurcalamak istiyorsanız Malum; ikisi de ayrı sürücüde koştuğu için sırayla deneyebilirsiniz

## Alternatifler
- **Project Malum (Cam396)** — aynı hedefe daha fazla ayar ve denetimle ilerlemek istiyorsan; Pectin'in sade varsayılanları yerine derin kurcalama sunar, aynı ekip kod paylaşır
- **Gerçek bir Mac mini / ikinci el Apple silicon Mac** — günlük, güvenilir macOS işi ise; Pectin'in deneysel sürücü ve kısmi Metal sorunlarını yaşamazsın, karşılığında çok daha pahalı
- **macOS sanal makinesi (UTM/Parallels, Apple silicon üzerinde)** — Mac'inizde zaten varsa; Pectin'in Pi donanım oyuncakları (GPIO, çift HDMI, fan) yok ama kurulum olgun ve geri alınabilir
- **Asahi Linux (Apple silicon'da Linux)** — ters yönde meraklıysan; Pi'de macOS yerine Apple donanımında Linux deneyimi verir, macOS masaüstü sunmaz

## Karar özeti
- ✅ **Kullan:** Pi 5/CM5/500+ üzerinde gerçek macOS'u, ayrı bir yedek sürücüyle ve geri dönüş kolaylığıyla denemek istiyorsan; çift ekran, Metal ve GPIO gibi donanım oyuncaklarıyla oynamayı seviyorsan; ya da iki kardeş projeden sade olanını seçiyorsan.
- ❌ **Kullanma:** Günlük iş makinen, tek macOS sürümüne bağlı deneysel bir kurulumu taşıyacaksa; Apple Pay/FairPlay/Neural Engine'e ihtiyacın varsa; yanlış sürücüye yazma riskini göze alamıyorsan; ya da imzalı, sürümlü, tek komutluk kurulum bekliyorsan.
