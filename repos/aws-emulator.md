# aws-emulator — AWS API'lerini hesap açmadan kendi makinenizde taklit eden resmî yerel emülatör

**Repo:** https://github.com/aws/aws-emulator · **Dil:** Rust · **Lisans:** CC0-1.0

## Ne işe yarar?
AWS Emulator, 200'den fazla AWS servisinin API'sine yerel olarak cevap veren bir sunucu/programdır; AWS CLI ya da SDK'yı `AWS_ENDPOINT_URL` ile buna yönlendirince uygulamanız gerçek AWS'ye hiç gitmeden çalışır. Hesap, kimlik bilgisi ve ücret gerekmez; durum bellekte tutulur, süreç kapanınca sıfırlanır. Üç modda çalışır: Linux'ta yerel sunucu (`https://127.0.0.1:9297`), macOS/Windows'ta Docker, ve Rust projelerinde her teste ayrı izole kopya veren "embedded" mod. AWS tarafından yayınlanır; kodun tamamına yakını otomatik ajan ekipleri tarafından yazılır ve insan eli değmeden otomatik test kapılarından geçerek merge edilir. PR kabul edilmez, geri bildirim issue iledir.

**Kurulum notu.** [Cargo.toml](https://github.com/aws/aws-emulator/blob/91f0f5360c5cb9ecd578e122f5ae585c0f6ed45e/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `service-com-amazonaws-abusesignal-abusereportapi`, `service-com-amazonaws-accessanalyzer-accessanalyzer`, `service-com-amazonaws-account-account`, `service-com-amazonaws-accountaccess-awsaccountaccess` ve `service-com-amazonaws-accountaccessruntime-awsaccountaccessruntime` yer alıyor.

## Kullanım alanları
- Lambda, SQS, DynamoDB, S3 gibi bir serverless/bulut uygulamasını lokalde ve CI'da gerçek AWS faturası ödemeden çalıştırıp uçtan uca test etmek
- Kodlama ajanlarının (Kiro, Claude Code vb.) gerçek AWS hesabına dokunmadan deneme-yanılma döngüsüyle geliştirme yapması
- Rust testlerinde embedded mod ile her test için izole, hızlı ve paralel çalışabilen sahte AWS örneği
- Terraform/CDK gibi altyapı kodlarının ürettiği API çağrılarını sıkıştırmadan denemek
- Farklı SDK sürümleriyle uyumluluğu sınırsız sayıda tekrar denemek (durum bellekte, sıfırlama ücretsiz)

## Avantajlar
- AWS'nin kendi ürünü ve resmî dokümantasyonu var; kurulum `aws-emulator` paketi ya da Docker ile hızlı, SDK değişikliği gerektirmiyor
- Servis kapsamı geniş (200+ servis, 438 API modelinden üretilmiş); uygulanmamış işlem uydurma cevap vermek yerine HTTP 501 döndürüyor
- CC0-1.0 lisansı (vendor/ Apache-2.0) neredeyse sıfır kısıt: ticari projede, kapalı kaynakta rahatça kullanılabilir
- Şeffaflık: her sürümde servis başına "k/n test geçti" sadakat skorları ve bilinen eksikler `issues/` klasöründe açık
- Embedded mod test izolasyonu ve hız sağlıyor; ücretsiz ve hesapsız, CI'da pratik
- Çok hızlı tempo: günde birden çok sürüm, binlerce otomatik sadakat testi

## Dezavantajlar
- IAM/politika değerlendirmesi yok: AWS'de reddedilecek istek lokalde başarılı olabilir; güvenlik testi için açıkça uygun değil, üretimde de kullanılmaz
- Tek hesap (`000000000000`) ve tek bölge: cross-account, cross-region replikasyon, failover testleri yapılamaz
- Servisler arası sadakat değişken: her sürümde skorlar oynar, test edilmemiş davranış doğrulanmamış sayılır; ilk denemede eksik API'ye (501) çarpma ihtimali yüksek
- İnsan incelemesi yok ve PR kabul edilmiyor: bir hata karşısında düzeltmeyi kendiniz yamayamazsınız, ajan döngüsünün issue'yu kapatmasını beklemek gerekir; bakımın uzun vadede süreceği henüz kanıtlanmadı (yüksek issue sayısı)
- Kaynaktan derleme ve embedded mod için en az 100 GB boş disk ve iyi bir makine şart; macOS/Windows'ta yerel binary yok, Docker gerekir
- Telemetri varsayılan olarak açık (`--telemetry off` veya `EMULATOR_TELEMETRY=off` ile kapatılmalı), özellikle CI'da unutulmamalı

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **11.100** · Fork: **629** · Açık issue/PR: **601** · Son commit: **2026-12-22** · Son sürüm: **v1.0.1355** (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit, son push ve son sürüm v1.0.1355 2026-12-22 yayınlandı; günde birden çok sürüm akışı sürüyor, 601 açık issue/PR izlenmeli.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/aws/aws-emulator/commits/91f0f5360c5cb9ecd578e122f5ae585c0f6ed45e/) aynı güne (2026-12-30) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

## Best practices
- **Pilot: kullandığın servislerin skoruna bak:** Release sayfasındaki servis başına "k/n" skorlarını ve `issues/things-that-do-not-work/` klasörünü kontrol et; sadece yüksek skorlu servisleri emülatöre taşı, gerisini gerçek AWS sandbox'ta tut.
- **İzolasyonlu lokalde çalıştırma:** Yerel kabuğunda `AWS_ACCESS_KEY_ID`/`AWS_SECRET_ACCESS_KEY`/`AWS_SESSION_TOKEN`/`AWS_PROFILE` değişkenlerini `unset` edip `AWS_ENDPOINT_URL=https://127.0.0.1:9297` ve emülatörün yazdığı `~/.aws/emulator/9297/` kimlik/CA dosyalarını kullan ki gerçek hesaba kazara istek gitmesin.
- **CI'da telemetri ve Docker:** `EMULATOR_TELEMETRY=off` ver; macOS/Windows runner'da Docker ile çalıştır; her test öncesi süreci yeniden başlat çünkü state bellekte ve kalıcı değil.
- **Rust projelerinde embedded mod:** `aws-emulator-embedded`'i dev-dependency yap, tek bir `CARGO_TARGET_DIR` paylaş ve sürüme sabitle; ilk derleme uzun süreceği için CI'da `target/` ya da sccache önbelleği kullan.
- **Eksik davranışı issue ile bildir:** 501 ya da sapma görünce servis, işlem, SDK sürümü ve beklenen/gerçek cevabı issue'ya yaz; PR göndermeye çalışma, alma kapalı.

**Uygulama örneği.** Örnek kaynağı oluşturup silin. Aynı adı yeniden kullandığınızda önceki durumun temizlendiğini doğrulayın. Yerel başarıdan gerçek hizmetin kota ve izin davranışını çıkarmayın.

İlgili kaynak — [Cargo.toml](https://github.com/aws/aws-emulator/blob/91f0f5360c5cb9ecd578e122f5ae585c0f6ed45e/Cargo.toml).

## Alternatifler
- **LocalStack** — daha olgun, geniş topluluklu ve IAM'a daha yakın davranan emülatör (ücretli kademeleri var) istiyorsan
- **Moto** — Python testlerinde hafif, kütüphane olarak import edilen sahte AWS istiyorsan
- **fakecloud** — açık kaynak, LocalStack alternatifi hafif emülatör tercih ediyorsan
- **Gerçek AWS sandbox hesabı (ephemeral stack)** — IAM, cross-region ve üretim davranışını birebir test etmen gerekiyorsa
- **AWS'nin kendi test aracı olarak `aws-emulator` + gerçek AWS'yi birlikte kullanmak** — hem hızlı lokalde döngü hem sürüm öncesi gerçek bulut doğrulaması istiyorsan

## Karar özeti
- ✅ **Kullan:** Ücretsiz, hesapsız lokalde/CI'da sık deneme yapmak istiyorsan; kullandığın servislerin sadakat skorları iyiyse; Rust'ta embedded izole testler arıyorsan; lisans kısıtı olmayan, resmî AWS desteği olan bir araç istiyorsan.
- ❌ **Kullanma:** IAM/politika veya güvenlik testi yapacaksan; cross-account/cross-region replikasyon test edeceksen; insan tarafından yazılmış, PR ile düzeltilebilen olgun bir proje arıyorsan; Windows/macOS'ta Docker olmadan çalıştırman gerekiyorsa veya disk/kaynak kısıtın varsa.
