# HatchZip — arşivleri açarken arşiv dosyasının kapladığı alanı yeniden kullanan çıkarıcı

**Repo:** https://github.com/xevrion/hatchzip · **Dil:** Rust · **Lisans:** MIT veya Apache-2.0 (UnRAR bileşeninin ayrı lisansı var)

## Ne işe yarar?
HatchZip; ZIP, 7z, RAR, tar ve bölünmüş arşivleri Windows, macOS ve Linux’ta açan masaüstü uygulaması ve CLI’dır. Dosyaları çıkardıkça arşivden tüketilen bölümleri siler; böylece aynı diskte arşiv ve tüm çıktılar için iki kat alan gerekmeyebilir. Alan kazandırır, ancak arşiv kademeli olarak yok edildiğinden yedekleme ve güvenlik kontrolleri önemlidir.

**Kurulum notu.** [Cargo.toml](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Rust 1.95`. Bağımlılık bildiriminde `hatchzip-core`, `anyhow`, `serde`, `serde_json` ve `sevenz-rust2` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/xevrion/hatchzip/tree/27536235376a2b27e1c39be5b1e1d3b1bf36024d) GitHub tarafından listelenen 1560 dosyanın 29 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `crates/` (413), `vendor/` (350) ve `fuzz/` (245). `crates/` altında en sık görülen uzantıların dağılımı 229 `.rs`, 46 `.rar` ve 32 `.7z`. Test adlandırmasına uyan 119 kaynak dosyası arasında [updater/tests/proxy.rs](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/updater/tests/proxy.rs) ve [updater/tests/updates.rs](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/updater/tests/updates.rs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 15 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/.github/workflows/ci.yml) ve [.github/workflows/fuzz.yml](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/.github/workflows/fuzz.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Büyük arşivleri boş alanı sınırlı diskte çıkarmak
- ZIP/7z/tar ve çok parçalı arşivleri GUI veya CLI ile işlemek
- Çıkarma öncesi gereken alanı `hatchzip check` ile görmek
- Kesilen/çöken çıkarma işlemine kaldığı yerden devam etmek
- Arşivi korumak gerektiğinde normal çıkarma modunu kullanmak

## Avantajlar
- Arşiv ve tüm çıktının aynı anda diskte bulunması gereksinimini azaltabilir
- Çıkarma öncesi alan planı, serbest alan tamponu ve dosya CRC doğrulaması var
- Projeye göre her dosya diske güvenle yazıldıktan sonra ilgili arşiv parçası silinir; kesinti sonrası devam edilebilir
- Windows, macOS ve Linux için GUI/CLI ve çeşitli paket formatları sunuluyor
- Release’lerde SHA-256 ve imzalı build provenance doğrulama yönergeleri bulunuyor

## Dezavantajlar
- Temel modda arşiv kademeli silinir; yanlış hedef veya hata geri dönüşü zor veri kaybı doğurabilir. Önemli arşivlerde `--verify-first` veya `--keep-archive` tercih edilmeli
- Çok yeni proje: repo 21 Ekim 2026’da açılmış, gerçek dünya kullanım geçmişi sınırlı
- Windows ve macOS dağıtımları henüz kod imzalı değil; işletim sistemi uyarıları çıkabilir
- RAR desteği UnRAR’a dayanıyor ve ayrı lisans koşullarına tabi; ticari/dağıtım kullanımından önce bu lisansı incele
- Hız ve disk tasarrufu sonuçları geliştiricinin belirli donanım ve arşivlerle yaptığı testlere dayanıyor; her sistemde aynı sonucu garanti etmez
- v0.1.5 güvenlik düzeltmeleri getiriyor; eski sürümlerde arşiv yanındaki hazırlanmış durum dosyaları üzerinden dosya silme/değiştirme ve dışarıya link oluşturma riskleri bildirilmiş

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **3.939** · Fork: **152** · Açık issue/PR: **20** · Son commit: **2026-12-22** · Son sürüm: **v0.2.0** (2026-12-15) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — 2026-12-22 taze commit ve push var, son sürüm v0.2.0 15 Aralık 2026'da çıkmış; haftalık sürüm temposu sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/xevrion/hatchzip/commits/27536235376a2b27e1c39be5b1e1d3b1bf36024d/) 2026-12-29 ile 2026-12-30 arasındaki 2 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-30 · 2753623](https://github.com/xevrion/hatchzip/commit/27536235376a2b27e1c39be5b1e1d3b1bf36024d) — 10 dosyada 267 satır eklenmiş, 19 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `crates/shell/src/platform/linux.rs` ve `packaging/linux/check-installed.sh`.

- [2026-12-30 · 8230983](https://github.com/xevrion/hatchzip/commit/8230983f5ddeac94ebb7f03673c18700265d3a5a) — 95 dosyada 540 satır eklenmiş, 311 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `assets/icon/hatchzip.svg` ve `packaging/linux/icons/hicolor/scalable/apps/io.github.xevrion.hatchzip.svg`.

- [2026-12-30 · 2896024](https://github.com/xevrion/hatchzip/commit/2896024ce9b04338f0116c420c9a7f4d4c8d9458) — 31 dosyada 1449 satır eklenmiş, 37 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `crates/gui/src/recovery.rs` ve `crates/gui/tests/ui.rs`.

## Best practices

**Dosya alışverişinde kayıp kontrolü**

HatchZip karşılaştırmasında arşivin kapladığı yerle hedef klasördeki kullanılabilir alanı aynı diskte ölçün. Deneme dosyasını oluşturduktan sonra bir kopyasına hiç dokunmayın. İkinci kopyada yalnızca tek bir öğeyi değiştirin ve yeni adla kaydedin. Önizlemeyi kapatın, çıktıyı yeniden açın ve değişiklik yapılmayan bölümlerin de korunduğunu doğrulayın. Aynı araçla açıldığında doğru görünen bir dosya başka bir okuyucuda eksik görünebilir. Teslimi alacak kişinin kullanacağı yazılımı ikinci kontrol olarak seçmek bu farkı erken gösterir.

İsim çakışmalarını ayrıca deneyin. Birbirinden yalnız Türkçe karakterle ayrılan iki ad, tarih içeren bir ad ve uzun klasör yolu iyi bir başlangıç kümesi oluşturur. Özellikle birden fazla dosyayı aynı anda işliyorsanız hangi girdinin hangi çıktıyı ürettiğini kısa bir listede tutun. Dosya boyutunun aynı kalması içeriğin değişmediğini kanıtlamaz. Tersine, üstverinin yeniden yazılması görünür içerik değişmeden boyutu değiştirebilir. Bu yüzden saklamak istediğiniz niteliği önceden seçin ve doğrulamayı doğrudan o nitelik üzerinden yapın.

- **Önemli/tek kopya arşiv:** Önce başka diske yedekle; `--verify-first` kullan veya `--keep-archive` ile normal çıkar.
- **Disk alanını kontrol etme:** Dosyaları değiştirmeden `hatchzip check <arşiv>` çalıştır ve planı doğrula.
- **Bilinmeyen kaynaktan arşiv:** Güncel sürümü kullan; arşiv yanında gelen durum dosyalarına karşı özellikle eski sürümlerden kaçın.
- **Kurulum:** Yalnızca GitHub Releases veya projenin resmî sitesinden edin; checksum/provenance doğrulamasını kullan.
- **RAR veya ticari dağıtım:** UnRAR’ın ayrı lisans koşullarını önceden incele.

**Uygulama örneği.** Önce silinebilecek bir arşiv kopyası oluşturun. Sıkıştırılmış boyutu, açılmış dosyaların toplamını ve işlem boyunca en düşük boş alanı kaydedin. Son iki değer arasındaki ilişkiyi standart çıkarıcıyla karşılaştırın. Ortada kesilen denemede kaynak kopyadan hangi dosyaların geri alınabildiğini kontrol etmeden tek yedeğinizi bu yönteme emanet etmeyin.

İlgili kaynak — [Cargo.toml](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/Cargo.toml).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/CONTRIBUTING.md) ve [ROADMAP.md](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/ROADMAP.md).

## Alternatifler
- **7-Zip** — yaygın ve olgun çıkarıcı; arşiv kopyasını korumak istediğinde.
- **PeaZip** — çok formatlı, çok platformlu GUI ve klasik çıkarma iş akışları için.
- **unzip / tar** — Unix’te basit ZIP/tar işleri ve yeterli disk alanı varsa.

## Karar özeti
- ✅ **Kullan:** Arşivin kendisi kadar boş alanın yoksa ve alan kazanımı için arşivin işlem sırasında tüketilmesini kabul ediyorsan; güncel sürüm kullanıp yedek al.
- ❌ **Kullanma:** Arşivin tek kopyaysa, veri kaybı kabul edilemezse veya kod imzalı kurulum şartsa; önce kopya al ya da klasik çıkarıcı seç.
