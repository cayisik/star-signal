# Sweep — Mac’te disk kullanımını izleme ve dosyaları gözden geçirerek temizleme

**Repo:** https://github.com/Lunarion31/Sweep · **Dil:** Swift · **Lisans:** GPL-3.0

## Ne işe yarar?
Sweep, diskte yer kaplayan dosyaları bulup güvenli biçimde temizlemeye yardım eden ücretsiz bir uygulamadır. Önbellek, eski derleme klasörü, büyük veya kopya dosya ve oyun kurulumlarını tanır. Seçilenleri doğrudan silmez, Çöp Sepeti'ne taşır. İlk olarak Mac için hazırlanmış; ayrı Windows ve Linux sürümleri de var.

Temizleme ekranı iki tür dosyayı ayırır. Homebrew, npm, pip, Cargo ve Xcode önbelleği gibi yeniden oluşabilenler "Safe" sayılıp işaretlenir. iPhone yedeği, Xcode arşivi, indirilmiş kurulum dosyası, yerel yapay zekâ modeli ve eski proje ise yalnız listelenir. Bir klasörün adı `build` diye silinmez; yanında gerçekten proje dosyası da aranır.

Mac uygulaması ile Windows/Linux sürümü aynı program değildir. Mac'te menü çubuğu, komut satırı ve imza denetimli güncelleme vardır. Diğer sürüm Rust ile yazılmıştır ve kendini henüz güncellemez; yeni paketi elle indirmen gerekir.

## Kullanım alanları
- Eski projelerde kalan `node_modules` ve derleme klasörlerini bulmak.
- Büyük veya kopya dosyaları incelemek.
- Oyunu kendi başlatıcısından kaldırmak.
- Boş disk alanını menü çubuğundan izlemek.
- Unity ve Unreal projelerinin yeniden üretilebilen klasörlerini ayırmak.
- Büyük yerel model dosyasını silmeden yalnız ne kadar yer tuttuğunu görmek.
- Windows'ta kaldırılan programdan kalan ayar klasörünü incelemek.

## Avantajlar
- **Geri dönüş yolu:** Recently Removed üzerinden çöpteki dosyayı geri alabilirsin.
- **Ölçülü seçim:** yalnız güvenli sayılanlar baştan işaretlenir; yedek ve yerel model gibi dosyalar sana bırakılır.
- **Koruma listesi:** önemli klasörleri taramadan ayırabilirsin.
- **Üç sistem:** Mac, Windows ve Linux paketleri bulunuyor; kod GPL-3.0.
- **Silme bilerek yavaşlatılmış:** işlem için düğmeye basılı tutman gerekiyor. Yanlış tıklamada bütün listenin çöpe gitme ihtimali azalıyor.
- **Çalışan uygulama atlanıyor:** açık programın önbelleği seçilmiyor. Tarayıcı veya geliştirme aracı çalışırken dosyasını altından çekmiyor.
- **Yaklaşık yirmi proje türünü tanıyor:** Node, Rust, Python, Gradle, Flutter ve oyun motorlarında üretilen klasörleri 30 günlük hareketsizlikle birlikte değerlendiriyor.
- **Güncelleme ayrıca denetleniyor:** Mac'te yeni sürüm, Sweep'in kendi yayın imzasıyla karşılaştırılmadan kurulmuyor; günlük kontrol de kapatılabiliyor.

## Dezavantajlar
- **Apple onayı yok:** Mac ilk açılışta uyarı verir. Windows sürümü de imzasız.
- **Çöp dolana kadar yer açılmaz;** çöp boşaltılınca kolay geri dönüş biter.
- **Gösterilen kazanç kesin değil:** APFS kopyaları ve anlık görüntüler gerçek boş alanı azaltabilir.
- **Tam Disk Erişimi olmadan bazı alanlar görünmez;** iznin geniş olduğunu unutma.
- **Yapay zekâya sorma özelliği dış sağlayıcı kullanabilir;** dosya adlarını göndermeden önce içeriği gözden geçir.
- **Önbelleği silmek ücretsiz değildir:** paketler yeniden iner, uygulama ilk açılışta yavaşlar. Yavaş internette birkaç gigabayt kazanmak günün işini uzatabilir.
- **Kopya dosyanın anlamını bilemez:** içerik aynı olsa da biri yedek, diğeri projenin beklediği yol olabilir. Hangisinin kalacağını sen seçmelisin.
- **Yalnız ev klasöründe çalışır:** bütün sistem veya başka kullanıcının dosyalarıyla ilgili yer sorununu çözmez.
- **Tahmini kazanç geç görünebilir:** Time Machine anlık görüntüsü eski dosyayı tutarsa çöp boşaldıktan sonra bile boş alan hemen artmayabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **432** · Fork: **22** · Açık issue/PR: **6** · Son commit: [2026-12-25](https://github.com/Lunarion31/Sweep/commit/2298ad8aee76357edbcac40b00403c2e7f249962) · Son sürüm: [v1.3.2](https://github.com/Lunarion31/Sweep/releases/tag/v1.3.2) (2026-12-25) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/Lunarion31/Sweep)
- Değerlendirme (2026-12-30): **aktif** — 13 Aralık 2026'da açıldı, 1.3.2 yayımlandı. Son ana dal değişikliği 25 Aralık. Belgeler incelendi, disk taranmadı.

## Best practices
- **Senaryo:** İlk temizlik → **Nasıl kullanılır:** Yalnız "Safe" önbellekleri seç, bir gün normal çalış ve sonra çöpü boşalt.
- **Senaryo:** Proje klasörü → **Nasıl kullanılır:** Silmeden önce Git'te kaydedilmemiş iş olmadığını ve kurulum komutunun çalıştığını kontrol et.
- **Senaryo:** Oyun → **Nasıl kullanılır:** Klasörü silme; önce kayıtları yedekle, sonra oyunun başlatıcısından kaldır.
- **Senaryo:** Önce ölç → **Nasıl kullanılır:** Ana klasörü tara ve en büyük beş kalemi yaz. Yüzlerce küçük önbelleği silmek yerine sorunu gerçekten yaratan dosyadan başla.
- **Senaryo:** Koruma → **Nasıl kullanılır:** Çalışan proje, fotoğraf kitaplığı, sanal makine ve model klasörünü ilk günden Never Touch listesine ekle. Sonra taramada görünmediklerini doğrula.
- **Senaryo:** Kopyalar → **Nasıl kullanılır:** Dosya boyutu, tarih ve yolunu birlikte oku. Aynı iki resimden kitaplık içindekini silmek, fotoğraf uygulamasında kayıp resim oluşturabilir.
- **Senaryo:** Çöp bekletme → **Nasıl kullanılır:** Seçimden sonra uygulamaları ve projeleri bir kez aç. Sorun yoksa ertesi gün çöpü boşalt; aynı gün hem silip hem boşaltma.
- **Senaryo:** Yapay zekâ sorusu → **Nasıl kullanılır:** Dosyayı sağlayıcıya sormadan önce müşteri veya kişi adı içerip içermediğine bak. Kararsız kaldığında içeriği göndermek yerine dosyayı koruma listesine koy.
- **Senaryo:** Oyun kaldırma → **Nasıl kullanılır:** Bulut kaydının gerçekten güncel olduğunu başlatıcıda gör. Oyun klasörünü sonradan temizlesen bile kayıt, ekran görüntüsü ve modlar farklı yerde olabilir.

## Alternatifler
- **DaisyDisk** — Alanın dağılımını görsel ve olgun bir Mac uygulamasında görmek istiyorsan.
- **DiskShelf** — Mac'te diski sade biçimde incelemek yetiyorsa.
- **macOS Saklama Alanı** — Ek uygulama kurmadan temel temizlik yapacaksan.
- **OmniDiskSweeper** — Otomatik öneri olmadan büyük klasörleri boyuta göre listelemek yeterliyse.
- **BleachBit** — Windows ve Linux'ta köklü, açık kaynak temizlik aracı istiyorsan.

## Karar özeti
- ✅ **Kullan:** Geliştirme ve oyun dosyalarını tek tek görüp çöpten geri alınabilir biçimde temizlemek istiyorsan.
- ❌ **Kullanma:** İmzalı kurumsal araç, bütün kullanıcıların tek seferde temizlenmesi veya sormadan silme gerekiyorsa.
