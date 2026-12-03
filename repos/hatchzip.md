# HatchZip — arşivleri açarken arşiv dosyasının kapladığı alanı yeniden kullanan çıkarıcı

**Repo:** https://github.com/xevrion/hatchzip · **Dil:** Rust · **Lisans:** MIT veya Apache-2.0 (UnRAR bileşeninin ayrı lisansı var)

## Ne işe yarar?
HatchZip; ZIP, 7z, RAR, tar ve bölünmüş arşivleri Windows, macOS ve Linux’ta açan masaüstü uygulaması ve CLI’dır. Dosyaları çıkardıkça arşivden tüketilen bölümleri siler; böylece aynı diskte arşiv ve tüm çıktılar için iki kat alan gerekmeyebilir. Alan kazandırır, ancak arşiv kademeli olarak yok edildiğinden yedekleme ve güvenlik kontrolleri önemlidir.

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
- **Canlı (2026-12-03):** Yıldız: **3.333** · Fork: **118** · Açık issue/PR: **13** · Son push: 2026-12-03 · Son sürüm: **v0.1.12** (2026-11-29)
- Son commit: **25 Ekim 2026** · Yıldız: **2.071** · Açık issue: **3** · Son sürüm: **v0.1.5 (25 Ekim 2026)**
- Değerlendirme: **Aktif, erken aşama.** Hızlı güncelleniyor; son sürüm yüksek önem dereceli güvenlik duyurularını ele alıyor. Yalnızca v0.1.5 veya daha yenisini kullan.

## Best practices
- **Önemli/tek kopya arşiv:** Önce başka diske yedekle; `--verify-first` kullan veya `--keep-archive` ile normal çıkar.
- **Disk alanını kontrol etme:** Dosyaları değiştirmeden `hatchzip check <arşiv>` çalıştır ve planı doğrula.
- **Bilinmeyen kaynaktan arşiv:** Güncel sürümü kullan; arşiv yanında gelen durum dosyalarına karşı özellikle eski sürümlerden kaçın.
- **Kurulum:** Yalnızca GitHub Releases veya projenin resmî sitesinden edin; checksum/provenance doğrulamasını kullan.
- **RAR veya ticari dağıtım:** UnRAR’ın ayrı lisans koşullarını önceden incele.

## Alternatifler
- **7-Zip** — yaygın ve olgun çıkarıcı; arşiv kopyasını korumak istediğinde.
- **PeaZip** — çok formatlı, çok platformlu GUI ve klasik çıkarma iş akışları için.
- **unzip / tar** — Unix’te basit ZIP/tar işleri ve yeterli disk alanı varsa.

## Karar özeti
- ✅ **Kullan:** Arşivin kendisi kadar boş alanın yoksa ve alan kazanımı için arşivin işlem sırasında tüketilmesini kabul ediyorsan; güncel sürüm kullanıp yedek al.
- ❌ **Kullanma:** Arşivin tek kopyaysa, veri kaybı kabul edilemezse veya kod imzalı kurulum şartsa; önce kopya al ya da klasik çıkarıcı seç.
