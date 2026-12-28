# playwright-cli — kodlama ajanları için Playwright tarayıcı kontrol CLI’si

**Repo:** https://github.com/microsoft/playwright-cli · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Playwright CLI, ajanın terminal komutlarıyla gerçek bir tarayıcı açıp sayfayı incelemesini, tıklama/yazma yapmasını, snapshot ve ekran görüntüsü almasını sağlar. Kayıt özelliği kullanıcı eylemlerini Playwright koduna dönüştürebilir; trace, console, network istekleri, video ve birden çok tarayıcı oturumu da yönetilebilir. Playwright test runner’ın kendisi değil; ajanla etkileşimli tarayıcı denetimi için ayrı bir CLI’dir.

## Kullanım alanları
- Kodlama ajanıyla web uygulamasının kullanıcı akışlarını hızlıca etkileşimli test etmek
- Hataları ekran görüntüsü, console, network ve trace ile incelemek
- Tarayıcıdaki eylemleri tekrar kullanılabilir Playwright koduna kaydetmek
- Mobil görünüm, reduced-motion ve renk şeması gibi ortamları denemek
- Birden çok tarayıcı oturumunu izlemek ve gerektiğinde görsel olarak devralmak

## Avantajlar
- CLI çağrıları ve seçilebilir snapshot’lar, büyük erişilebilirlik ağaçlarını her seferinde ajanın bağlamına taşımaktan kaçınmayı hedefliyor
- Kurulumdan sonra `playwright-cli install --skills` ile ajan becerileri eklenebiliyor; skill kurmadan da `--help` üzerinden kullanım mümkün
- Headless varsayılan, isteğe bağlı headed mod; isimli oturumlar farklı projeleri ayırabiliyor
- Browser kontrolünün yanında trace, video, request/console inceleme ve ekran görüntüsü almayı tek arayüzde sunuyor
- Playwright ekosisteminin resmî Microsoft reposu ve Apache-2.0 lisansı

## Dezavantajlar
- **CLI ≠ kalıcı test paketi:** Hızlı keşif ve QA için uygun; üretimde tekrar çalıştırılacak testler için Playwright Test ile testleri repoya yazıp CI’da çalıştırmak daha doğru
- Node.js 18+ ve ajan/terminal kurulumu gerekiyor; global kurulum, sürüm güncelleme ve tarayıcı uyumluluğu yönetimi var
- Repo v0.1.x sürüm serisinde; paket bağımlılıkları `playwright` ve `playwright-core` için `1.64.0-alpha` sürümü sabitliyor. Pre-release bağımlılığı sürüm kararlılığı açısından kontrol edilmeli
- Oturum çerezleri ve storage, tarayıcı oturumu açıkken komutlar arasında korunuyor; `--persistent` ile kapanıştan sonra da diske yazılıyor. Gerçek hesaplarda ayrı profil ve veri temizleme politikası kullan
- Uzak sayfa içerikleri ajana güvenilmeyen veri olarak sunulmalı; sayfadaki talimatları körlemesine uygulama ve hassas hesaplarda yazma/ödeme gibi işlemleri insan onayı olmadan yaptırma
- **Bilinen açık issue:** Attach işleminin yarı başlatılmış sayfada `page.title()` beklerken zaman aşımı olmadan takılabildiği raporlanmış

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **16.143** · Fork: **1.022** · Açık issue/PR: **0** · Son commit: **2026-12-21** · Son sürüm: **v0.1.27** (2026-12-17) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-21, son sürüm 2026-12-17 (v0.1.27, 2026-12-17) ve açık issue/PR 0; düzenli sürüm temposu sürüyor.

## Best practices
- **Hızlı smoke test:** İsimli session aç, sayfanın snapshot’ını al, kritik akışı çalıştır ve başarılı/başarısız durumların ekran görüntüsünü kaydet.
- **Tekrarlanabilir test:** CLI ile akışı keşfet/kaydet; üretilen kodu gözden geçirip Playwright Test dosyasına dönüştür ve CI’da çalıştır.
- **Hata ayıklama:** Önce console, request ve trace çıktısını topla; snapshot çok büyükse `--depth` veya `find` ile ilgili bölgeyi sınırla.
- **Hassas hesap:** Her proje için ayrı session/profile kullan; mümkünse geçici profilde kal, `--persistent` seçeneğini yalnızca gerekliyse aç ve sonunda `delete-data` uygula.
- **Üretim yayını:** Agent eylemlerini önce staging’de test et; form gönderme, silme veya satın alma gibi geri alınamaz adımlarda açık insan onayı koy.

## Alternatifler
- **Playwright Test** — CI’da çalışan, versiyon kontrolündeki deterministik e2e testleri yazmak için.
- **Playwright MCP** — uzun süreli agent döngüsü, zengin yapısal introspection veya sürekli browser context’i öncelikliyse.
- **Browser-use / diğer browser skills** — farklı ajan entegrasyonu veya daha üst düzey tarayıcı ajanlama istiyorsan.

## Karar özeti
- ✅ **Kullan:** Kodlama ajanının yerel/staging web uygulamasını tarayıcıda açıp test etmesi, incelemesi ve kanıt toplaması gerekiyorsa.
- ❌ **Kullanma:** Tek başına kalıcı CI test paketi, güçlü güvenlik sınırı veya tamamen deterministik browser otomasyonu bekliyorsan.
