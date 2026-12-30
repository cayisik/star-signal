# MacOS-on-Raspberry-Pi — Raspberry Pi 5 üzerinde macOS kullanıcı alanı deneyi

**Repo:** https://github.com/yrlmz14/MacOS-on-Raspberry-Pi · **Dil:** C · **Lisans:** GPL-3.0-or-later (README)

## Ne işe yarar?
Bu proje, macOS 27'nin kullanıcı programlarını Raspberry Pi 5 üzerinde Linux süreçleri gibi çalıştırmayı deniyor. Finder, Terminal ve Sistem Ayarları açılabiliyor; ARM komutlarını Pi'nin işlemcisi yürütürken uyumluluk katmanı macOS sistem çağrılarını karşılıyor. HDMI veya tarayıcıdan görüntü alınabiliyor. Proje kendisini açıkça kavram denemesi olarak tanımlıyor.

Buradaki temel fikir, Mac programının ARM komutlarını yeniden çevirmemektir. Raspberry Pi de ARM işlemci kullandığı için komut doğrudan yürütülür. Sorun işletim sistemi isteklerindedir: program "dosyayı aç" veya "pencere çiz" dediğinde macOS çekirdeği yoktur. `ikernel` bu istekleri yakalayıp Linux karşılığına yönlendirmeye çalışır.

Görüntü tarafı ayrıca zordur. Pi'nin grafik birimi macOS'un beklediği bütün Vulkan özelliklerine sahip değildir. Bu yüzden masaüstünün ana parçaları işlemciyle çizilir, bazı uygulamalar ise GPU'ya gider. Küçük üç boyutlu testteki yüzlerce kare, bütün masaüstünün aynı hızda çalıştığı anlamına gelmez.

## Kullanım alanları
- macOS ve Linux sistem çağrılarını araştırmak.
- Pi 5'te Metal ve Vulkan sınırlarını incelemek.
- Uyumluluk katmanının nasıl kurulduğunu öğrenmek.
- Teknik gösterim hazırlamak.
- Mach sistem çağrılarının Linux'a nasıl eşlendiğini derste göstermek.
- Tarayıcıdan bağlanan küçük bir uzak masaüstü örneğini incelemek.
- Aynı Metal testini işlemci ve GPU yolunda kıyaslamak.

## Avantajlar
- **Durum dürüst anlatılıyor:** hangi parçanın işlemciyle, hangisinin GPU ile çizildiği yazıyor.
- **İki görüntü yolu:** HDMI ve tarayıcıdan uzak masaüstü var.
- **Günlük kayıt açık:** karşılaşılan sorunlar mühendislik notlarında duruyor.
- **Apple dosyası depoda değil;** gerekli yazılım ayrıca indiriliyor.
- **Uzun günlük paylaşılmış:** yalnız çalışan son komut değil, denenen yol ve engeller de okunabiliyor. Benzer bir uyumluluk projesinde zaman kazandırabilir.
- **Görüntüleyici küçük ve ayrı:** HDMI programı yaklaşık 71 KB; tarayıcı paneli de sistem çağrısı katmanından ayrılmış.
- **Hız yanında koşulu yazıyor:** 20-28 FPS sonucunun 2,8 GHz işlemciyle alındığı ve hangi parçanın GPU kullanmadığı belirtiliyor.
- **Otomatik açılış örneği var:** systemd dosyaları, deneyi her seferinde aynı sırayla başlatmayı kolaylaştırıyor.

## Dezavantajlar
- **Günlük bilgisayar değil:** ana masaüstü yaklaşık 20-28 FPS ve bazı parçalar işlemcide çiziliyor.
- **Kurulum zor:** ayrı x86-64 Linux/WSL makinesi, çapraz derleme, 16 KB sayfa ve 32 GB+ disk gerekiyor.
- **4 GB Pi zorlanır:** takas alanı isteniyor, 8 GB öneriliyor.
- **Lisans riski:** Apple yazılımını Apple dışı donanımda kullanmanın koşullarını ayrıca değerlendirmelisin.
- **iCloud desteği belirsiz:** ilgili açık soru yanıtlanmamış. Apple hesabı kullanman için güvenlik güvencesi yok.
- **Hız aşırtma etkisini gözden kaçırma:** standart Pi hızı ve soğutmasıyla aynı kare sayısı alınmayabilir. Isınınca işlemci yavaşlayıp görüntüyü daha da düşürür.
- **Dayanıklılık ölçülmemiş:** program açılması, uzun süre dosya kaybetmeden çalışacağını göstermez. Takas alanı SD kartı yıpratabilir.
- **Bileşen zinciri kırılgan:** uyumluluk katmanı, yazı tipi, görüntü kitaplığı ve belirli macOS sürümü birlikte çalışmalı; yeni Apple sürümüne kendiliğinden geçemez.
- **Donanım desteği sınırlı:** Wi-Fi, ses, uyku, kamera ve Apple hizmetlerinin Mac'teki gibi çalışacağını varsayma.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **378** · Fork: **43** · Açık issue/PR: **1** · Son commit: [2026-12-16](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi/commit/3ca124e9c4be802692a1f314edb1091ef157a396) · Son sürüm: yok · Son push: 2026-12-16 · Arşiv: hayır · [GitHub](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi)
- Değerlendirme (2026-12-30): **durgun deney** — 13 Aralık 2026'da açıldı, son değişiklik 16 Aralık. GPL-3.0-or-later beyanı README'de, ayrı lisans dosyası yok. Belgeler incelendi, Pi'ye kurulmadı.

## Best practices
- **Senaryo:** Araştırma → **Nasıl kullanılır:** Ayrı disk kullan ve kişisel Apple hesabı ile dosyalarını ekleme.
- **Senaryo:** Performans → **Nasıl kullanılır:** Pi modeli, sıcaklık, işlemci hızı ve görüntü kipini her ölçümle kaydet.
- **Senaryo:** Sorun ayıklama → **Nasıl kullanılır:** Önce yalnız sistem çağrısı ve Terminal'i çalıştır; Dock ile GPU'yu sonra ekle.
- **Senaryo:** Uygun kart → **Nasıl kullanılır:** Pi 5'in 8 GB modelini, etkin soğutmayı ve NVMe diski seç. Önemli verinin bulunduğu SD kartı bu kurulum için silme.
- **Senaryo:** Kurulumdan önce → **Nasıl kullanılır:** README'deki betikleri, yamaları ve Apple dosyasını nereden aldığını oku. Bulunduğun ülkedeki lisans ve kurum kuralını ayrıca değerlendir.
- **Senaryo:** Aşama aşama başlat → **Nasıl kullanılır:** Önce sayfa boyutunu ve çekirdeği doğrula, sonra Terminal'i aç. Finder veya GPU eklemeden sistem çağrısı hatasını ayrı kaydet.
- **Senaryo:** Uzaktan panel → **Nasıl kullanılır:** 8081 portunu internete açma. Yalnız yerel ağda veya SSH tüneliyle kullan; klavyeye giden parola uzak sayfadan geçebilir.
- **Senaryo:** Kare ölçümü → **Nasıl kullanılır:** Pencereyi sabit, kaydırırken ve küçük üç boyutlu uygulamada ayrı ölç. Tek 487 FPS sonucunu masaüstü hızı diye yazma.
- **Senaryo:** Geri alma → **Nasıl kullanılır:** Kurulumdan önce diskin tam görüntüsünü al. Takas ve systemd değişikliğini yazıp deney bitince kartı temiz sistemle yeniden hazırla.

## Alternatifler
- **Raspberry Pi OS** — Pi'yi günlük masaüstü olarak kullanacaksan.
- **iDroid** — Yalnız temel uyumluluk katmanını inceleyeceksen.
- **Mac mini** — Desteklenen macOS ve Apple hizmetleri gerekiyorsa.
- **Asahi Linux** — Tersi yönde, Mac donanımında desteklenen Linux kullanacaksan.
- **Darling** — Linux'ta macOS programı uyumluluğunu Pi'ye bağlı olmadan araştıracaksan.

## Karar özeti
- ✅ **Kullan:** İşletim sistemi uyumluluğunu araştırıyor ve bozulabilecek ayrı bir Pi 5 ayırabiliyorsan.
- ❌ **Kullanma:** Ucuz Mac, iCloud, akıcı masaüstü veya desteklenen günlük sistem arıyorsan.
