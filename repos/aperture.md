# aperture — Yapay zekâ ajanlarının cihazlardaki işlemlerini izleyen güvenlik platformu

**Repo:** https://github.com/therandomsecurityguy/aperture · **Dil:** Go · **Lisans:** BSD-3-Clause

## Ne işe yarar?
Aperture, şirketteki yapay zekâ ajanlarının hangi araçları çağırdığını ve hangi verilere dokunduğunu izleyen güvenlik sistemidir. Bilgisayarlara küçük bir algılayıcı kurulur, kayıtlar kendi sunucunda toplanır. Önce yalnız izler; kurallar olgunlaşınca bazı işlemleri engelleyebilir.

## Kullanım alanları
- Kullanılan ajan ve MCP sunucularını listelemek.
- Riskli komutları güvenlik ekibine bildirmek.
- Engelleme kurallarını önce izleme modunda sınamak.
- Ajan hareketlerini olay incelemesinde kullanmak.

## Avantajlar
- **Kademeli geçiş:** önce izleme, sonra engelleme yaklaşımı iş kesintisini azaltıyor.
- **Kendi sunucunda çalışır:** kayıtlar senin Postgres veritabanında tutulabiliyor.
- **Sohbet metni varsayılan değil:** tam döküm toplama ayrıca açılıyor.
- **Hızlı deneme:** Docker ile yerel kurulum hazır.

## Dezavantajlar
- **Belge sürümü uyuşmuyor:** yayın v0.36.0 iken README durum bölümü v0.11.x diyor; kurduğun sürümün belgesini kontrol et.
- **Hassas kayıt toplar:** dosya yolu, komut ve kullanıcı bilgisi özel olabilir; erişim ve silme süresi belirle.
- **Algılayıcı olmayan yer görünmez:** kişisel cihaz veya desteklenmeyen ajan boşluk bırakır.
- **Yanlış kural işi durdurabilir:** engellemeye geçmeden önce günlükleri incele.
- **İşletme yükü var:** sunucu, veritabanı, güncelleme ve yedekleme senin işin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **191** · Fork: **15** · Açık issue/PR: **1** · Son commit: [2026-12-28](https://github.com/therandomsecurityguy/aperture/commit/cb3f670189622c7ed7283e2e1d7906d1fdeea957) · Son sürüm: [v0.36.0](https://github.com/therandomsecurityguy/aperture/releases/tag/v0.36.0) (2026-12-28) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/therandomsecurityguy/aperture)
- Değerlendirme (2026-12-30): **etkin** — v0.36.0 yayımlanmış; açıkta yalnız bir birleştirme isteği var. Belgeler incelendi, algılayıcı kurulmadı.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Docker kurulumunu beş gönüllü geliştiriciyle ve yalnız izleme modunda başlat.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Metin dökümünü kapalı tut; hangi alanların toplandığını çalışanlara yaz.
- **Senaryo:** Kural geçişi → **Nasıl kullanılır:** Bir kuralı iki hafta izle, yanlış uyarıları ayıkla, sonra engellemeye al.

## Alternatifler
- **Langfuse** — Güvenlikten çok model çağrısı, hata ve maliyet izlemek istiyorsan.
- **OpenTelemetry** — Var olan izleme sistemine kendi ajan kayıtlarını ekleyeceksen.
- **Ajanın yerleşik izinleri** — Tek kişi veya küçük ekipte merkezi panel gerekmiyorsa.

## Karar özeti
- ✅ **Kullan:** Birden fazla geliştiricinin ajan kullanımını kendi sunucunda ve kademeli kurallarla izleyeceksen.
- ❌ **Kullanma:** Bakım yapacak ekip yoksa veya çalışan cihazlarından kayıt toplama izni alınmadıysa.
