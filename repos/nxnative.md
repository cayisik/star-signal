# nxnative — Switch ve Switch 2 oyunlarını Apple çipi üzerinde yerel olarak çalıştıran (emülatör değil) derleme aracı

**Repo:** https://github.com/seedds/nxnative · **Dil:** Objective-C · **Lisans:** MIT

## Ne işe yarar?
nxnative bir emülatör değildir: sahip olduğun Switch oyun dosyalarını (`.nsp`, `.xci`, `.nsz`, `.xcz` + `prod.keys`) Mac'te bir kez işleyip oyunun kendi ARM64 kodunu Apple çipinde koşan, grafiklerini NVN → Metal'e taşıyan bir uygulamaya çevirir. Çıktı ya Apple silicon Mac için `.app`, ya da iPhone/iPad için imzasız bir IPA'dır (AltStore/Sideloadly gibi araçlarla sideload edilir). Switch 2 oyunları ise `.nup` dosyası veya dump klasöründen, `prod.keys` gerekmeden paketlenir; şu an yalnız Mac'te test edilmiş durumda. Repo hiçbir oyun dosyası içermez; Nintendo veya yayıncılarla bağlantılı değildir.

## Kullanım alanları
- Kendi Switch kütüphanesindeki test edilmiş oyunları iPhone 15 Pro+/iOS 26 veya M1+ iPad'de yerel uygulama olarak oynamak
- Aynı oyunu `--platform mac-app` ile Apple silicon Mac'te Finder'dan açılan bir `.app` olarak çalıştırmak
- Switch 2 oyunlarını (Donkey Kong Bananza, Mario Kart World, Cyberpunk 2077 vb.) Mac'te `.nup` üzerinden paketlemek
- Hızlı denemeler ve ileri ayarlar için `--show-fps`, `--romfs separate`, `--prepare-xcode` gibi seçeneklerle özelleştirilmiş derleme yapmak
- Terminal istemeyenler için repodaki minimal macOS GUI (`gui/`, Releases'te `.dmg`) veya topluluk ön yüzleri (NX2Apple, Cartouche, LumaNX, nxnative Easy) kullanmak
- Geliştiriciler için: oyun profili (title ID) ekleyerek yeni oyun portlama ve `docs/development.md` üzerinden shader/host katmanına katkı

## Avantajlar
- Emülatör katmanı yok: oyunun kodu yerel koştuğu için r/NativePortsOniOS ve r/macgaming'deki kullanıcı deneyimlerine göre gecikme ve performans emülatörlerden iyi (örn. Zelda BotW iPad Air M3'te 60 fps)
- Emülatörlerin aksine JIT gerekmiyor; derleme önceden Mac'te yapılıyor, telefonda çalışma zamanı çevirisi yok
- Kapsam hızla genişliyor: oluşturulmasından bu yana ~2 ayda 126+ oyun profili, Switch 2 desteği (31 Ekim 2026'dan itibaren) ve 18+ oyunda 60 fps
- MIT lisanslı, açık kaynak; Ryujinx shader çevirisi, LibHac, Atmosphère referansları gibi olgun projelerin üzerine kurulu
- Çok canlı geliştirme: günlük commit, aynı gün içinde birden fazla GUI sürümü (en son `gui-v1.0.202612211004`)
- Topluluk ekosistemi oluşmuş: dokuzdan fazla harici ön yüz/launcher projesi README'de listeleniyor

## Dezavantajlar
- Ciddi donanım/Yazılım eşiği: derleme için Apple silicon Mac + macOS 26.6+ + Xcode 27.0+ (27.2 önerilir), oynamak için iPhone 15 Pro+ (A17 Pro) / M1+ iPad ve iOS/iPadOS 26+; eski cihazda uygulama oyunu başlatmıyor
- Sadece test edilmiş oyunlar güvenilir: profili olmayan oyun "geçici profil" ile tahmini derlenir ve açılmayabilir; profil belirli oyun sürümüne bağlı, güncelleme sonrası yeniden uyarlama gerekir
- İlk derleme 30–60 dakika ve oyun boyutunun ~2 katı + 10 GB boş disk ister; IPA çok büyük olabilir (BotW ~14 GB, kurulumda ~3 katı alan)
- Sideload sınırları: LiveContainer Game Mode'u kapatıp belleği ~6 GB ile sınırlar; en ağır oyunlar için ücretli Apple Developer hesabıyla `--prepare-xcode` + Xcode kurulumu gerekir; 2 GB üstü dosyalar AltServer/IPA araçlarında takılabilir
- Bilinen grafik boşlukları: amiibo yok, çevrimiçi oyun yok, koşullu/indirect çizim kısıtları, multi-viewport eksik; Mac'te Mario menü/diyalog metinleri boş, başka bir Metal derleyicisiyle bozulma raporu (issue #242) çözülmemiş
- Hukuki/ToS riski ve kirli veri sınırı: kendi dump'ladığın oyun ve `prod.keys` şart; Nintendo'nun emülatör/araç kapatma geçmişi düşünülünce proje hedef alınabilir (10 Kasım 2026 itibarıyla nxnative'i adlandıran DMCA kaydı yok)
- Depo çok büyük (~1,9 GB; araç zinciri ikilileri repoda) ve yeni bir proje olmasına rağmen 249 açık issue var; hızlı geliştirme sık breaking change getirebilir; Android ve Windows'ta oynama yok

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **17.982** · Fork: **3.317** · Açık issue/PR: **235** · Son commit: **2026-12-22** · Son sürüm: **gui-v1.0.202612220600** (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-22, son sürüm 2026-12-22 (gui-v1.0.202612220600); günlük commit ve aynı gün sürüm temposu 17.982 yıldızla sürüyor.

## Best practices
- **Derleme öncesi uyumluluk kontrolü:** `heyflorin.github.io/nx-game-list` ve `dm/games/README.md` tablosundan oyunun test edildiği sürümü doğrula; klasördeki update dosya adının o sürümle eşleşmesi şart (BotW gibi test edilmiş bir oyunla başla).
- **Xcode'u sabitle:** `sudo xcode-select -s /Applications/Xcode-27.2.app` çalıştır; 27.0 altı NVN shader derlemesini baştan durduruyor, farklı sürümler bilinen bir bozulma raporuna (#242) yol açıyor.
- **Sıcak yeniden derleme:** İlk derlemeden sonra IPA'nın yanındaki `.idx` dosyasını ve aynı klasör düzenini koru; değişmeyen adımlar atlanır, sonraki derlemeler dakikalar sürer.
- **Büyük oyunlarda kurulum:** `--romfs separate` ile IPA'yı küçük tut ve oyun dosyalarını script'in yazdırdığı tek seferlik komutla kopyala; ağır oyunlarda LiveContainer yerine `--prepare-xcode` + Xcode ile doğrudan kur ve "Increased Memory Limit" iznini aç.
- **Switch 2 oyunları:** `.nup` dosyasını veya `base/exefs|romfs` düzenindeki dump klasörünü ver, `-k` kullanma; Switch 1 Edition içeren NUP'ta yanlış programı paketlememek için `--program 0` bayrağını bil.

## Alternatifler
- **Ryujinx / diğer Switch emülatörleri (Mac, PC)** — geniş oyun uyumluluğu ve güncel sürüm takibi öncelikse; nxnative ise sadece test edilmiş oyunlarda ve Apple cihazlarda hız/gecikme avantajı arıyorsan
- **MeloNX** — iPhone'da emülatör tabanlı, JIT ve GetMoreRam izniyle çalışan çözüm isteniyorsa (nxnative JIT istemez)
- **MacNativeGames** — yalnız Mac'te Zelda odaklı, topluluk sürümü bir yol yeterliyse
- **NX2Apple / Cartouche / nxnative Easy / NxNative Launcher** — terminal ve CLI istemiyorsan; kütüphane, rehberli derleme ve kayıt senkronu istiyorsan
- **nx2android / Banana Native** — oyunları Android cihazda çalıştırmak istiyorsan (nxnative Android desteklemiyor)

## Karar özeti
- ✅ **Kullan:** Apple silicon Mac'in ve iPhone 15 Pro+/M1+ iPad'in varsa, oyunlarını kendin dump'ladıysan, iyi test edilmiş oyunlarda emülatörden daha akıcı yerel bir deneyim istiyorsan ve Switch 2 oyunlarını Mac'te denemeye açıksan.
- ❌ **Kullanma:** Eski iPhone/iPad veya Intel Mac kullanıyorsan; rehberli olmayan, test edilmemiş oyunlarda "çalışır" garantisi bekliyorsan; ücretsiz hesapla en ağır oyunları kurmak istiyorsan; yasal/ToS riskini göze alamıyorsan; Windows/Android'de oynamak istiyorsan.
