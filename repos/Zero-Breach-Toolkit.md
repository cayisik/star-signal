# Zero Breach Toolkit — Bilinen paralı casus yazılım izlerini (Pegasus, Predator, Graphite, Candiru) bilgisayarda ve telefon yedeklerinde arayan açık kaynak tarayıcı

**Repo:** https://github.com/interplains/Zero-Breach-Toolkit · **Dil:** Python · **Lisans:** Apache-2.0 (indikatör dosyaları CC0)

## Ne işe yarar?
Paralı casus yazılımların (Pegasus, Predator, Graphite, Candiru/DevilsTongue ve benzerleri) **yayımlanmış izlerini** kendi cihazında arayan, salt-okunur bir triyaj aracı. Windows/macOS/Linux'ta tarayıcı geçmişi ve önbellekleri, Safari, başlangıç öğeleri, shell geçmişi, DNS/hosts, Defender geçmişi, Win+R komutları ve dosya parmak izlerini kontrol ediyor; Android'de AndroidQF ile alınmış koleksiyonu, iPhone'da yerel yedek/sysdiagnose'u tarıyor. Yaklaşık 13.300 indikatör (29 kaynak: Amnesty Security Lab, Citizen Lab, MVT, Echap) ve ~900 dosya parmak izi kullanıyor; CISA'nın aktif sömürülen yazılım listesiyle eski programları da işaretliyor. Çift tıkla çalışan uygulamalar ve 27 dilde arayüzle teknik bilgisi olmayan kullanıcıyı hedefliyor; tarama sırasında ağa çıkmıyor, hiçbir şey yüklemiyor ve "temiz" sonucu güvence olarak sunmuyor.

## Kullanım alanları
- Gazeteci, aktivist, insan hakları savunucusu ve STK çalışanının cihazında bilinen casus yazılım izlerini kontrol etmek.
- Yönetici/kidemli çalışan telefonunda şüphe üzerine ilk triyaj; uzman incelemesine köprü.
- iPhone yedeği veya AndroidQF koleksiyonu üzerinde IOC taraması (Cellebrite izleri dahil).
- Mac/Windows'ta tarayıcı, kalıcılık ve eski yazılım hijyenini denetlemek.
- Adli inceleme öncesi hızlı ön kontrol; kanıtı değiştirmeden rapor almak.
- Eğitim/atölye: casus yazılım izlerini ve kapsam sınırlarını öğretmek (test örneğiyle pratik).

## Avantajlar
- **Kolay kullanım:** Windows/macOS/Linux için çift tık uygulamalar, adım adım rehber, 27 dil; Python bilgisi gerektirmeyen bir akış.
- **Geniş ve atıflı kapsam:** 13.300 indikatör / 29 kaynak + ~900 dosya parmak izi; her satır kaynaklı; `--update` ile tazeleniyor. Windows tarayıcıları (Chrome/Edge/Brave/Firefox/Tor…), macOS Safari, Linux Snap/Flatpak, AndroidQF, iPhone yedekleri ve Cellebrite izleri ayrı ayrı ele alınıyor.
- **Gizlilik odaklı tasarım:** tarama sırasında ağ isteği yok, yükleme yok, Python ağ çağrıları bloklu; yalnızca geçici veritabanı kopyaları ve istediğin rapor yazılıyor.
- **Dürüst raporlama:** her bulguda kanıt gücü (referans / envanter / yürütme kaydı) ve "kontrol edilemeyen alanlar" yazılıyor; temiz sonuç "güvendesin" diye sunulmuyor.
- **Önleme katmanı:** CISA KEV ile eski Chrome/Firefox/Acrobat/Office/Windows/macOS sürümlerini işaretliyor; sömürülen açıklar casus yazılımın yaygın giriş yolu.
- **Şeffaflık ve doğrulanabilirlik:** `--describe` ile tüm kontrollerin JSON dökümü, `--json` makine okunur rapor, SKILL.md (asistanlar için), COVERAGE/METHODOLOGY/PRIVACY belgeleri, imzalı checksum'lar ve `gh attestation verify` ile derleme doğrulama.
- **Açık lisans ve aktif bakım:** Apache-2.0 kod, CC0 indikatörler; 10 günde 22 sürüm, 147 test dosyası, CI (test/programs/verify-release).

## Dezavantajlar
- **Yalnızca yayımlanmış izleri bulur:** yeni veya hedefe özel üretilmiş casus yazılım kaçar; izler haftalar içinde silinebilir. Yanlış negatif oranı yapısal olarak yüksek; "yeşil" sonuç güvenlik kanıtı değil.
- **Sürüm hatası geçmişi:** 2.0.0–2.0.2, okunamayan telefonlarda bile yeşil "iz bulunamadı" gösterebiliyordu; 2.0.3'te düzeltildi. Bu nedenle **2.0.3+ (kararlı 2.0.4)** kullanılmalı; 2.0.5 hâlâ test amaçlı pre-release.
- **İmza/antivirüs sürtünmesi:** Windows ve macOS paketleri Microsoft/Apple tarafından imzalı değil; SmartScreen/Gatekeeper uyarı veriyor, Defender bazı sürümlerde exe'yi siliyor (#38), VirusTotal sandbox'ları zararlı işaretliyor (#41). SignPath ile imzalama yeni başladı; kullanıcı istisna eklemek zorunda kalabiliyor.
- **Platform sınırları:** macOS'ta Safari için Full Disk Access şart ve uygulama SSH/uzak oturumda çalışmıyor; Android'i doğrudan taramıyor, önce AndroidQF koleksiyonu almak gerekiyor (USB hata ayıklama); iPhone'da yalnızca yerel yedek/sysdiagnose — tam dosya sistemi incelemesi değil.
- **Kanıt ve gizlilik riski:** raporlar kullanıcı adı, dosya yolu, tarama geçmişi, SMS göndereni ve mesaj alıntısı içerebilir; ham raporu paylaşmak mahremiyeti riske atar (`--share-json` yalnızca özet). Adli zincir ve uzman incelemesinin yerini tutmaz.
- **Bağımsız doğrulama yok:** tespit doğruluğu (FP/FN) yayımlanmış bir ölçümle kanıtlanmış değil; gerçek Mac testlerinde hatalar bildirildi (#33, #37). YARA-X opsiyonel modülü macOS 3.9'da Python'u öldürebiliyor (#37).
- **Genç ve tek kişiye yakın:** 25 Ekim 2026'da açıldı, 3 katkıcı, 69 commit; hızlı sürüm temposu regresyon riski taşıyor. Uzun vadeli bakım garantisi yok.
- **Yanlış güven hissi:** engelleme listeleri (`dist/`) tespit değildir; genel antivirüs/EDR yerine geçmez. Hedefli bir saldırı şüphesinde önce uzman yardımı (Access Now/Amnesty) alınmalı.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **5.414** · Fork: **563** · Açık issue/PR: **5** · Son push: 2026-11-26 · Son sürüm: **v3.0.2** (2026-11-14)
- Son commit: **3 Kasım 2026** · Yıldız: **4.439** · Fork: 471 · Açık issue: **7** · Açık PR: 0 (birleşmiş: 2) · 69 commit · 3 katkıcı
- Son kararlı sürüm: **v2.0.4 (1 Kasım 2026)**; toplam 22 sürüm · 9.338 indirme · ~12 MB repo · 147 test dosyası
- İlk commit/sürüm: 25 Ekim / 27 Ekim 2026 · Değerlendirme: **aktif ama çok genç** — hızlı düzeltmeler ve şeffaf changelog iyi; tek bakımcı ve 10 günlük geçmiş üretim güvencesi vermiyor.

## Best practices
- **Senaryo:** Hedefli saldırı şüphesi → **Nasıl kullanılır:** Önce Access Now Digital Security Helpline veya Amnesty Security Lab'a başvur; tarama cihazda iz bırakabilir. Aracı yalnızca ek triyaj olarak, uzmanın yönlendirmesiyle çalıştır.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Yalnızca resmî Releases sayfasından indir; `gh attestation verify <dosya> --repo interplains/Zero-Breach-Toolkit` ve SHA256/`SHA256SUMS*.asc` doğrula. Kararlı **2.0.4**'ü seç (2.0.5 pre-release), 2.0.0–2.0.2'yi kullanma.
- **Senaryo:** macOS → **Nasıl kullanılır:** Uygulamayı yerel masaüstünden aç (SSH değil), Safari için Full Disk Access ver; Gatekeeper'ta "Open Anyway" gerekir; `yara-x` opsiyonel kalıp taramasını sorun çıkarırsa devre dışı bırak.
- **Senaryo:** Windows → **Nasıl kullanılır:** Standart tarama için yönetici gerekmez; Defender/SmartScreen engelliyorsa yalnızca hash/attestation doğrulandıysa istisna ekle; tarama sırasında ağ yok.
- **Senaryo:** Telefon → **Nasıl kullanılır:** Android'de AndroidQF ile koleksiyon al (USB hata ayıklamayı iş bitince kapat), sonra `--collect-android`/yerel tara; iPhone'da şifreli yerel yedek veya sysdiagnose al; Cellebrite izleri yalnızca sysdiagnose/tam FS'de görünür.
- **Senaryo:** Rapor paylaşımı → **Nasıl kullanılır:** Ham raporu şifreli kanaldan yalnızca güvenilen uzmana ver; dışa paylaşımda `--share-json` özetini kullan ve yine gözden geçir; raporda kişisel veri olduğunu unutma.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Taramadan önce `--update` ile indikatörleri tazele (ağ kullanır, tarama sırasında değil); `--no-version-check` ile sürüm kontrolünü kapatabilirsin.

## Alternatifler
- **MVT (Mobile Verification Toolkit, Amnesty)** — iPhone/Android adli IOC taramasında referans; CLI, daha derin, uzman kullanımına uygun.
- **AndroidQF** — Android koleksiyon aracı; Zero Breach Toolkit'in Android tarafının ön koşulu.
- **iMazing Spyware Detector** — iPhone için ticari, kullanıcı dostu; MVT tabanlı.
- **Objective-See araçları (KnockKnock, TaskExplorer, BlockBlock)** — macOS kalıcılık ve yürütme incelemesi; IOC taraması değil.
- **Kaspersky KVRT / Malwarebytes / Defender** — genel zararlı yazılım; paralı casus yazılım izlerine özel değil.
- **iVerify / Lookout** — mobil tehdit savunması; kurumsal abonelik.
- **Access Now Helpline / Amnesty Security Lab** — insan desteği ve adli yönlendirme; her durumda ilk başvuru.

## Karar özeti
- ✅ **Kullan:** Gazeteci/aktivist/STK çalışanıysan; Windows/macOS/Linux'ta bilinen izleri hızlıca kontrol etmek istiyorsan; AndroidQF/iPhone yedeğin varsa; teknik bilgisi olmayan birine anlaşılır rapor vermek istiyorsan; sonucu uzman değerlendirmesiyle birlikte okuyacaksan.
- ❌ **Kullanma:** Cihazın güvenli olduğunu kanıtlamak için; yeni/özel casus yazılımı bulmayı bekliyorsan; tam telefon adli incelemesi gerekiyorsa; kurumsal EDR/antivirüs yerine; imzasız paket ve antivirüs istisnası kabul edilemiyorsa; 2.0.0–2.0.2 sürümlerini kullanacaksan.
