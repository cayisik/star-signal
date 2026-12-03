# finder-menu — macOS Finder'a sağ tık menüsüne "New File, Open Terminal Here" gibi eksik aksiyonları ekleyen Swift uzantısı

**Repo:** https://github.com/nikgrbn/finder-menu · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
macOS Finder'a kurulan bir Finder Sync uzantısı + küçük yardımcı uygulama. Klasörde boş alana sağ tıkladığında Finder'ın kendi menüsüne şu aksiyonları ekler: **New File…** (şablona dönüştürülebilir), **Open Terminal Here** (iTerm2/Ghostty/Warp/WezTerm/kitty/Alacritty/Terminal), **Open Folder With ▸** (VS Code, Cursor, Zed, JetBrains, Xcode…), **Copy Path**, **Copy Name** ve **Go to Parent Folder**. Kullanıcının kendi Mac'inde derlenir, ağ kodu ve telemetri içermez.

## Kullanım alanları
- Geliştirici günlük akışı: klasörde terminal açmak, klasörü editörde açmak — Services menüsü dolambaçlarına son
- Hızlı dosya oluşturma: `notes.md`, `main.py`, `.env` gibi sık kullanılan isimleri şablon olarak kaydetme
- Dosya yolu kopyalama: Copy Path / Copy Name ile terminal/chat'e yapıştırma
- Üst klasöre çıkma: `open .` ile açılan pencerelerde Back butonu gri olsa bile bir üste gitme
- Harici disk/ağ paylaşımı (SMB) üzerinde çalışma: menü bu birimlerde de görünür
- Çok dilli ekipler: 11 dil desteği (topluluk çevirileri)

## Avantajlar
- Tam ihtiyaç karşılığı: macOS'ta yıllardır istenen "New File + Terminal Here" ikilisi, Finder'ın kendi menüsünde native görünümle
- Güvenlik tasarımı sağlam: ağ kodu yok, telemetri yok; ~900 satır Swift + 185 satır shell — okunabilir boyut; sandbox'lı uzantı; `findermenu://` linklerini kod imzasıyla doğrulayıp yabancı kaynaklıları yok sayıyor
- Tek izin: yalnızca Go to Parent Folder için Finder kontrolü; Full Disk Access/Accessibility istemiyor
- Kurulum kolay: `brew install nikgrbn/tap/finder-menu && finder-menu enable`; uygulama yok — Finder uzantıyı kendi yükler
- Ayarlanabilir: hangi menü öğeleri görünsün, terminal seçimi (`finder-menu terminal Ghostty`), ikonlar, harici diskler
- Aktif gelişim + topluluk katkısı: ilk haftada 9 çeviri, VSCodium desteği gibi PR'lar; testler + CI var

## Dezavantajlar
- Çok genç: 9 Ekim 2026'da yayınlandı (≈6 günlük), tek geliştirici; v1.x ama olgunluk kanıtı henüz yok
- Cloud klasörlerinde çalışmaz: iCloud Drive, Dropbox, OneDrive, Google Drive (File Provider) klasörlerinde macOS uzantı menülerini göstermiyor — platform sınırı, issue #29 açık
- Notarize edilmemiş: her kurulumda yerel derleme + yerel imza gerekir (Xcode/derleme ortamı); yeniden kurulumda izinler yeniden sorulur
- Sabit aksiyon seti: kendi shell script/AppleScript'ini ekleyemezsin (Service Station gibi araçlar bunu yapar)
- macOS 13+ şartı; Go to Parent Folder ilk kullanımda Finder kontrol izni ister
- Otomatik güncelleme yok (bilinçli: ağ kodu yok) — `brew update && brew upgrade` + `finder-menu enable` manuel
- Küçük yan etki: uzantının çalıştığı diskler Finder kenar çubuğunda Finder Menu ikonu alır (issue #14; ayarlardan kapatılabilir)

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **583** · Fork: **42** · Açık issue/PR: **13** · Son push: 2026-10-16 · Son sürüm: **v1.5.6** (2026-10-16)
- Son commit: 14 Eki 2026 (dün) · Yıldız: ~434 · Fork: ~27 · Açık issue: 2 · Açık PR: 4
- Son sürüm: v1.5.5 (14 Eki 2026) · 71 commit · 9 Eki 2026'da oluşturuldu (≈6 günlük)
- Değerlendirme: **çok aktif ama çok genç** (ilk haftada 1.5.x'e geldi, çeviri PR'ları akıyor; tek geliştirici riski var)

## Best practices
- **Senaryo:** Geliştirici kurulumu → **Nasıl kullanılır:** `brew install nikgrbn/tap/finder-menu && finder-menu enable`; terminal tercihini ayarla (`finder-menu terminal Ghostty`); sık kullandığın dosya tiplerini New File dialogunda "Save as template" ile kaydet (`.env`, `notes.md`)
- **Senaryo:** Güvenlik bilinci → **Nasıl kullanılır:** Kurmadan önce `install.sh` ve `scripts/` altındaki ~185 satır shell'i oku (README zaten bunu öneriyor); ağ kodu olmadığını kendin doğrula; yerel imzalama nedeniyle yeniden kurulumda izinlerin yeniden sorulacağını bil
- **Senaryo:** Güncelleme yönetimi → **Nasıl kullanılır:** `brew update && brew upgrade finder-menu && finder-menu enable` üçlüsünü alışkanlık yap (brew update atlanırsa yeni sürüm bir gün gecikebilir); kaynak kurulumdaysan `git pull && ./install.sh`
- **Senaryo:** Sorun giderme → **Nasıl kullanılır:** Menü görünmüyorsa ⌥ basılı tutup Dock'taki Finder'a sağ tık → Relaunch; System Settings → Login Items & Extensions → Finder extensions'ta açık olduğunu doğrula
- **Senaryo:** Cloud klasörlerinde ihtiyaç → **Nasıl kullanılır:** iCloud/Dropbox/OneDrive klasörlerinde menünün çıkmayacağını baştan kabul et (issue #29); o klasörler için Automator Service veya alternatif uygulama kullan

## Alternatifler
- **New File Menu (App Store, ücretsiz)** — notarize, App Store güveni; yalnız yeni dosya odaklı ve forumlarda "bir süre sonra çalışmayı bırakıyor" şikayetleri var
- **rightNova** — 16 dosya tipi + başlangıç içerikleri (HTML5 iskeleti, Python `__main__` vb.); menü çubuğunda yaşar, sandbox'lı
- **Automator Services (native)** — üçüncü parti uygulama istemeyenler için; ücretsiz ama Services alt menüsü dolambaçlı
- **Service Station** — kendi script'lerini/AppleScript'lerini sağ tık menüsüne eklemek isteyen power user'lar için
- **Keyboard Maestro / Raycast** — tek araç yerine geniş otomasyon platformu istiyorsan (Raycast'ta Easy New File eklentisi var)

## Karar özeti
- ✅ **Kullan:** Mac'te günlük geliştirici akışın varsa ve Finder'da terminal/editor açma + dosya oluşturma sık işin halindeyse; okunabilir, ağsız, küçük bir aracı tercih ediyorsan; Homebrew kullanıyorsan
- ❌ **Kullanma:** iCloud/Dropbox gibi cloud klasörleri ana çalışma alanınsa (çalışmaz); notarize edilmiş App Store uygulaması şartsa; kendi özel script'lerini menüye eklemek istiyorsan; tek geliştirici/6 günlük proje riskini alamıyorsan
