# MacOS-on-Raspberry-Pi — Raspberry Pi 5 üzerinde macOS kullanıcı alanı deneyi

**Repo:** https://github.com/yrlmz14/MacOS-on-Raspberry-Pi · **Dil:** C · **Lisans:** GPL-3.0-or-later (README)

## Ne işe yarar?
Bu proje, macOS 27'nin kullanıcı programlarını Raspberry Pi 5 üzerinde Linux süreçleri gibi çalıştırmayı deniyor. Finder, Terminal ve Sistem Ayarları açılabiliyor; ARM komutlarını Pi'nin işlemcisi yürütürken uyumluluk katmanı macOS sistem çağrılarını karşılıyor. HDMI veya tarayıcıdan görüntü alınabiliyor. Proje kendisini açıkça kavram denemesi olarak tanımlıyor.

## Kullanım alanları
- macOS ve Linux sistem çağrılarını araştırmak.
- Pi 5'te Metal ve Vulkan sınırlarını incelemek.
- Uyumluluk katmanının nasıl kurulduğunu öğrenmek.
- Teknik gösterim hazırlamak.

## Avantajlar
- **Durum dürüst anlatılıyor:** hangi parçanın işlemciyle, hangisinin GPU ile çizildiği yazıyor.
- **İki görüntü yolu:** HDMI ve tarayıcıdan uzak masaüstü var.
- **Günlük kayıt açık:** karşılaşılan sorunlar mühendislik notlarında duruyor.
- **Apple dosyası depoda değil;** gerekli yazılım ayrıca indiriliyor.

## Dezavantajlar
- **Günlük bilgisayar değil:** ana masaüstü yaklaşık 20-28 FPS ve bazı parçalar işlemcide çiziliyor.
- **Kurulum zor:** ayrı x86-64 Linux/WSL makinesi, çapraz derleme, 16 KB sayfa ve 32 GB+ disk gerekiyor.
- **4 GB Pi zorlanır:** takas alanı isteniyor, 8 GB öneriliyor.
- **Lisans riski:** Apple yazılımını Apple dışı donanımda kullanmanın koşullarını ayrıca değerlendirmelisin.
- **iCloud desteği belirsiz:** ilgili açık soru yanıtlanmamış. Apple hesabı kullanman için güvenlik güvencesi yok.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **378** · Fork: **43** · Açık issue/PR: **1** · Son commit: [2026-12-16](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi/commit/3ca124e9c4be802692a1f314edb1091ef157a396) · Son sürüm: yok · Son push: 2026-12-16 · Arşiv: hayır · [GitHub](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi)
- Değerlendirme (2026-12-30): **durgun deney** — 13 Aralık 2026'da açıldı, son değişiklik 16 Aralık. GPL-3.0-or-later beyanı README'de, ayrı lisans dosyası yok. Belgeler incelendi, Pi'ye kurulmadı.

## Best practices
- **Senaryo:** Araştırma → **Nasıl kullanılır:** Ayrı disk kullan ve kişisel Apple hesabı ile dosyalarını ekleme.
- **Senaryo:** Performans → **Nasıl kullanılır:** Pi modeli, sıcaklık, işlemci hızı ve görüntü kipini her ölçümle kaydet.
- **Senaryo:** Sorun ayıklama → **Nasıl kullanılır:** Önce yalnız sistem çağrısı ve Terminal'i çalıştır; Dock ile GPU'yu sonra ekle.

## Alternatifler
- **Raspberry Pi OS** — Pi'yi günlük masaüstü olarak kullanacaksan.
- **iDroid** — Yalnız temel uyumluluk katmanını inceleyeceksen.
- **Mac mini** — Desteklenen macOS ve Apple hizmetleri gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** İşletim sistemi uyumluluğunu araştırıyor ve bozulabilecek ayrı bir Pi 5 ayırabiliyorsan.
- ❌ **Kullanma:** Ucuz Mac, iCloud, akıcı masaüstü veya desteklenen günlük sistem arıyorsan.
