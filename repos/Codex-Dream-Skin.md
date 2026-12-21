# Codex-Dream-Skin — resmi Codex masaüstü uygulamasına duvar kağıdı ve tema giydiren, geri alınabilir açık kaynak "skin" aracı

**Repo:** https://github.com/Fei-Away/Codex-Dream-Skin · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Codex / ChatGPT masaüstü uygulamasının arayüzüne duvar kağıdı, renk ve sınırlı Safe CSS ekleyerek görünümü kişiselleştirir. Uygulamanın `.app` / `app.asar` / WindowsApps dosyalarına ve imzasına dokunmaz; resmi uygulamayı yerel loopback CDP (Chrome DevTools Protocol) bağlantısıyla başlatıp renderer'a tema enjekte eder. Yan menü, kartlar, proje seçici ve giriş kutusu gibi tüm kontroller yerel kalır; tek tıkla stok görünüme dönülür. macOS (DMG) ve Windows x64 (Setup.exe) için hazır, imzasız kurulum paketleri ve `dreamskin.cc` üzerinde topluluk tema galerisi/online Studio vardır.

## Kullanım alanları
- Kişisel Mac/Windows makinesinde Codex Desktop'ı duvar kağıdıyla kişiselleştirmek (ör. "Gothic Void Crusade" varsayılan tema)
- Kendi sevdiğiniz, arayüz içermeyen bir görseli "Change Background" ile tema yapıp menü çubuğundan / sistem tepsisinden hızlıca değiştirmek
- `dreamskin.cc` galerisindeki topluluk temalarını inceleyip "Apply" ile tek tıkla kurmak ya da Studio'da tarayıcıda tema tasarlayıp `.zip` olarak içe aktarmak
- Tema paketlerini geliştirmek/dağıtmak: `manifest.json` + `theme.json` + `theme.css` + tek görsel içeren ZIP sözleşmesi ve Safe CSS doğrulaması
- Geri alınabilir deneme: sorun çıkınca Restore ile orijinal görünüme dönmek (tema/API ayarları ayrı tutulur)

## Avantajlar
- Gerçek arayüz: sahte tam ekran görüntü değil; resmi kontroller çalışmaya devam eder
- Resmi uygulamayı değiştirmez: `.app`/`app.asar`/WindowsApps ve kod imzasına dokunmaz, API key/Base URL'yi asla değiştirmez
- Kurulumu kolay: paketler Node.js, `.sh` veya `.ps1` gerektirmez; native tema kütüphanesi, ZIP içe aktarma ve tek tıkla geri yükleme var
- Şeffaf güvenlik duruşu: `SECURITY.md` tehdit modeli, SHA-256/ boyut doğrulamalı tema içe aktarma, sıkı Safe CSS doğrulayıcı
- Aktif geliştirme: son commit 19 Aralık 2026, iki haftada birden fazla beta yayını, 15.6K yıldız ve 1.4K fork ile geniş topluluk
- MIT lisanslı (macOS/LICENSE; `NOTICE.md` ile)

## Dezavantajlar
- **Güvenlik riski:** CDP yalnızca `127.0.0.1`'e bağlanır ama kimlik doğrulaması yoktur; aynı makinedeki başka bir süreç renderer'a bağlanıp görünen konuşma/çalışma verisini okuyabilir veya kontrol edebilir. Temayı duraklatmak açık debug portunu kapatmaz; tam Restore/restart gerekir
- **İmzasız paketler:** DMG/EXE imzasız; macOS Gatekeeper ve Windows SmartScreen uyarısı çıkar, kurumsal cihazlarda engellenebilir. Güncellemeler otomatik değil, her sürüm elle indirilip üzerine kurulur
- **Codex güncellemeleriyle kırılma:** Renderer seçicileri değişince temalar bozulur; açık issue'larda görünmez sohbet/giriş kutusu (#450, #415/#419), Windows'ta siyah şerit (#449), macOS'ta CDP bağlantı zaman aşımı (#448), arka planın görünmemesi (#472) gibi şikayetler var
- **Platform sınırı:** Linux için resmi paket yok; Windows tarafı Store'dan gelen `OpenAI.Codex` paketine bağımlı (beta sürümler yeni Store build'lerini düzeltmek için çıkıyor)
- **Arayüz karmaşıklığı:** Kullanıcı geri bildirimi "etkileşim tasarımı karmaşık, işlevler dolambaçlı" diyor (#379); tema yönetimi büyük koleksiyonda yetersiz kalabilir
- **Telif/hukuk:** Paketteki karakter/portre görselleri yalnızca örnek; ticari yeniden dağıtımda benzerlik, varlık ve marka hakları ayrıca temizlenmeli

## Repo sağlığı
- **Canlı (2026-12-21):** Son commit: 19 Aralık 2026 · Yıldız: **15.607** · Fork: 1.407 · Açık issue: 70 · Son sürüm: **v1.5.26** (9 Aralık 2026, kararlı) · En son beta: v1.6.0-beta.4 (19 Aralık 2026)
- Değerlendirme: **aktif** — 15 Temmuz 2026'da açılmış, 5 ayda 15.6K yıldız; haftalık beta ve hızlı hata düzeltmeleri sürüyor, ancak 70 açık issue ve sürekli değişen Codex arayüzü bakım yükü yaratıyor.

## Best practices
- **Kişisel makinede pilot:** Önce resmi Codex'i kapat → Release'ten kendi platform paketini kur → "Gothic Void Crusade" varsayılan temayla aç → yan menü, proje seçici ve giriş kutusunun çalıştığını doğrula; Restore komutunu daha ihtiyaç duymadan öğren.
- **Hassas iş yaparken temayı kapat:** İmzalı/oturumlu veriyle çalışıyorsan ya da makinede bilinmeyen uzantı/servis varsa temayı kapat ve Codex'i tamamen kapatıp normal yoldan aç; sadece injector'ı durdurmak portu kapatmaz.
- **Güvenilir tema kaynağı kullan:** Öncelik `dreamskin.cc`'de insan onayından geçmiş "Apply" akışı; dışarıdan gelen basit ZIP'ler manifest bütünlük kontrolü taşımaz. Şüpheli arşivleri içe aktarma.
- **Güncelleme sonrası kontrol:** Codex veya Dream Skin güncellemesinden sonra Verify/Restore self-check çalıştır; sorun varsa issue şablonuyla OS, Codex ve Dream Skin sürümünü + sansürlenmiş ekran görüntüsü ekle.
- **Kurumsal makinede kullanma:** Yönetilen cihaz, politika kısıtı veya imza zorunluluğu varsa hiç kurma; kişisel cihazda tut.

## Alternatifler
- **Stok Codex / koyu-açık tema** — Sadece okunabilirlik ve sıfır bakım yeterliyse, hiç risk almadan devam et
- **Codex Skin Manager** — Dosya tabanlı, deterministik ve piksel hassasiyetli tema yönetimi istiyorsan (Dream Skin'in "niyetle" çalışması yerine)
- **Kendi userscript/CSS enjeksiyonun** — Tema sözleşmesine bağlı kalmadan tam kontrol istiyorsan, ancak güncelleme kırılmalarını kendin yamalarsın
- **dsh-skin** — Codex değil DeepSeek Harness masaüstü arayüzü için benzer görünüm kişiselleştirme arıyorsan

## Karar özeti
- ✅ **Kullan:** Kişisel Mac/Windows makinesinde Codex Desktop'ı görsel olarak kişiselleştirmek istiyorsan; loopback CDP'nin yerel riskini kabul ediyor ve imzasız paket onayıyla uğraşabiliyorsan; hazır tema galerisi ve tek tıkla geri alma önemsiyorsan.
- ❌ **Kullanma:** Yönetilen/kurumsal veya hassas veri işlenen cihazlarda; imzasız yazılım ve yerel debug portu politikanıza aykırıysa; Codex güncellemeleriyle tema kırılmasına toleransın yoksa; Linux'ta çalışan resmi paket arıyorsan.
