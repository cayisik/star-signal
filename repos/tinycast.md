# tinycast — Swift ile yazılmış, yerel ve açık kaynak macOS uygulama başlatıcısı

**Repo:** https://github.com/abue-ammar/tinycast · **Dil:** Swift · **Lisans:** AGPL-3.0 (GitHub API lisansı NOASSERTION gösteriyor; LICENSE dosyası AGPL-3.0, README de öyle diyor)

## Ne işe yarar?
Tinycast, macOS'ta tek kısayolla açılan komut paletidir: uygulama başlatır, dosya arar, pencere yönetir, pano geçmişi (clipboard history), snippet, not, hızlı link ve hesap makinesi sunar; Raycast uzantılarını (.rayconfig) da çalıştırabilir. SwiftUI + AppKit ile yazılmış, bağımlılığı olmayan, Electron kullanmayan, telemetrisiz ve hesap gerektirmeyen bir Raycast/Alfred alternatifidir. Kurulum: `brew install --cask tinycast` (veya `tinycast@beta`); macOS 26+ ve Apple silicon şart, Intel için son desteklenen sürüm v0.19.1.

**Depo yapısı.** [İncelenen sürümde](https://github.com/abue-ammar/tinycast/tree/13909294168d6b45c63fd1c87a3b911052e7b95b) GitHub tarafından listelenen 1641 dosyanın 12 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `Tinycast/` (1021), `Tests/` (246) ve `website/` (177). `Tinycast/` altında en sık görülen uzantıların dağılımı 958 `.swift`, 25 `.json` ve 22 `.svg`. Test adlandırmasına uyan 253 kaynak dosyası arasında [Tests/TinycastTests/App/AppSuite.swift](https://github.com/abue-ammar/tinycast/blob/13909294168d6b45c63fd1c87a3b911052e7b95b/Tests/TinycastTests/App/AppSuite.swift) ve [Tests/TinycastTests/Support/Fixture.swift](https://github.com/abue-ammar/tinycast/blob/13909294168d6b45c63fd1c87a3b911052e7b95b/Tests/TinycastTests/Support/Fixture.swift) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 6 iş akışı tanımı var. [.github/workflows/triage.yml](https://github.com/abue-ammar/tinycast/blob/13909294168d6b45c63fd1c87a3b911052e7b95b/.github/workflows/triage.yml) ve [.github/workflows/release.yml](https://github.com/abue-ammar/tinycast/blob/13909294168d6b45c63fd1c87a3b911052e7b95b/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Raycast/Alfred'e ücretsiz, açık kaynak ve tamamen yerel bir alternatif arayan macOS kullanıcıları
- Uygulama başlatma + dosya arama + hesap makinesi + pencere yerleştirmeyi tek paletten yönetmek
- Pano geçmişi, snippet ve notları tek uygulamada toplamak
- Raycast v2'den `.rayconfig` dışa aktarımıyla uzantılarını taşımak
- Gizlilik odaklı kurulumlar: telemetri yok, hesap yok, veriler Mac'te kalıyor
- Swift/SwiftUI öğrenmek veya katkı vermek isteyen geliştiriciler için temiz bir macOS uygulama kodu tabanı

## Avantajlar
- Native Swift, sıfır bağımlılık, Electron yok; topluluk ölçümlerine göre 100 MB altı bellek kullanımı
- Telemetri yok, hesap yok, ücretsiz; Homebrew cask ve notarized DMG ile kolay kurulum
- Kapsam geniş: başlatıcı, pano geçmişi, pencere yönetimi, snippet, not, hesap makinesi, hızlı link, Raycast uzantıları, AI komutları
- Çok aktif gelişim: 2026-06-29'da açılan repo 6 ayda 10.6K+ yıldıza ulaştı
- Düşük issue yükü (6 açık issue) ve net ürün duruşu: `docs/not-planned.md` neyi neden yapmayacağını açıkça listeliyor
- AGPL-3.0: kodu inceleyebilir, kendi fork'unu yapabilirsin

## Dezavantajlar
- macOS 26+ zorunlu; Sonoma/Sequoia kullanıcıları dışarıda (son Sequoia derlemesi 0.9.7), Intel için resmi destek v0.19.1'de bitmiş
- Pano geçmişi şifrelenmiyor ve menü çubuğu yardımcılarından (ör. Passwords menüsü) kopyalananlar engel listesine takılmıyor — hassas veride dikkat
- Raycast uzantı desteği tam değil; Alfred'den veya eski Raycast (v1) dışa aktarımlarından içe aktarma yok
- Girdi yöntemi (IME) hataları resmen düzeltilmiyor; ABD QWERTY dışı klavye düzenlerinde kısayollar yanlış tetiklenebilir (Çince için `tinycast-cn` fork'u öneriliyor)
- Bilinçli olarak sade tutuluyor: arama geçmişi, pano aramasında bulanık arama, tam pencere yöneticisi özellikleri, tema düzenleyici yok
- AGPL-3.0 lisansı ticari/gizli türev ürünler için kısıtlayıcı; proje genç (6 aylık) ve hızlı değişiyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **10.658** · Fork: **706** · Açık issue/PR: **5** · Son commit: **2026-12-21** · Son sürüm: **v0.22.0** (2026-12-18) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-21, son sürüm v0.22.0 (2026-12-18) ve son push 2026-12-21 ile neredeyse günlük commit ve 3 günde bir sürüm temposu sürüyor.

## Best practices
- **Raycast'ten geçiş denemesi:** Önce Raycast'i silmeden `brew install --cask tinycast` ile kur → Raycast v2 `.rayconfig` dosyanı içe aktar → kritik uzantılarını tek tek dene; eksik olanlar için Raycast'i bir süre daha tut.
- **Güvenli pano geçmişi:** Ayarlar → Clipboard'dan hassas uygulamaları (parola yöneticisi, bankacılık) engel listesine ekle; menü çubuğu yardımcılarının yakalanabildiğini unutma, hassas kopyalamadan sonra geçmişi elle temizle.
- **Kurumsal/yönetim kısıtlı Mac:** Uygulama güncelleyicisi Applications klasörüne yazamıyorsa Homebrew ile kur ve güncelle; beta'yı ayrı cask (`tinycast@beta`) ile dene.
- **Klavye düzeni ABD QWERTY değilse:** Snippet, yapıştırma ve emoji kısayollarını test et; sorun çıkarsa kendi kısayollarını ayarla veya `tinycast-cn` gibi fork'lara bak.
- **Katkı/geliştirme:** Kod tabanı SwiftUI + AppKit, Swift 6.4; değişiklik önermeden önce `docs/not-planned.md` ve `AGENTS.md`/`CONTRIBUTING.md` dosyalarını oku, kapsam dışı istekler reddediliyor.

**Uygulama örneği.** Aynı adla iki uygulama kopyası bulunduğunda sonucun tam yolunu kontrol edin. Birini taşıdıktan sonra dizinin ne zaman yenilendiğine bakın. Sık kullanılan kısayolun yanlış kopyayı açması hızlı aramanın sağlayacağı zamanı kolayca tüketir.

İlgili kaynak — [Package.swift](https://github.com/abue-ammar/tinycast/blob/13909294168d6b45c63fd1c87a3b911052e7b95b/Package.swift).

## Alternatifler
- **Raycast** — olgun ekosistem, eksiksiz uzantı desteği ve takım özellikleri gerekiyorsa (hesap/telemetri ve bulut bağımlılığı kabul edilebilirse)
- **Alfred** — yıllardır oturmuş, güçlü workflow'lar ve Powerpack satın alımıyla klasik masaüstü kullanıcısı için
- **Maccy / Ice / Loop** — sadece pano geçmişi, menü çubuğu veya pencere yönetimi istiyorsan tek işlik hafif araçlar
- **tinycast-cn (fork)** — Çince/Japonca gibi IME kullanan veya Çince uygulama adı araması gereken kullanıcılar için
- **redcast (fork)** — Tinycast'in kapsamını beğenmeyip daha fazla özellik isteyenler için topluluk fork'u (upstream'i takip etmiyor)
- **Spotlight (macOS 26)** — yalnızca temel uygulama/dosya arama yetiyorsa ek kurulum gerektirmez

## Karar özeti
- ✅ **Kullan:** macOS 26+ Apple silicon bir Mac'in varsa, Raycast/Alfred'e ücretsiz + açık kaynak + telemetrisiz yerel bir alternatif arıyorsan ve pano geçmişi/pencere yönetimi/snippet'i tek paletten istiyorsan.
- ❌ **Kullanma:** macOS 26 öncesi veya Intel Mac'teysen; kurumsal gizli türev ürün için AGPL-3.0 uygun değilse; pano geçmişinin şifrelenmesi şartsa; Raycast'in tüm uzantı ekosistemine bağımlıysan veya IME/ABD dışı klavye desteği kritikse.
