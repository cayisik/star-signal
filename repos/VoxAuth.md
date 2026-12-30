# VoxAuth — Giriş ve işlem isteklerini eşleştirilmiş cihazda onaylama aracı

**Repo:** https://github.com/Falknat/VoxAuth · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
VoxAuth, sitendeki önemli işlemi kullanıcının telefonunda veya bilgisayarında onaylatır. Kod yazdırmak yerine başlık, IP, ülke veya ödeme tutarını gösterir; kullanıcı izin verir ya da reddeder. Yanıt cihazın anahtarıyla imzalanır. Giriş, ödeme, ayar değişikliği, SSH ve proxy erişimi için kullanılabilir. Sunucuyu kendin çalıştırırsın.

Akış basittir: sitende yeni cihazdan ödeme istenir, sunucun hesabın sahibine soru gönderir ve kullanıcı ayrıntıyı telefonda görür. Yanıt gelen düğme ve cihaz anahtarıyla imzalanır. Uygulamanın yalnız "evet" döndüğüne güvenmeyip imzayı, işlem numarasını, tutarı ve süreyi kendi sunucunda tekrar kontrol etmelisin.

Bu yapı girişten sonra gelen riskli ayarlarda da kullanılabilir. Örneğin yöneticinin iki adımlı doğrulamasını değiştirmesi ayrı onay isteyebilir. Yine de cihaz çalınırsa, eşleşme kaybolursa veya kullanıcı baskı altında kabul ederse ne yapacağını önceden belirlemek gerekir.

## Kullanım alanları
- Yeni cihazdan girişte ikinci onay istemek.
- Ödeme alıcısını ve tutarını yeniden göstermek.
- Yönetici ayarını telefondan doğrulatmak.
- SSH girişini kullanıcı onayına bağlamak.
- Yeni IP adresinden SSH kapısını açmadan önce kullanıcıyı uyarmak.
- Önemli bir müşteri kaydını silmeden yönetici onayı almak.
- Yazılı kod kullanmadan bilinen cihazla ayar değişikliğini doğrulamak.

## Avantajlar
- **Ne onaylandığı görünür:** kullanıcı yalnız altı haneli kod görmez.
- **İmzalı yanıt:** hangi eşleşmiş cihazın karar verdiği sonradan kontrol edilebilir.
- **Çok platform:** Android, iOS, Windows, macOS ve Linux uygulaması var.
- **Dış SMS hizmeti yok;** kendi sunucun kullanılıyor, lisans MIT.
- **Farklı düğmeler gösterebiliyor:** yalnız izin ve red değil, işe uygun üç açık seçenek verilebiliyor. Kullanıcıdan belirsiz bir ekrana güvenmesi beklenmiyor.
- **Bağlı kayıtlar izlenebiliyor:** izin verilen IP veya proxy erişimi uygulamada zaman sayacıyla görülebiliyor; süresini uzatma ve iptal etme yolu var.
- **Test projesi ağa çıkmıyor:** `vauth1:demo` ile eşleşme, imzalı yanıt ve reddetme akışını kendi siten hazır değilken deneyebilirsin.
- **Cihaz anahtarı ayrı:** uygulama özel anahtarı işletim sisteminin korumalı bölümünde saklamayı hedefliyor; site yalnız doğrulama bilgisini görüyor.
- **Uygulama tek yerde değil:** telefon ve üç büyük masaüstü sistemi destekleniyor; kullanıcı işi yalnız SMS alan bir telefona bağlamak zorunda kalmıyor.

## Dezavantajlar
- **Çok yeni güvenlik yazılımı:** 0.1 sürümünde; README'de bağımsız güvenlik denetimi görülmedi.
- **Standart geçiş anahtarı değildir:** tarayıcının site adresini doğrulayan WebAuthn korumasını kendiliğinden vermez.
- **Yanlış onay hâlâ mümkün:** kullanıcı gelen isteği okumadan kabul edebilir; tekrarlanan istekleri sınırlamalısın.
- **Kurtarma planı sende:** telefon kaybı, yedek ve yönetici erişimi önceden çözülmeli.
- **Ayrıntılı API belgesi Rusça;** örnek komuttaki sertifika denetimini kapatan `-k` seçeneğini üretimde kullanma.
- **Adres doğrulaması eksik kalabilir:** kullanıcı onay ekranında "banka" yazısını görse bile sunucunun hangi siteyi kontrol ettiğini kendisi denetleyemez. Oltalama riskini bitmiş sayma.
- **Onay yorgunluğu gerçek sorundur:** çok sayıda işlem için aynı titreşimi gönderirsen kullanıcı okumadan geçebilir. Yalnız yüksek etkili adımlarda kullan.
- **Çevrimdışı cihaz bütün akışı kesebilir:** telefon kapalıysa sunucu ne kadar bekleyecek, kullanıcı başka nasıl doğrulanacak sorusunu önceden çözmelisin.
- **Uygulamanın kendi güvenliği ayrı inceleme ister:** Kodun açık olması imza saklama ve eşleşmenin kusursuz olduğunu kanıtlamaz.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **343** · Fork: **8** · Açık issue/PR: **0** · Son commit: [2026-12-17](https://github.com/Falknat/VoxAuth/commit/f33a7fee3a3bede3ce05a864877b6eecaeec5716) · Son sürüm: [v0.1](https://github.com/Falknat/VoxAuth/releases/tag/v0.1) (2026-12-11) · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/Falknat/VoxAuth)
- Değerlendirme (2026-12-30): **erken aşama** — 11 Aralık 2026'da açıldı, son değişiklik 17 Aralık. Belgeler incelendi, güvenlik testi yapılmadı.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Düşük riskli bir işlemde kabul, ret, zaman aşımı ve kayıp cihaz yollarını dene.
- **Senaryo:** Ödeme → **Nasıl kullanılır:** Tutar, para birimi, alıcı ve benzersiz işlem numarasını imzalanan isteğe bağla.
- **Senaryo:** Giriş → **Nasıl kullanılır:** Hesap başına istek sınırı koy, yedek kod ver ve kullanıcıya beklenmeyen isteği bildir.
- **Senaryo:** Örnek proje → **Nasıl kullanılır:** Demo ile kabul, ret, süresi geçme ve tekrar gönderilen isteği ayrı dene. Her sonucun sunucuda benzersiz kaydı olduğundan emin ol.
- **Senaryo:** İmza denetimi → **Nasıl kullanılır:** Yalnız `button: allow` alanını okuma. Kullanıcı, cihaz, istek numarası, tutar, geçerlilik süresi ve anahtar imzasını sunucuda eşleştir.
- **Senaryo:** Ödeme → **Nasıl kullanılır:** Alıcıyı, para birimini ve son dört haneyi göster. Miktar onaydan sonra değişirse eski imzayı reddet, yeni istek oluştur.
- **Senaryo:** Kayıp telefon → **Nasıl kullanılır:** İki yedek kurtarma yolu ve desteğe başvuru sırası yaz. Yardım masası, telefonla gelen her "bana yeni cihaz bağla" isteğini kabul etmemeli.
- **Senaryo:** İstek sınırı → **Nasıl kullanılır:** Aynı kullanıcıya dakikada en fazla birkaç istek gönder. Her yeni denemede uyarı yağdırmak yanlış onay ihtimalini yükseltir.
- **Senaryo:** Güvenlik pilotu → **Nasıl kullanılır:** Bağımsız güvenlik uzmanına eşleştirme, imza ve silinen cihaz davranışını incelet. Canlı parayla başlamadan önce küçük kullanıcı grubuyla dene.

## Alternatifler
- **WebAuthn / passkey** — Web girişinde oltalamaya dirençli standart çözüm istiyorsan.
- **TOTP** — Çevrimdışı ve yaygın ikinci adım yetiyorsa.
- **Duo** — Kurumsal destek, yönetim ve denetim gerekiyorsa.
- **YubiKey** — Fiziksel anahtarla yaygın ve oltalamaya daha dirençli giriş istiyorsan.
- **Authelia** — Kendi sunucunda uygulama girişlerini merkezi ikinci adımla korumak yeterliyse.

## Karar özeti
- ✅ **Kullan:** İşlem ayrıntısını ikinci cihazda gösteren bir pilotu güvenlik ekibinle değerlendirebiliyorsan.
- ❌ **Kullanma:** Bugün banka düzeyinde koruma, standart uyumluluk veya hazır kurtarma ve destek süreci gerekiyorsa.
