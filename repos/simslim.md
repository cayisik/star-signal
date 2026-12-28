# simslim — Bir Mac'te daha fazla iOS/tvOS/watchOS/visionOS simülatörü çalıştırmak için gereksiz arka plan servislerini kapatan macOS aracı

**Repo:** https://github.com/MobAI-App/simslim · **Dil:** Go (+ SwiftUI masaüstü uygulaması) · **Lisans:** MIT

## Ne işe yarar?
Yeni açılan bir iOS simülatörü Siri, Spotlight indeksleme, fotoğraf analizi, iCloud senkronizasyonu gibi ~180 arka plan servisi başlatır ve tek başına ~4 GB bellek kullanır. simslim, simülatörün kendi launchd veritabanına kalıcı `disable` girdileri yazıp seçilen servisleri kapatır; bellek kullanımı yaklaşık dörtte bire iner (4.0 GB → 0.9 GB, 258 → 70 süreç). Mac'in kendisine hiç dokunmaz, yalnızca hedef simülatörü değiştirir ve `simslim off` ile stok hâle geri alınır.

## Kullanım alanları
- Aynı Mac'te çok sayıda simülatör açık tutan iOS/tvOS/watchOS/visionOS geliştirme (12–19 simülatör 16 GB'lık bir makinede raporlanıyor).
- Her ajana bir simülatör veren ajan tabanlı geliştirme/test akışları (Claude Code + MobAI gibi).
- CI'da paralel UI test worker'ları ve `xcodebuild` parallel-testing clone'ları.
- Düşük RAM'li Mac'te simülatör sayısını artırmak ya da mevcutları rahatlatmak.
- Simülatör yönetimi: `clone`, `repair-clone`, `rename`, `erase`, `delete`, disk analizi/temizliği.
- Kendi aracınıza gömmek: repo kökü bağımlılıksız bir Go kütüphanesi olarak içe aktarılabilir.

## Avantajlar
- Ölçülebilir ve bağımsız ölçümlerle de doğrulanan kazanç: DraftVM iOS 26.5'te 3.8 GB → 1.1 GB, iOS 27.0'da 12.9 GB → 3.5 GB ölçtü; `simslim measure` ile kazancı kendiniz doğrulayabilirsiniz.
- Kalıcı ve geri alınabilir: `disable` girdileri simülatörün kendi launchd deposunda yaşar, reboot sonrası da sürer; `off` tek komutla stoğa döner.
- Allowance (allowlist) yaklaşımı: yalnızca güvenli olduğu bilinen daemon'lara dokunur; `--except`/`--keep` ile gereken özellikler açık tutulur.
- Güvenlik ağları: `doctor` (testlerin ihtiyaç duyduğu feature'lar çalışıyor mu?), `verify` (profil tam uygulanmış mı?), `--json` ve profiller (`ci.json`/`dev.json`).
- `watch` modu yeni açılan ve paralel test clone'larını ilk boot'tan itibaren slim tutar.
- MIT lisansı, aktif bakım (son commit 2026-11-30, v0.15.0) ve Homebrew kurulumu (`brew install mobai-app/tap/simslim`).

## Dezavantajlar
- Yalnızca macOS: Xcode ve simülatör runtime'ı şart; Linux/Windows CI'da çalışmaz.
- Kapattığı özellikler gerçekten bozulur: push (`apsd`), StoreKit (`storekitd`), universal link'ler (`swcd`), Spotlight araması, iCloud, HealthKit, Contacts/Photos/Calendar seçicileri. `--except store` ile ödeme sayfası sorunları daha önce yaşandı (#21, #26).
- iOS 18.5 öncesi runtime'larda disable girdileri reboot'ta kaybolur; `--no-reboot` ile her boot sonrası yeniden uygulamak gerekir.
- İlk slim işlemi reboot (veya en azından bir boot döngüsü) gerektirir; yavaş paylaşımlı CI runner'larında 10 dakikalık varsayılan deadline `context deadline exceeded` ile aşılabilir (`--boot-timeout` gerekir).
- macOS 27.2 / Xcode 27.2 host'larında dyld shared cache paylaşılmadığında simülatör başına bellek 4 kata kadar şişebiliyor (açık issue #73); iOS 27 runtime'ları zaten çok daha ağır ve slim tabanı ~2.3–3.5 GB.
- Genç proje (Temmuz 2026'da açıldı): CLI/API hızlı değişiyor, Xcode/simülatör güncellemeleriyle kırılmalar olabilir; yarım kalan bir işlem ardından ara durum için dokümante çözüm `off` + tekrar denemektir.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **5.103** · Fork: **199** · Açık issue/PR: **1** · Son commit: **2026-12-18** · Son sürüm: **v0.18.0** (2026-12-18) · Son push: 2026-12-18 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-18 ve aynı gün v0.18.0 sürümü yayınlanmış; 1 açık issue ile düzenli sürüm temposu sürüyor.

## Best practices
- **Senaryo:** CI'da her iş için 10 simülatör açmak → **Nasıl kullanılır:** Bir kez slim'leyip simülatörü cache'leyin (maintainer önerisi; `mobai-ci sim prepare`), her koşuda sıfırdan slim'lemek yerine cache'ten boot edin.
- **Senaryo:** Push/StoreKit/universal-link test eden bir suite → **Nasıl kullanılır:** `--except store,web` (veya `--keep com.apple.apsd`) kullanın; iş başında `simslim doctor <udid> --requires push,storekit,universal-links` ile preflight yapın.
- **Senaryo:** Paralel UI testleri (`xcodebuild ... -parallel-testing-enabled YES`) → **Nasıl kullanılır:** Testten önce `simslim watch --except web,store &` çalıştırın; clone'lar açıldıkça slimlenir, iş bitince Ctrl-C.
- **Senaryo:** Tekrarlanabilir ekip kurulumu → **Nasıl kullanılır:** `ci.json`/`dev.json` profilini repoda tutun, `simslim on <udid> --profile ci.json` ile uygulayın; `simslim verify <udid> --profile ci.json || simslim on ...` ile drift'i otomatik onarın.
- **Senaryo:** Ödeme/Photos picker gibi tek ürünü test etmek → **Nasıl kullanılır:** Reboot istemiyorsanız `simslim enable <udid> icloud,photos` ile geçici açın, iş bitince `simslim disable`; kalıcı olsun istiyorsanız `--save dev.json` ekleyin.
- **Senaryo:** Bellek bütçesi planlamak → **Nasıl kullanılır:** README tablosuna değil, kendi makinenizde `simslim measure <udid>` çıktısına güvenin; host macOS/Xcode sürümünü sabit tutun (iOS 26 tercih edilir, iOS 27'de 3–13 GB arası değişebilir).

## Alternatifler
- **xcrun simctl (stok araçlar)** — Başka bir araç kurmak istemiyorsanız ve simülatör sayısını düşürmek sizin için yeterliyse; servis kapatma yeteneği olmadığı için aynı kazancı vermez.
- **Daha güçlü donanım / daha büyük hosted CI runner** — Bellek sorununu doğrudan parayla çözmek istiyorsanız; simslim'in aksine simülatör başına maliyeti düşürmez, sadece tavanı yükseltir.
- **Bulut cihaz çiftlikleri (BrowserStack, Sauce Labs, Firebase Test Lab vb.)** — Gerçek cihaz matrisi veya tamamen yönetilen altyapı gerekiyorsa; yerel Mac'teki hız ve kontrolü kaybedersiniz.
- **mobai-ci (aynı ekip)** — GitHub Actions üzerinde hazır simülatör hazırlama adımı istiyorsanız; simslim'i içeren tamamlayıcı bir katman, alternatif değil.

## Karar özeti
- ✅ **Kullan:** Mac'te aynı anda çok simülatör (ajanlar, paralel UI test, CI) çalıştırıyorsanız ve testleriniz kapatılan servislere bağımlı değilse.
- ❌ **Kullanma:** Simülatörde push/StoreKit/iCloud/HealthKit gibi tam sistem davranışını test ediyorsanız, Linux/Windows hedefliyorsanız ya da macOS 27 / Xcode 27 host'ta iOS 27 bellek bütçesini sıkı yönetiyorsanız (önce issue #73'ü okuyun).
