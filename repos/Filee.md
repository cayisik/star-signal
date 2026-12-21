# Filee — Sürükle-bırakla, çevrimdışı çalışan ücretsiz dosya dönüştürücü

**Repo:** https://github.com/KnifeLemon/Filee · **Dil:** C# · **Lisans:** MIT

## Ne işe yarar?
Filee, internete yüklemeden bilgisayarında dosya dönüştüren açık kaynaklı (C#/.NET + Avalonia) bir masaüstü aracı. Bir tuşa basılı tutup dosyayı sürüklediğinde imlecin yanında bir "donut" (halka) menü açılır; dosyayı hedef formatın üzerine bırakırsın, dönüşüm biter. Görüntü, PDF, Word/Excel/PowerPoint, Korece HWP/HWPX belgeleri, video, ses, e-kitap, arşiv, font, CAD/3D dahil yüzlerce formatı Microsoft Office, Hancom Office veya LibreOffice kurmadan çevirebildiğini söylüyor. Windows ve Linux'ta kararlı, macOS'ta önizleme aşamasında.

## Kullanım alanları
- Gizlilik hassas dosyaları bulut dönüştürücülerine göndermeden çevirme (müşteri PDF'i, fotoğraf, belge); sonuç orijinalin yanına kaydedilir, her şey çevrimdışı
- Tarayıcıdan sürükleme: Chrome/Edge/Firefox/Safari'den görseli, dosya bağlantısını veya indirilen dosyayı donut'a bırakıp anında dönüştürme
- Ofis belgesi dönüşümü: DOCX↔PDF, XLSX, PPTX ve Office'siz HWP/HWPX akışları (çok adımlı rotalar otomatik bulunur)
- Toplu ve paralel çevirme; izlenen klasöre (watch folder) düşen her dosyayı otomatik dönüştürme
- Görüntü işleri: HEIC/RAW açma ve geliştirme, kırpma, PII (e-posta/telefon/kart no) karartma ve metadata temizleme
- PDF'e el yazısı/fotoğraf imzası ekleme (sertifika tabanlı dijital imza değil, görsel imza) ve `filee` komut satırından betikle çevirme

## Avantajlar
- Sıfır pencere sürtünmesi: uygulama açmadan, imlecin olduğu yerde, sadece dosyaya uyan formatlar gösteriliyor
- Çevrimdışı ve ücretsiz (MIT): yükleme yok, hesap yok, Office lisansı gerektirmez
- Format başına araç çubukları ve hazır ayarlar: kalite, boyut, DPI, PDF sayfa/sıkıştırma, video/ses ayarları; paylaşılan preset galerisi var
- Tarayıcıdan/alıntı linkinden doğrudan sürükleme — dosyayı önce indirip klasörde aramaya gerek yok
- Çok dilli (Türkçe dahil 20+ dil), açık/koyu tema, kendi kendine güncelleme, Windows/Linux/macOS desteği
- Çok hızlı benimsendi: Eylül 2026'da açılmasına rağmen yaklaşık 3 ayda 38 bin yıldıza ulaştı (README'de Trendshift'te haftanın/günün #1 C# reposu rozetleri)

## Dezavantajlar
- Çok yeni bir proje: 29 Eylül 2026'da açıldı; yıldız sayısı olgunluk demek değil, hızlı değişen bir kod tabanı ve arayüz riski var
- macOS desteği "önizleme" olarak işaretli ve derleme notarize (Apple onaylı) değil: ilk açılışta Sistem Ayarları'ndan "Yine de Aç" onayı gerekir
- Linux'ta sürükle-gesture X11 ister; Wayland'da drop zone (bırakma alanı) veya sağ-tık menüsüne düşülüyor — deneyim Windows'tan farklı
- Eski Windows 10 sistemlerinde çalışmama sorunu: Hardware-enforced Stack Protection (CET) güncel olmayan Windows'ta .NET'i engelleyebiliyor; README geçici çözüm olarak koruma istisnası öneriyor
- 160 açık issue: yıldız sayısına göre az, ama genç projede format/özellik hatalarının takibi şart; özellikle egzotik formatlarda kalite değişebilir
- Donut hareketi alışma ister: Ctrl/Option basılı sürükleme bazı uygulamalardaki kısayollarla çakışabilir, yanlışlıkla tetiklenebilir

## Repo sağlığı
- Son commit: 17 Aralık 2026 · Yıldız: **38.154** · Açık issue: 160 · Son sürüm: **v2.7.0** (2026-12-17) · Son push: 2026-12-18 · Arşivlenmemiş
- Değerlendirme: **aktif** — Eylül 2026'da açılmasına rağmen Aralık'ta hâlâ haftalık sürüm yayımlıyor; ancak yaşına göre sıra dışı yıldız hızı, uzun vadeli bakım geçmişinin henüz olmadığını gösteriyor.

## Best practices
- **Senaryo:** Kurumsal/gizli belgeyi PDF'e çevirme → **Nasıl kullanılır:** Dosyayı sürükle, donut'ta PDF'i seç; bulut servisi yerine yerel dönüşüm hassas veriyi dışarı çıkarmaz. Kurumda AI özelliklerini kapatmak ve motorları internetsiz kurmak için README'deki BT yöneticisi bölümündeki Group Policy yolunu izle.
- **Senaryo:** Tekrarlayan görüntü/format işi (örn. haftalık HEIC→PNG) → **Nasıl kullanılır:** Format başına preset kaydet (kalite/boyut/çıktı klasörü), izlenen klasör kullan veya `filee` komutuyla betiğe bağla; birden çok dosyayı paralel sürükle.
- **Senaryo:** macOS'ta ilk kurulum → **Nasıl kullanılır:** `osx-arm64`/`osx-x64` paketindeki `install.sh`'i çalıştır; derleme notarize olmadığı için ilk açılışta "Yine de Aç" onayı ver, sonra `filee` komutu hazır olur.
- **Senaryo:** Linux (Wayland) kullanımı → **Nasıl kullanılır:** Sürükle-gesture yerine drop zone veya dosya yöneticisi sağ-tık menüsünü kullan; X11 oturumunda tam donut deneyimi çalışıyor.
- **Senaryo:** Paylaştığın fotoğraftan kişisel veri temizleme → **Nasıl kullanılır:** "Clean" aracıyla e-posta/telefon/kart bilgisini karart ve metadata'yı kaldır; metin okuma cihaz üstünde yapılıyor.

## Alternatifler
- **HandBrake** — yalnızca video kalite/sıkıştırma optimizasyonu öncelikliyse (daha dar, olgun)
- **calibre** — e-kitap dönüşümü ve kütüphane yönetimi gerekiyorsa
- **LibreOffice / Pandoc / FFmpeg** — tekil formatlar için betiklenebilir, köklü araçlar; belgede pandoc/komut satırı esnekliği istiyorsan
- **XnConvert** — yalnızca toplu görüntü dönüşümü yeterliyse
- **Bulut dönüştürücüler (CloudConvert vb.)** — mobil/cihaz kısıtlı, tek seferlik işlerde; gizlilik kritikse Filee'yi seç

## Karar özeti
- ✅ **Kullan:** Dosyaları sık sık, gizliliği bozmadan ve uygulama açmadan çeviriyorsan; DOCX/PDF/HWP gibi ofis formatlarını Office kurmadan dönüştürmen gerekiyorsa; Windows veya Linux kullanıyorsan.
- ❌ **Kullanma:** macOS'ta kararlı/notarize sürüm şartsa (şu an önizleme); Linux Wayland'da tam sürükle deneyimi bekliyorsan; çok yeni ve hızla değişen bir projeye kritik iş akışını emanet etmek istemiyorsan; yalnızca tek format için olgun, dar odaklı bir araç yeterliyse.
