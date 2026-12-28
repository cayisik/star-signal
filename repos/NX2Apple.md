# NX2Apple — kendi Switch oyun kopyalarını Apple silicon Mac, iPhone ve iPad'de yerel uygulama olarak çalıştıran tıklamalı dönüştürücü

**Repo:** https://github.com/LNPANDY/NX2Apple · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
NX2Apple, kendi Switch oyun dökümlerinizi (NSP/XCI ve kendi `prod.keys` dosyanız) bir emülatör gibi taklit etmek yerine, oyun kodunu bir kez yazılımı değiştirip Metal'e çevirerek Apple silicon üzerinde yerel bir macOS uygulamasına ya da iPhone/iPad için tek bir ortak uygulamaya paketler. README'ye göre asıl motor işini yapan **nxnative** (seedds/nxnative) projesinin topluluk çatalıdır; bu depo tıklamalı macOS/Windows başlatıcıyı, oyun kütüphanesini ve bir yama kuyruğunu ekler. 645 oyun profili (51'i Switch 2) tanımlıdır; oyun verisi, anahtar veya firmware depoda yoktur.

## Kullanım alanları
- Kendi kartuşundan/dijital satın alımından yasal yedeği olan Switch oyunlarını Mac'te tıklamalı kütüphaneden başlatmak
- Aynı oyunları iPhone/iPad'de tek bir sideload'lı kabuk uygulamada toplamak (portre/landscape kütüphane, kayıt senkronu, Amiibo sanal kartları)
- Mac ya da Windows üzerinden iPhone için IPA/`DmGame.framework` derleyip Xcode ile kendi takımına imzalatmak
- Oyun kayıtlarını iCloud ile Mac↔iPhone arasında taşımak, JKSV/Checkpoint yedeklerini içe/dışa aktarmak
- Switch 2 oyunlarını (`.nup` veya `base/updates/dlc` klasörü, `prod.keys` gerekmez) Mac ve iPhone'da denemek

## Avantajlar
- "Emülatör değil": JIT derleme yok, oyun kodu yerel ARM64 çalışır; iOS'ta emülatörlerin takıldığı JIT kısıtına da takılmaz
- Sıfır kurulum çabası: başlatıcı kendi Python'unu ve araçlarını taşır; Homebrew/Python gerekmez, bağımlılık sayfası tek tıkla kurar
- Olgun kütüphane: 645 oyun profili, oyun başına başlatma seçenekleri, çerçeve üretimi (MetalFX 30→60), LAN oynama, HDR ekran görüntüsü, 10 arayüz dili
- Hızlı bakım: kurulalı 2 ay olmasına rağmen neredeyse günlük commit, haftalık sürüm; motoru upstream nxnative'den otomatik eşitler
- Aktarım kolaylığı: kurulu oyunların yoklama (Refresh) ile güncellenmesi, DLC'lerin korunması, zstd sıkıştırılmış derleme tohumları
- Açık kaynak (MIT) + Windows için ayrı x64 başlatıcı

## Dezavantajlar
- **Donanım/OS eşiği yüksek:** Apple silicon Mac şart; NVN oyunları için Xcode 27.2 + macOS 26.6+, iPhone/iPad için iOS/iPadOS 26+ ve görece yeni cihaz (upstream A17 Pro / M1+ diyor). Eski iPhone'lar desteksiz
- **Sadece profili olan oyunlar:** listede olmayan bir oyun için ayrı "bring-up" çalışması gerekir; listedeki çoğu profil henüz telefonda denenmemiş
- **İmzasız başlatıcı ve sideload:** macOS ilk açılışta sağ tık→Aç ister; iPhone uygulaması ücretsiz Apple ID ile 7 günde bir yeniden imzalanır. Büyük oyunlarda bellek için "Increased Memory Limit" hakkı şart (AltStore Classic/Impactor/Xcode; Sideloadly düşürür)
- **Hukuki gri alan:** `prod.keys` ve NSP/XCI dökümü gerektirir; Nintendo geçmişte emülatörlere (yuzu/Ryujinx) hukuki baskı yaptı. Kasım 2026 itibarıyla nxnative/NX2Apple aleyhine bir DMCA kaydı görünmüyor ama garanti değil, ülkeden ülkeye backup yasası değişir
- **Telefonda performans:** Reddit yorumları "çalışıyor, harika" dese de aktif soğutmasız telefonlarda hızlı termal kısılma bildirilmiş; ilk sahnelerde gölgelendirici derleme takılmaları normal
- **Disk maliyeti ve issue yükü:** oyun başına GB'larca `romfs.img` + boru hattı arşivi (ör. yaklaşık 2 GB ek); 2 aylık projede 101 açık issue ve yüksek trafik, çatal upstream'e bağımlı

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **10.761** · Fork: **1.264** · Açık issue/PR: **104** · Son commit: **2026-12-20** · Son sürüm: **v1.5.5** (2026-12-20) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-20, son push 2026-12-22, son sürüm 2026-12-20 (v1.5.5); 2 ayda 10.761 yıldıza ulaşan haftalık sürüm temposu sürüyor.

## Best practices
- **Senaryo:** İlk deneme, tek oyun (ör. Hades II veya Animal Crossing) → **Nasıl kullanılır:** Sürümü indir, sağ tık→Aç ile başlat, kurulumda "Download repository" ile `~/NX2Apple` klonunu çek, Xcode 27.2'yi ayrı isimle kurup Settings→Tools'tan seç, önce **This Mac** hedefiyle derle; stabilse aynı oyunu iPhone/iPad hedefiyle derle.
- **Senaryo:** iPhone'da büyük oyun (Tears of the Kingdom tarzı) → **Nasıl kullanılır:** Ücretsiz Apple ID yerine AltStore Classic 2.2+ / Impactor / Xcode Personal Team kullan; ENTITLEMENTS.md'deki "Increased Memory Limit" adımını uygula, `Documents/env.txt` içine `DM_FPS_TARGET=30` yazıp ısınmayı sınırla.
- **Senaryo:** Güncelleme sonrası bozulma korkusu → **Nasıl kullanılır:** Oyunu baştan derlemek yerine kütüphanede **Refresh** veya **Batch refresh** kullan; DLC ve kayıtlar korunur. Yeni sürüm NSP'si için Rebuild yolunu seç.
- **Senaryo:** Mod veya ince ayar → **Nasıl kullanılır:** Modu `Documents/games/<title ID>/mods/<ad>/romfs/` altına koy (kabuk `DM_ROMFS_OVERLAY`'ı kendisi ayarlar); oyuna özel ayarları `Library/Application Support/nxnative/<title ID>/env.txt` dosyasına yaz.
- **Senaryo:** Hata bildirimi → **Nasıl kullanılır:** Başlatıcı/derleme sorunları için repo issue formları + "Copy diagnostics" ve Build log; oyunun çökmesi/performansı için upstream **seedds/nxnative** issue; anahtar/oyun dosyası asla eklenmez.

## Alternatifler
- **seedds/nxnative** — terminalden derlemeyle uğraşmak istemiyorsan değil, tersine; GUI yerine komut satırı ve daha güncel/deneysel özellikler öncelikliyse
- **jhaizhou-ops/S2Arm** — Android (Beta) desteği de istiyorsan ya da daha geniş platform/cihaz tabanı ve Apache-2.0 arıyorsan
- **iCosiSenpai/AetherNX** — nxnative üzerine farklı bir Studio/Companion paketi ve oyun profili koleksiyonu denemek istiyorsan
- **kencalx/NX18** — en yeni donanıma (iPhone 18/Duo, Metal 4, iPad M3+) özel hedeflenmiş bir türev arıyorsan
- **widmonstertony/nxnative** — iOS 16.1–17 / eski A10X iPad gibi NX2Apple'ın desteklemediği cihazlarda çalıştırmak istiyorsan
- **Resmi Nintendo Switch / Nintendo Switch Online** — hukuki risk ve sideload zahmeti istemiyorsan, taşınabilir oyun için tek sorunsuz yol

## Karar özeti
- ✅ **Kullan:** Apple silicon Mac'in ve görece yeni bir iPhone/iPad'in varsa, oyunlarının kendi yasal dökümü/anahtarı zaten varsa, tıklamalı araçla profilli oyunları (özellikle Mac'te) denemek istiyorsan; hukuki riski bilinçli olarak üstleniyorsan.
- ❌ **Kullanma:** Intel Mac veya eski iPhone/iPad kullanıyorsan; sadece listede olmayan oyunlarla ilgileniyorsan; ücretsiz Apple ID ile 7 günlük yeniden imzalama istemiyorsan; Nintendo'nun emülatör davaları nedeniyle hukuki riski sıfırlamak istiyorsan; kararlı, düşük issue'lu ve uzun süredir oturmuş bir araç arıyorsan.

