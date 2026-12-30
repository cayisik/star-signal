# GetFoss — Açık kaynak uygulamaları platforma göre listeleyen katalog

**Repo:** https://github.com/nitheeshdr/getfoss · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
GetFoss, açık kaynak uygulamaları mağaza görünümünde listeleyen bir katalogdur. Android, iOS, Windows, macOS, Linux ve web uygulamalarını arar; ekran görüntüsü, lisans ve sürüm bilgisini GitHub'dan toplar. İndirme düğmesi geliştiricinin kendi dosyasına gider, GetFoss dosya barındırmaz. Kataloğa uygulama önerebilir veya sitenin kodunu kendin çalıştırabilirsin.

## Kullanım alanları
- Bildiğin ücretli uygulamaya açık kaynak alternatif aramak.
- Birden çok işletim sistemindeki uygulamaları tek yerde görmek.
- Kendi projenin daha kolay bulunmasını sağlamak.
- Ekran görüntüsü ve sürüm notuna bakıp ön seçim yapmak.
- Benzer bir katalog sitesi kurmayı incelemek.

## Avantajlar
- **Hesapsız gezilir;** indirme bağlantısı doğrudan yayıncıya gider.
- **Tek arama:** mobil, masaüstü ve web birlikte listeleniyor.
- **Eksiği gösterir:** lisans veya sürüm yoksa uyarı etiketi çıkıyor.
- **Kurulum komutları:** npm, brew ve winget gibi yollar README'den alınıyor.
- **MIT lisanslı** ve günlük yenileniyor.

## Dezavantajlar
- **Güvenlik onayı değildir:** GetFoss dosyayı imzalamaz; açık kaynak etiketi zararsız olduğunu kanıtlamaz.
- **Platform bazen yanlış:** Alpine Linux dosyasının Android diye sunulduğu bildirilmiş ([#30](https://github.com/nitheeshdr/getfoss/issues/30)).
- **Küçük projeler gizlenebilir:** otomatik katalog yıldız eşiği kullanıyor.
- **Bilgi gecikebilir:** katalog günlük, bazı ek veriler dış ecosyste.ms hizmetinden geliyor.
- **Paket yöneticisi değil:** uygulamayı topluca güncellemez veya kaldırmaz.
- **Kopyalanan kurulum komutu da risklidir;** kaynağını okumadan çalıştırılmamalı.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.300** · Fork: **76** · Açık issue/PR: **25** · Son commit: [2026-12-29](https://github.com/nitheeshdr/getfoss/commit/06e9511ae952ac0369a2fa10d96173313364a600) · Son sürüm: [v2.4.9](https://github.com/nitheeshdr/getfoss/releases/tag/v2.4.9) (2026-12-25) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/nitheeshdr/getfoss)
- Değerlendirme (2026-12-30): **aktif** — 7 Aralık 2026'da açıldı, sürümler ve uygulama önerileri geliyor. Kod ve belgeler incelendi, katalogdaki uygulamaların güvenliği değerlendirilmedi.

## Best practices
- **Senaryo:** Uygulama seçmek → **Nasıl kullanılır:** Lisans, son commit, açık güvenlik kayıtları ve yayıncı adını asıl GitHub sayfasında kontrol et.
- **Senaryo:** İndirmek → **Nasıl kullanılır:** İşletim sistemi ve işlemci adını dosyada doğrula, varsa imza ve sağlama toplamına bak.
- **Senaryo:** Projeni listelemek → **Nasıl kullanılır:** Lisans, anlaşılır sürüm dosyası, ikon ve platform etiketi ekle.
- **Senaryo:** Kendi sitende → **Nasıl kullanılır:** Topluluk komutlarını düz metin göster ve platform eşleşmesini test et.

## Alternatifler
- **F-Droid** — Android'de incelenen paket ve güncelleme istiyorsan.
- **Flathub** — Linux'ta tek yerden Flatpak kurup güncelleyeceksen.
- **rustyard** — Özellikle Rust ile yazılmış masaüstü araçları arıyorsan.

## Karar özeti
- ✅ **Kullan:** Farklı platformlardaki açık kaynak uygulamaları keşfetmek için tek bir başlangıç noktası istiyorsan.
- ❌ **Kullanma:** Güvenlik denetimi, otomatik güncelleme veya kurumsal onaylı mağaza bekliyorsan.
