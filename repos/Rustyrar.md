# RustyRAR — Windows, Linux ve macOS için önizlemeli arşiv yöneticisi

**Repo:** https://github.com/Sujalx77/Rustyrar · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
RustyRAR sıkıştırılmış dosyaların içeriğini açmadan incelemenizi sağlar. Masaüstü uygulaması ve komut satırı aracı aynı Rust motorunu kullanır.

Mac tarafında uygulama simgesi ve Finder Sync uzantısının menü simgesi ayrı hazırlanıyor. Linux rehberi çoklu seçimi ve ortam ayarlarını ayrıca ele alıyor. Dosya yöneticisindeki kısayol çalışmadığında önce arşivi doğrudan uygulamada açarak motor ile kabuk bütünleşmesini ayırın. İlgili dosyalar — [macos/build-app.sh](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/macos/build-app.sh) ve [docs/linux-context-menu.md](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/docs/linux-context-menu.md).

**Kurulum notu.** [Cargo.toml](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `serde`, `serde_json`, `thiserror`, `rayon` ve `walkdir` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/Sujalx77/Rustyrar/tree/91678751508cbd576d00f62f6569b9099608553c) GitHub tarafından listelenen 124 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `desktop/` (42), `crates/` (40) ve `scripts/` (10). `desktop/` altında en sık görülen uzantıların dağılımı 14 `.tsx`, 10 `.json` ve 5 `.rs`. Test adlandırmasına uyan 2 kaynak dosyası arasında [crates/rustyrar-native/tests/linux.rs](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/crates/rustyrar-native/tests/linux.rs) ve [crates/rustyrar-core/tests/archive_roundtrip.rs](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/crates/rustyrar-core/tests/archive_roundtrip.rs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/pages.yml](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/.github/workflows/pages.yml) ve [.github/workflows/release.yml](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

İndirme sayfasında görünen macOS bağlantısı v0.3.19 için yapılan belge değişikliğinde de yer alıyor. Hazır paketin bulunması Windows Gezgini bütünleşmesinin Finder içinde bire bir sunulduğunu göstermiyor.

Arşivin dizinindeki bir dosya adında boşluk varsa masaüstünden tek seçimle çıkarma ile komut satırından çıkarma sonuçlarını karşılaştırın. Aynı motorun kullanılması iki giriş yolunun dosya adını aynı biçimde ilettiği anlamına gelmez.

## Kullanım alanları
- RAR paketinden tek dosya çıkarmak.
- Proje klasörünü ZIP olarak paylaşmak.
- Yedeklerin bütünlüğünü sınamak.
- Betikle arşiv içeriğini listelemek.

## Avantajlar
- Metin, görsel ve onaltılık veri önizlemeleri sunar.
- Uzun işlemleri duraklatıp sürdürebilirsiniz.
- ZIP ve 7z oluştururken AES-256 destekler.
- Windows Gezgini'nden küçük bir işlem penceresi açılır.

## Dezavantajlar
- RAR okuyabilir ama oluşturamaz.
- Linux kurulum rehberi kaynak koddan derleme gerektirir.
- Dahili tarayıcı arşiv dışındaki dosyaları gizler.
- Başlangıçta güncelleme için GitHub'a bağlanır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.132** · Fork: **86** · Açık issue/PR: **2** · Son commit: [2026-12-28](https://github.com/Sujalx77/Rustyrar/commit/c8a17870a63920d289c6c95149c6dcae29efd5fb) · Son sürüm: [v0.3.16](https://github.com/Sujalx77/Rustyrar/releases/tag/v0.3.16) (2026-12-27) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/Sujalx77/Rustyrar)
- Değerlendirme (2026-12-27): aktif. Aynı gün yeni sürüm ve kod değişikliği var.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/Sujalx77/Rustyrar/commits/91678751508cbd576d00f62f6569b9099608553c/) 2026-12-28 ile 2026-12-30 arasındaki 3 ayrı güne dağılıyor. Bunların 2 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-30 · 9167875](https://github.com/Sujalx77/Rustyrar/commit/91678751508cbd576d00f62f6569b9099608553c) — 3 dosyada 6 satır eklenmiş, 4 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `README.md` ve `website/app.js`.

- [2026-12-30 · 74df28c](https://github.com/Sujalx77/Rustyrar/commit/74df28c121959e28ab88b6ac2dadc1886b775417) — 1 dosyada 4 satır eklenmiş, 4 satır silinmiş. Değişen dosyalar — `.github/workflows/macos-release.yml`.

- [2026-12-30 · 182df98](https://github.com/Sujalx77/Rustyrar/commit/182df9854fcf1cb6787e52ba3f18f87f6f788b69) — 1 dosyada 0 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `website/index.html`.

## Best practices

**Dosya alışverişinde kayıp kontrolü**

RustyRAR için biri boş, biri Türkçe başlıklı iki klasör ve küçük bir görsel içeren deneme paketi hazırlayın. Deneme dosyasını oluşturduktan sonra bir kopyasına hiç dokunmayın. İkinci kopyada yalnızca tek bir öğeyi değiştirin ve yeni adla kaydedin. Önizlemeyi kapatın, çıktıyı yeniden açın ve değişiklik yapılmayan bölümlerin de korunduğunu doğrulayın. Aynı araçla açıldığında doğru görünen bir dosya başka bir okuyucuda eksik görünebilir. Teslimi alacak kişinin kullanacağı yazılımı ikinci kontrol olarak seçmek bu farkı erken gösterir.

Arşiv içindeki toplam dosya sayısını ve boş dizinleri önceden not edin. Bazı karşılaştırmalarda yalnız içerik taşıyan dosyalar sayılır. Bu durumda uygulamanın daha sonra yazacağı boş klasör eksik olsa bile kontrol başarılı görünebilir. Önizlemeden tek öğe çıkarmayı, bir dizini içeriğiyle birlikte çıkarmayı ve tüm arşivi açmayı ayrı ayrı deneyin. Özellikle ilk iki durumda hedefte istemediğiniz başka dosyaların oluşmadığını da doğrulayın.

- **Senaryo:** Paket kontrolü → **Nasıl kullanılır:** Çıkarmadan önce `rustyrar.exe list bundle.zip` çalıştırın.
- **Senaryo:** Büyük arşiv → **Nasıl kullanılır:** Önizlemeyle doğru dosyayı bulup Gezgin'e sürükleyin.
- **Senaryo:** Yedek → **Nasıl kullanılır:** Aslını silmeden önce bütünlük testi yapıp örnek bir dosyayı geri yükleyin.

**Uygulama örneği.** Bir arşivde iki ayrı klasöre aynı isimli iki metin koyun. Önizlemede ikinci dosyayı seçin, yalnız onu boş bir hedefe çıkarın ve içeriğini okuyun. Bu deneme listeleme, seçim ve dizin korumayı ayrı ayrı sınar. Güncel indirme tablosunda Windows yanında evrensel macOS paketi de var. Linux bağlam menüsü ve Mac paketlemesi farklı yollar izlediğinden bir sistemdeki kurulum sonucunu diğerine taşımayın.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/SECURITY.md).

## Alternatifler
Dosyayı teslim alacak kişi özellikle RAR istiyorsa oluşturma biçimi seçimi baştan daralır. Yalnızca gelen paketleri önizleyen bir destek ekibi için ise içeriği tam çıkarmadan doğru belgeyi bulma süresi daha değerlidir. Aynı arşivi 7-Zip ile açıp tıklama sayısını ve geçici dosya kullanımını karşılaştırın.

- **WinRAR** — RAR üretmeniz gerekiyorsa.
- **7-Zip** — yerleşik bir Windows arşiv aracı arıyorsanız.

## Karar özeti
- ✅ **Kullan:** Arşivleri hem görsel olarak incelemek hem betiklerle işlemek istiyorsan.
- ❌ **Kullanma:** RAR oluşturman veya Linux'ta hazır kurulum paketi kullanman gerekiyorsa.
