# Zero Breach — AdFection/Candiru izleri için yerel ve salt-okunur tarama aracı

**Repo:** https://github.com/interplains/zero-breach · **Dil:** Python · **Lisans:** Apache-2.0 (GitHub lisans alanı; repoda ek veri/kural lisansları da bulunuyor)

## Ne işe yarar?
Zero Breach, AdFection/Candiru casus yazılım kampanyasıyla ilişkili yayımlanmış göstergeleri bilgisayardaki belirli izlerle karşılaştıran yerel bir tarayıcıdır. Tarayıcı geçmişi ve önbellekleri, bazı dosya parmak izleri ve desteklenen sistem kayıtlarını kontrol eder; bulguların kanıt gücünü ve kontrol edilemeyen alanları raporlar. Kendi README’si de açıkça uyarıyor: temiz sonuç cihazın temiz olduğunu kanıtlamaz ve uzman adli incelemenin yerini tutmaz.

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
- **Canlı (2026-12-03):** Yıldız: **1.327** · Fork: **112** · Açık issue/PR: **1** · Son push: 2026-10-20 · Son sürüm: **v0.1.8** (2026-10-20)
- Son commit: 20 Ekim 2026 · Yıldız: 537 · Açık issue: 0 · Son sürüm: v0.1.8 (20 Ekim 2026)
- Değerlendirme: **Aktif, erken aşamada** — repo 18 Ekim 2026’da oluşturulmuş ve kısa sürede sürümler yayımlamış. Gerçek saha güvenilirliği ve uzun dönem bakım geçmişi henüz sınırlı. Veriler 23 Ekim 2026 tarihli GitHub API görünümünden alınmıştır.

## Best practices
- **Senaryo:** Kampanya hedefi olabileceğinden endişe edilen kişisel cihaz → **Nasıl kullanılır:** Resmî kaynaktan indir, imza ve hash’i doğrula, tarayıcıları kapat ve rapordaki kapsama alınmayan alanları dikkatle oku; ciddi şüphede uzman yardımına başvur.
- **Senaryo:** Hızlı ilk kontrol → **Nasıl kullanılır:** `--quick` seçeneğinin dosya parmak izi taramasını atladığını unut; sonuçtaki kapsam boşluklarını incele ve gerekiyorsa tam taramayı ayrıca çalıştır.
- **Senaryo:** Adli incelemeye destek → **Nasıl kullanılır:** Orijinal cihazda gereksiz işlem yapmadan raporu ve kanıt yollarını uzmanla paylaş; araç çıktısını tek başına enfeksiyon kararı olarak kullanma.
- **Senaryo:** Opsiyonel dosya örüntüsü kontrolü → **Nasıl kullanılır:** YARA-X bağımlılığını yalnızca resmî, hash’i doğrulanmış sürümle kur; desen eşleşmesini manuel/uzman doğrulamasına yönlendir.

## Alternatifler
- Access Now Digital Security Helpline veya Amnesty International Security Lab — hedefli casus yazılım şüphesinde kendi kendine tarama yerine uzman desteği gerektiğinde.
- Genel amaçlı uç nokta koruma ve adli inceleme araçları — daha geniş zararlı yazılım kapsamı veya kurumsal olay müdahalesi gerektiğinde; bu aracın dar kampanya kapsamını ikame eden tek bir ürün varsayılmamalı.

## Karar özeti
- ✅ **Kullan:** Belirli kampanyaya ait yerel izler için ek, sınırlı bir triyaj kontrolü olarak; indirme doğrulaması ve uzman değerlendirmesiyle birlikte.
- ❌ **Kullanma:** Cihazın güvenli olduğunu kanıtlamak, tüm casus yazılımları bulmak veya adli incelemeyi tek başına yapmak için.
- ↻ **2026-12-03 kontrolü:** «Aktif» yerine «tek seferlik yayın» demek daha doğru: 20 Ekim'den beri push yok (44 gün), yıldız 537 → **1.327**. Karar (ek, sınırlı triyaj) değişmedi.
