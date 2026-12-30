# Zero Breach — AdFection/Candiru izleri için yerel ve salt-okunur tarama aracı

**Repo:** https://github.com/interplains/zero-breach · **Dil:** Python · **Lisans:** Apache-2.0 (GitHub lisans alanı; repoda ek veri/kural lisansları da bulunuyor)

## Ne işe yarar?
Zero Breach, AdFection/Candiru casus yazılım kampanyasıyla ilişkili yayımlanmış göstergeleri bilgisayardaki belirli izlerle karşılaştıran yerel bir tarayıcıdır. Tarayıcı geçmişi ve önbellekleri, bazı dosya parmak izleri ve desteklenen sistem kayıtlarını kontrol eder; bulguların kanıt gücünü ve kontrol edilemeyen alanları raporlar. Kendi README’si de açıkça uyarıyor: temiz sonuç cihazın temiz olduğunu kanıtlamaz ve uzman adli incelemenin yerini tutmaz.

**Depo yapısı.** [İncelenen sürümde](https://github.com/interplains/zero-breach/tree/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00) GitHub tarafından listelenen 113 dosyanın 12 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `scan/` (41), `release-signatures/` (32) ve `build/` (7). `scan/` altında en sık görülen uzantıların dağılımı 38 `.py`, 2 `.md` ve 1 `.cmd`. Test adlandırmasına uyan 21 kaynak dosyası arasında [scan/tests/test_reach.py](https://github.com/interplains/zero-breach/blob/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00/scan/tests/test_reach.py) ve [scan/tests/test_vivaldi.py](https://github.com/interplains/zero-breach/blob/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00/scan/tests/test_vivaldi.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/tests.yml](https://github.com/interplains/zero-breach/blob/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00/.github/workflows/tests.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Windows, macOS ve Linux’ta kampanyaya özgü temel izleri kontrol etmek
- Desteklenen tarayıcıların geçmiş, çerez üstverisi ve önbellek kayıtlarını incelemek
- Bilinen örneklerle aday dosyaların SHA-256 değerlerini karşılaştırmak
- Windows’ta kampanyayla ilişkili bazı kalıcılık ve DNS kayıtlarını kontrol etmek
- Bulguların yanı sıra kapsam boşluklarını içeren yerel rapor üretmek

## Avantajlar
- Varsayılan kontroller Python standart kütüphanesiyle çalışıyor; yönetici yetkisi ve kurulum bağımlılığı gerektirmiyor
- Tasarımı salt-okunur; README kasıtlı ağ isteği veya gösterge sorgusu yapmadığını belirtiyor
- Temiz sonucu güvence gibi sunmuyor; kontrol edilemeyen alanları ayrıca raporluyor
- Tek dosyalık sürüm için imza, SHA-256 ve kaynak koddan tekrarlanabilir derleme yönergeleri sunuyor
- Kanıt türlerini ayırıyor; örneğin kaydedilmiş bir referansı bağlantı kanıtıyla aynı saymıyor

## Dezavantajlar
- Çok dar kapsamlı: yalnızca belirli AdFection/Candiru göstergelerini ve belgelenmiş izleri arıyor; genel amaçlı antivirüs/EDR değil
- İzler zamanla silinebilir, hiç kaydedilmemiş olabilir veya desteklenmeyen konumlarda bulunabilir; yanlış negatif riski yüksek
- Opsiyonel YARA-X dosya örüntüsü kontrolü ayrı kurulum ve ek bağımlılık gerektiriyor; örüntü eşleşmesi de tek başına enfeksiyon kanıtı değil
- README, POSIX ağ bağlarının sıradan dosya sistemi çağrılarıyla okunabileceğini ve yerel dosya denetimlerinin OS sandbox’ı olmadığını belirtiyor
- Hassas güvenlik bağlamında çalıştırmadan önce kaynağı ve indirilen dosyanın imza/hash değerini kullanıcı doğrulamalı; taramayı güvenlik garantisi saymamalı

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **1.345** · Fork: **112** · Açık issue/PR: **2** · Son commit: **2026-10-20** · Son sürüm: **v0.1.8** (2026-10-20) · Son push: 2026-10-20 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit ve son push 2026-10-20, son sürüm v0.1.8 (2026-10-20); ilk haftadan sonra geliştirme durmuş.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/interplains/zero-breach/commits/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00/) 2026-10-19 ile 2026-10-20 arasındaki 2 ayrı güne dağılıyor. Bunların 12 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-10-20 · 82401e3](https://github.com/interplains/zero-breach/commit/82401e3884f631db7a735f2e6541b6e2d858d1fe) — 2 dosyada 3 satır eklenmiş, 3 satır silinmiş. Değişen dosyalar — `README.md` ve `SECURITY.md`.

- [2026-10-20 · b37d6b0](https://github.com/interplains/zero-breach/commit/b37d6b006f8576e6599b4ff047e4d06487a5b06b) — 4 dosyada 39 satır eklenmiş, 0 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `release-signatures/v0.1.8/SHA256SUMS.txt` ve `release-signatures/v0.1.8/archivegenocide-signing-key.asc`.

- [2026-10-20 · 89db75a](https://github.com/interplains/zero-breach/commit/89db75a5f882372b6466de4f28ad9f12e8336d48) — 6 dosyada 59 satır eklenmiş, 15 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `build/build.py` ve `build/bundle.py`.

## Best practices
- **Senaryo:** Kampanya hedefi olabileceğinden endişe edilen kişisel cihaz → **Nasıl kullanılır:** Resmî kaynaktan indir, imza ve hash’i doğrula, tarayıcıları kapat ve rapordaki kapsama alınmayan alanları dikkatle oku; ciddi şüphede uzman yardımına başvur.
- **Senaryo:** Hızlı ilk kontrol → **Nasıl kullanılır:** `--quick` seçeneğinin dosya parmak izi taramasını atladığını unut; sonuçtaki kapsam boşluklarını incele ve gerekiyorsa tam taramayı ayrıca çalıştır.
- **Senaryo:** Adli incelemeye destek → **Nasıl kullanılır:** Orijinal cihazda gereksiz işlem yapmadan raporu ve kanıt yollarını uzmanla paylaş; araç çıktısını tek başına enfeksiyon kararı olarak kullanma.
- **Senaryo:** Opsiyonel dosya örüntüsü kontrolü → **Nasıl kullanılır:** YARA-X bağımlılığını yalnızca resmî, hash’i doğrulanmış sürümle kur; desen eşleşmesini manuel/uzman doğrulamasına yönlendir.

**Uygulama örneği.** Sonuçları değerlendirirken incelenen tarayıcı profillerini ve erişilemeyen veri kaynaklarını ayrı listeleyin. Boş rapor yalnızca taranan kapsamda eşleşme görülmediğini anlatır. Şüpheli eşleşmede zaman bilgisini ve aracın sürümünü saklayıp kişisel içeriği paylaşmadan yetkili güvenlik ekibine başvurun.

İlgili kaynak — [COVERAGE-UPGRADE.md](https://github.com/interplains/zero-breach/blob/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00/COVERAGE-UPGRADE.md).

## Alternatifler
- Access Now Digital Security Helpline veya Amnesty International Security Lab — hedefli casus yazılım şüphesinde kendi kendine tarama yerine uzman desteği gerektiğinde.
- Genel amaçlı uç nokta koruma ve adli inceleme araçları — daha geniş zararlı yazılım kapsamı veya kurumsal olay müdahalesi gerektiğinde; bu aracın dar kampanya kapsamını ikame eden tek bir ürün varsayılmamalı.

## Karar özeti
- ✅ **Kullan:** Belirli kampanyaya ait yerel izler için ek, sınırlı bir triyaj kontrolü olarak; indirme doğrulaması ve uzman değerlendirmesiyle birlikte.
- ❌ **Kullanma:** Cihazın güvenli olduğunu kanıtlamak, tüm casus yazılımları bulmak veya adli incelemeyi tek başına yapmak için.
- ↻ **2026-12-03 kontrolü:** «Aktif» yerine «tek seferlik yayın» demek daha doğru: 20 Ekim'den beri push yok (44 gün), yıldız 537 → **1.327**. Karar (ek, sınırlı triyaj) değişmedi.
