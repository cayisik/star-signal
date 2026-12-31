# a0lite — Python standart kütüphanesiyle çalışan terminal ajanı

**Repo:** https://github.com/agent0ai/a0lite · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Agent Zero Lite, bütün işini terminal komutlarıyla yapan küçük bir yapay zekâ ajanıdır. Ayrı dosya okuma veya düzenleme aracı yerine yalnız terminal kullanır. Python standart kütüphanesiyle çalışır, ek paket istemez ve eklentilerle genişletilir. Ayarlar genel, klasör veya tek sohbet için verilebilir. macOS, Linux ve Windows'ta WSL ile kullanılır.

Ajanın tek aracı terminaldir. Dosya okumak için `cat`, düzenlemek için kabuk veya Python komutu kullanır; ayrı "dosya düzenle" aracı öğrenmez. Bu seçim modele gönderilen açıklamaları kısaltır, fakat bütün güvenlik yükünü terminal iznine bırakır. Aynı komut hem küçük düzeltme yapabilir hem de yanlış klasörü silebilir.

Eklentiler küçük Python dosyalarıdır ve çekirdekteki işlevi sarabilir. Örneğin sohbet, model, sıkıştırma ve komut görünümü bu yolla ayrılmıştır. Uzun konuşma özetlense de eski mesajlar numaralı kayıtlarda kalır; ajan gerekince bütün geçmişi bağlama yüklemeden orada arama yapabilir.

## Kullanım alanları
- Test çıktısını okuyup hatayı araştırmak.
- Dosya düzenleyen küçük görevleri terminalden yapmak.
- Kaynağı okunabilir bir ajanı kendine uyarlamak.
- Az bellekli sunucuda ajan çalıştırmak.
- Ajan döngüsünün nasıl çalıştığını kısa kaynak üzerinden öğretmek.
- Bir klasöre özel model ve çalışma kuralı vermek.
- Var olan terminal ortamında başka arayüz kurmadan iş yaptırmak.

## Avantajlar
- **Sade yapı:** test dışında yaklaşık 5 bin satır kaynak bildiriliyor.
- **Az kaynak:** kendi ölçümünde görev sırasında 34 MiB bellek kullanmış.
- **Derin genişletme:** eklentiler çekirdek işlevleri sarabiliyor veya değiştirebiliyor.
- **Telemetri yok** ve MIT lisanslı.
- **Ayarın önceliği anlaşılır:** genel, klasör ve sohbet ayarı arasından en yakını geçerli oluyor. Tek deneme için bütün projelerin modelini değiştirmek gerekmiyor.
- **Ajan kendi komutunu kullanabiliyor:** oturum içinden ayar değiştirme ve belge okuma yolu becerisinde açıklanmış; kullanıcıdan ezbere komut beklemiyor.
- **Karşılaştırma yalnız başarı oranı değil:** 90 görevde token, bellek, kurulum boyutu ve kaynak satırı ayrı gösteriliyor. Tam rapora yeniden çalıştırma adımları eklenmiş.
- **Kısa kodu gerçekten incelemek mümkün:** kendi beyanına göre testler dışında 5.049 satır var. Bir haftada okunabilecek ajan sayısı fazla değil.

## Dezavantajlar
- **Terminal yetkisi geniştir:** yanlış komut dosya silebilir; README zorunlu bir yalıtım anlatmıyor.
- **Karşılaştırma kendi testi:** 30 görevde az token harcaması bütün projelerde daha iyi olduğunu kanıtlamaz.
- **Windows'ta WSL gerekir;** pip ile kurulum Python 3.12+ ister.
- **Eklenti çekirdeği değiştirebilir:** topluluk kodunu kurmadan önce okumalısın.
- **Model ücreti ve veri paylaşımı** seçtiğin sağlayıcıya bağlı.
- **Ölçümde görev seçimi önemlidir:** kısa, orta ve beş uzun iş kullanılmış. Büyük kurumsal depo, uzun arayüz işi veya haftalık oturum bu sayının dışında kalabilir.
- **Token azlığı ücret azlığıyla aynı değil:** tablo önbellekten okunan token'ı da sayıyor ve maliyeti ölçmediğini söylüyor. Sağlayıcının fiyat düzenini ayrıca hesapla.
- **Açık kayıt olmaması sessiz sorun olabilir:** kayıtları otomatik kapatan bir düzen depoda bulunuyor. Sorun geçmişini de kontrol etmeden "hata yok" deme.
- **Bütün işlemin tek aracı kabuk:** platform farkı, tırnak hatası ve uzun komut çıktısı, özel dosya aracına göre ajanı daha kolay şaşırtabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **388** · Fork: **34** · Açık issue/PR: **0** · Son commit: [2026-12-30](https://github.com/agent0ai/a0lite/commit/7bc80ece8d51ed0980325b3174c856cb5568440e) · Son sürüm: [v0.21.4](https://github.com/agent0ai/a0lite/releases/tag/v0.21.4) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/agent0ai/a0lite)
- Değerlendirme (2026-12-30): **aktif** — 9 Aralık 2026'da açıldı, 0.21.4'e geldi ve açık kayıt görünmüyor. README incelendi, ajan çalıştırılmadı.

## Best practices
- **Senaryo:** İlk iş → **Nasıl kullanılır:** Temiz Git deposunun kopyasında tek hatalı testi açıklat, sonra değişikliği `git diff` ile oku.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Ayrı kullanıcı veya kapsayıcı kullan, gizli anahtarları ortamdan çıkar.
- **Senaryo:** Eklenti → **Nasıl kullanılır:** Önce eklentisiz ve eklentili aynı görevi çalıştır, sonuç ile token'ı karşılaştır.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** İndirme betiğini önce dosyaya al ve oku. Sonra düşük yetkili kullanıcıda kur; sunucunun yönetici hesabında `curl | sh` ile başlama.
- **Senaryo:** Kapsayıcı → **Nasıl kullanılır:** Yalnız proje klasörünü yazılabilir bağla ve internet erişimini görev gerektirmiyorsa kapat. Ajan tek aracını kullandığı için bu sınır her işlemi etkiler.
- **Senaryo:** İlk hafta → **Nasıl kullanılır:** Commit, gönderme ve paket yayınlamayı yasakla. Önce açıklama, test çalıştırma ve küçük yama kalitesini kaydet.
- **Senaryo:** Klasör ayarı → **Nasıl kullanılır:** Kişisel anahtarı proje ayar dosyasına yazma. Yalnız model adı ve kuralı orada tut, Git'e eklenen dosyayı ayrıca kontrol et.
- **Senaryo:** Eklenti incelemesi → **Nasıl kullanılır:** Hangi çekirdek işlevi değiştirdiğini satır satır bul. İki eklenti aynı komutu sarıyorsa birlikte ve ayrı ayrı test et.
- **Senaryo:** Kendi ölçümün → **Nasıl kullanılır:** On gerçek görevi aynı modelle ve sırayı değiştirerek iki ajanda çalıştır. Başarı, düzeltme süresi ve toplam ücret olmadan yalnız token azalmasına karar verme.

## Alternatifler

- **[FreeHand](https://star-signal.winternai.workers.dev/repos/FreeHand/)** — modele tek bash aracı, ~200 kelimelik prompt ve kendi bağlam yönetimini bırakan minimal ajan harness'i.
- **[deepseek-harness](https://star-signal.winternai.workers.dev/repos/deepseek-harness/)** — Model, araçlar, oturum kaydı ve hatta ajan döngüsünün bile eklenti (plugin) olduğu, tamamen bileştirilebilir açık kaynaklı bir ajan çalışma zamanı.
- **[goose](https://star-signal.winternai.workers.dev/repos/goose/)** — tek ajanla kod, araştırma, yazma ve otomasyonu model bağımsız çalıştıran genel amaçlı AI ajanı.
- **[fcode](https://star-signal.winternai.workers.dev/repos/fcode/)** — Terminal ve masaüstünde aynı kodlama oturumunu sürdüren Rust aracı.

## Karar özeti
- ✅ **Kullan:** Okuyabileceğin küçük bir terminal ajanını kendi işine göre değiştirmek istiyorsan.
- ❌ **Kullanma:** Zorunlu güvenlik yalıtımı, doğrudan Windows desteği veya hazır görsel arayüz gerekiyorsa.
