# DroidDeck — Android telefona ve elde taşınır cihaza kök gerektirmeden SteamOS benzeri oyun deneyimi getiren açık kaynak Steam/Proton çalıştırıcısı

**Repo:** https://github.com/Droid-Deck/DroidDeck · **Dil:** Kotlin · **Lisans:** GPL-3.0

## Ne işe yarar?
DroidDeck, Android üzerinde kendi başlatıcısı (launcher) olarak çalışır ve içine kurduğu Linux çalışma zamanı + Proton/FEX katmanıyla gerçek Steam istemcisini ve Windows PC oyunlarını cihazın kendisinde açar. Steam'in oyun modu (Big Picture) arayüzünü, tam bir Linux masaüstünü, GOG/Epic Games/Xbox/Battle.net gibi diğer mağazaları, emülatörleri ve deneysel SteamVR/Android XR desteğini tek pakette sunar. Reklam, abonelik, telemetri ve kapalı bileşen yoktur; kurulum APK'yı yükleyip Linux çalışma zamanını indirmekle başlar (~3 GB + masaüstü için ~1,1 GB boş alan).

## Kullanım alanları
- Snapdragon/Adreno 730+ telefon veya el konsolunu (AYN Thor, Retroid vb.) Steam Deck benzeri cihaza çevirmek
- Steam kütüphanesindeki Windows oyunlarını çevrimdışı, yerel kurulumla oynamak (bulut kayıtlarıyla senkron)
- GOG, Epic Games, Xbox, Battle.net, Humble Bundle gibi Steam dışı mağazalardaki oyunları tek arayüzden yönetmek
- Aynı cihazda oyun modundan çıkıp Kubuntu tabanlı Linux masaüstünde terminal/uygulama kullanmak
- Geliştirme/merak: FEX, DXVK, VKD3D-Proton ve Proton yamaları üzerinde deney yapmak, XR/VR (Quest, akıllı gözlük) kurulumlarını test etmek

## Avantajlar
- %100 açık kaynak (Kotlin + Rust + Go bileşenleri), GPL-3.0; reklam, abonelik, telemetri ve tescilli bileşen yok
- Gerçek Steam istemcisi ve Valve'ın Proton/FEX hattı üzerine kurulu; sadece "Windows oyunu başlatıcı" değil, SteamOS deneyiminin çoğu (kütüphane, kayıt durumu, mağaza entegrasyonları)
- Kök (root) gerekmez; Android 8+ ve Adreno 730 veya üstü cihazlarda resmi destek
- Hızlı gelişim: 0.8.0085 sürümü 0.8.0'dan dört gün sonra 105 birleştirilmiş PR ile geldi; son sürümde kayıt durumu (save state), 400+ recomp (PC klasiklerinin Android'e yeniden derlenmiş portları) sekmesi gibi büyük özellikler var
- Zengin çevre: Discord topluluğu, cihaz raporları, sürüm notları ve ayrıntılı lisans/atıf dokümantasyonu

## Dezavantajlar
- Donanım kapısı sert: resmi destek Adreno 730+ ile sınırlı; Adreno 6xx/Mali/Xclipse/PowerVR deneysel, Adreno 710 şu an desteklenmiyor — amiral gemisi Snapdragon dışındaki cihazlar için pratikte kullanılamaz
- Kurulum sürtünmesi: Android 14+'ta "çocuk süreç kısıtlamasını kapatma", kablosuz hata ayıklama eşleştirmesi gibi adımlar var; topluluk incelemeleri tek ekranlı cihazlarda bu adımı zorlayıcı buluyor, bazı cihazlarda ses cızırtısı için ek düzeltme gerekiyor
- Ağır oyunlarda ısınma, pil tükenmesi (bir saat altına inebiliyor) ve depolama baskısı; microSD'den kurulum ve yükleme yavaş, 3–4 GB'lık kayıt durumları ekstra yer istiyor
- Yüksek issue yükü ve volatilite: 688 açık issue + 347 açık PR; sürümler arası hızlı değişim (0.8.x içinde save state gibi deneysel ayarlar, sürücü/çalışma zamanı güncellemeleri) regresyon riski taşıyor
- Uyumluluk garanti değil: her oyun/anti-cheat çalışmıyor; Steam, Proton, FEX, Mesa ve Android güncellemeleriyle kırılma riski var; GPL-3.0 ve bileşen lisansları (LGPL, MIT, zlib) karışık, ticari kapalı ürün içine gömülemez
- APK yalnızca GitHub Releases'ten geliyor, Play Store yok; kurulum ve güncelleme kullanıcı sorumluluğunda

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **25.412** · Fork: **1.303** · Açık issue: **688** (ayrıca 347 açık PR; API toplamı 1.035) · Son commit: 2026-12-21 · Son sürüm: **0.8.0085** (2026-12-11)
- 2026-09-24'te açıldı, yaklaşık 3 ayda 25.4K yıldız; son haftalarda neredeyse günlük commit.
- Değerlendirme: **aktif** — yoğun geliştirme ve düzenli sürüm var; ancak yüksek issue/PR hacmi ve deneysel donanım desteği nedeniyle "olgun kararlı araç" değil, hızlı ilerleyen proje.

## Best practices
- **Pilot kurulum (yedek cihazda):** APK'yı Releases'ten yükle → Geliştirici seçeneklerinden gerekli kısıtlamayı kapat → Linux çalışma zamanını kur → Steam girişi yap ve önce kütüphanedeki bir-iki eski/basit oyunla dene. Ana telefonunu ilk günden birincil launcher yapma.
- **Depolama planı:** Dahili depoda en az 8–10 GB boş yer bırak (çalışma zamanı + masaüstü + tek oyun); yükleme hızı için oyunları microSD yerine dahili diske kur, microSD'yi yalnızca arşiv için kullan.
- **Isınma/pil yönetimi:** Harici gamepad kullan ve termal kılıf/aktif soğutmalı cihaz tercih et; ağır oyunlarda güç/performans ayarlarını düşür, kayıt durumunu (save state) yalnızca uzun oyun oturumlarında ve yer varsa aç (açıkken kare hızı düşer).
- **Güncelleme disiplini:** Sürüm notlarını (`docs/releases`) okumadan güncelleme; bileşen/sürücü otomatik güncellemelerini kayıtlı save state'ler varken beklet. Sorun çıkarsa `Share logs` çıktısını Discord #bug-reports'ta paylaş.
- **Mağaza ve recomp kullanımı:** Epic/GOG/Xbox hesaplarını yalnızca kendi hesabınla ekle; Recomp sekmesinden yalnızca sahip olduğun oyunların portlarını listeden seç, kaynak/ROM indirme.

## Alternatifler
- **Winlator** — root gerektirmeyen, Wine tabanlı, geniş cihaz uyumluluğu arayan ve Steam arayüzü derdi olmayan klasik Android Windows oyunu çözümü istiyorsan
- **GameHub / GameNative** — daha geniş GPU desteği ve tek tek oyun başlatma odaklı, hafif bir kurulum yeterliyse
- **Armada OS** — cihaza baştan Linux tabanlı işletim sistemi kurmayı gerektiren (root/bootloader) daha derin Steam entegrasyonu istiyorsan
- **Moonlight / Sunshine** — yerel güçlü PC'den yayın yapmak yeterliyse, ısınma/pil/depolama sorunlarını hiç yaşamak istemiyorsan
- **Steam Deck / Windows el konsolu** — uyumluluk ve kararlılık birinci öncelikse, donanım maliyeti göze alınabiliyorsa

## Karar özeti
- ✅ **Kullan:** Snapdragon 8 Gen 1+ (Adreno 730+) bir telefon/el konsolun varsa, root atmadan Steam kütüphaneni çevrimdışı oynamak istiyorsan ve kurulum ve ısınma zorluklarını göze alıyorsan; hızlı gelişen, açık kaynak bir projeye katkı/geri bildirim vermeye istekliysen.
- ❌ **Kullanma:** Adreno 730 altı, Mali/Xclipse/PowerVR veya Adreno 710 cihazdaysan; tek cihazın ve birincil launcher'ın olacaksa, kararlılık ve düşük risk şartsa; Play Store dışı APK kurmak istemiyorsan veya ticari kapalı bir ürüne gömmeyi planlıyorsan (GPL-3.0).
