# embody — Ajanlara bulutta gerçek telefon ve test makinesi sağlayan TestMu araçları

**Repo:** https://github.com/LambdaTest/embody · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Embody, yapay zekâ ajanına bulutta kiralık telefon, bilgisayar veya Chrome verir. Ajan ekranı görür, dokunur, yazı yazar ve uygulama kurar; iş bitince cihaz temizlenir. Depo MCP bağlantısını, becerileri ve SDK'yı içerir. Asıl cihaz hizmeti TestMu AI bulutundadır.

İki ayrı yol vardır. Telefon, Linux ve Mac makineleri MCP bağlantısıyla yönetilir. Yalnız web sayfası denenecekse `embody-browser` becerisi, Playwright veya Puppeteer'ı doğrudan bulut Chrome'a bağlar. İki yol aynı kredi ve aynı anda çalışma sınırını paylaşır. Bu yüzden tarayıcı testi açıkken telefon isteğinin beklemesi olağan olabilir.

"Kiralama" bir cihazın belirli süreyle yalnız senin işine ayrılmasıdır. Ajan işi bitirince cihazı bırakmalıdır; bırakmazsa süre ve kredi harcanabilir. Güzel yazılmış bir istem yalnız denenecek ekranı değil, test başarısız olsa bile cihazın kapatılmasını da söyler.

Hesabı olan kişi tarayıcıda OAuth ile giriş yapar. CI gibi tarayıcısız yerde kullanıcı adı ve erişim anahtarı kullanılır. Hesapsız deneme kolay görünse de ajanın senden izin alması gerekir ve süre dolunca aynı koşul sürmeyebilir. Kalıcı test düzeni kurmadan önce fiyat ile eşzamanlı iş sınırını kendi hesabında görmelisin.

## Kullanım alanları
- Mobil uygulamayı gerçek telefonda denemek.
- Web sitesini bulut Chrome'da kontrol etmek.
- iOS Simulator ile iPhone farkını görmek.
- GitHub işini ayrı makinede çalıştırmak.
- Müşterinin bildirdiği hatayı aynı telefon modelinde tekrar denemek.
- GitHub Actions işini bulut makinesinde çalıştırmak.
- Ajanın yaptığı mobil testi canlı ekrandan izlemek.

## Avantajlar
- **Geniş cihaz seçimi:** iPhone, Android, macOS, Linux ve Chrome aynı serviste.
- **Birçok ajana bağlanır:** Claude Code, Codex, Cursor, VS Code ve Gemini CLI için ayar var.
- **İzlenebilir:** canlı ekran, cihaz günlüğü ve video kaydı hata bulmayı kolaylaştırıyor.
- **Hesapsız başlangıç:** izin verince 60 dakika ve 100 kredilik deneme açılabiliyor.
- **Kurulum seçilebiliyor:** `npx @testmuai/embody` bağlantı ve becerileri ekliyor; yalnız beceri istersen `--no-mcp` seçeneği var.
- **Kendi kodundan da çağrılıyor:** TypeScript SDK ile cihaz açma ve kapama işini test programına koyabilirsin; sohbet ajanına bağlı değilsin.
- **Web için kısa yol var:** yalnız sayfa kontrolünde bütün telefonu kiralamadan bulut Chrome kullanılabiliyor.
- **Kaynak kod açık:** beceri, SDK ve kurulum dosyalarını Apache-2.0 altında inceleyebilirsin. Bulut hizmetinin kendisi bu depoda çalıştırılmıyor.

## Dezavantajlar
- **Ücretsiz telefon değişiyor:** README gerçek telefon sayarken açık [PR #54](https://github.com/LambdaTest/embody/pull/54) ücretsiz planda bunların kalmadığını söylüyor; güncel listeyi `lease_get` ile kontrol et.
- **Uygulaman buluta gider:** gizli derleme, hesap ve test verisi dış hizmette işlenir.
- **Canlı görüntü açılmayabilir:** bazı ağlarda WebRTC bağlantısı takılıyor ([#42](https://github.com/LambdaTest/embody/issues/42)).
- **Kredi ortaktır:** Chrome ve cihaz aynı bakiyeyi kullanır, bitince çalışan iş durabilir.
- **Kayıt silinebilir:** kiralama kapanınca makine temizlendiği için dosyaları önceden indir.
- **Hizmete bağımlılık oluşur:** TestMu hesabı, fiyatı veya cihaz listesi değişirse aynı testi başka yere taşımak ek iş ister.
- **Ajan her hatayı aynı biçimde bulmaz:** ekranı yorumlayarak yürüyen bir deneme, yazılmış sabit test kadar tekrarlanabilir olmayabilir.
- **CI anahtarı dikkat ister:** kullanıcı adı ve erişim anahtarı depo dosyasına değil, GitHub gizli değerlerine konmalıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **133** · Fork: **6** · Açık issue/PR: **7** · Son commit: [2026-12-30](https://github.com/LambdaTest/embody/commit/65aef0954b63f1ace0547203ecf220c109aab163) · Son sürüm: [cli-v0.1.6](https://github.com/LambdaTest/embody/releases/tag/cli-v0.1.6) (2026-12-23) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/LambdaTest/embody)
- Değerlendirme (2026-12-30): **etkin** — cli-v0.1.6 yayımlanmış, son değişiklik 30 Aralık 2026'da. Belgeler ve kayıtlar incelendi, cihaz kiralanmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** `lease_get` ile hakkını öğren, ücretsiz Android emülatörde tek ekran görüntüsü al.
- **Senaryo:** Gerçek telefon → **Nasıl kullanılır:** Önce emülatörde hatayı bul, yalnız donanım farkı için telefon kirala.
- **Senaryo:** İş sonu → **Nasıl kullanılır:** Günlük ve kaydı indir, ardından `lease_release` çağrıldığını kontrol et.
- **Senaryo:** Görev metni → **Nasıl kullanılır:** Uygulama sürümünü, başlangıç ekranını, beklenen sonucu ve en fazla süreyi yaz. "Uygulamayı test et" isteği gereksiz kredi harcatabilir.
- **Senaryo:** Hesap ayırma → **Nasıl kullanılır:** Gerçek müşteri yerine test hesabı kullan. SMS veya iki aşamalı girişte ajanın hangi noktada duracağını baştan belirt.
- **Senaryo:** Kanıt → **Nasıl kullanılır:** Ekran görüntüsü, cihaz modeli, sistem sürümü ve ilgili günlük satırını birlikte sakla. Yalnız "çalıştı" cevabını sonuç sayma.
- **Senaryo:** Tekrar → **Nasıl kullanılır:** Ajanın bulduğu hatayı iki kez daha dene. Sürekli çıkıyorsa Appium veya kendi test aracında sabit teste dönüştür.
- **Senaryo:** Harcama → **Nasıl kullanılır:** İlk hafta her kiralamanın süresini ve kalan krediyi yaz. Kopan oturumun cihazı tuttuğunu panelden fark edebilirsin.
- **Senaryo:** Gizli uygulama → **Nasıl kullanılır:** Yayımlanmamış paketi yüklemeden önce şirket iznini ve sağlayıcının silme koşullarını kontrol et.
- **Senaryo:** Cihaz seçimi → **Nasıl kullanılır:** Yazı veya düğme hatasında emülatörle başla. Kamera, bildirim, parmak izi ve gerçek hız gibi konularda telefona geç; hangi sonucun hangi cihazdan geldiğini raporda ayır.
- **Senaryo:** Kayıt gizliliği → **Nasıl kullanılır:** Videoyu herkese açık hata kaydına koymadan önce e-posta, bildirim ve müşteri adı görünüp görünmediğini kontrol et.

## Alternatifler
- **Maestro** — Kendi telefonun veya emülatöründe yazılı mobil testler istiyorsan.
- **Appium** — Kendi cihaz havuzunla geniş otomasyon kuracaksan.
- **BrowserStack** — Ajan odaklı olmayan, yaygın bir bulut cihaz hizmeti arıyorsan.
- **Firebase Test Lab** — Android ve iOS test paketini Google altyapısındaki cihazlarda çalıştırmak istiyorsan.
- **AWS Device Farm** — Cihaz testini var olan AWS düzenine bağlayacaksan.

## Karar özeti
- ✅ **Kullan:** Ajanın elinde bulunmayan cihazlarda uygulama denemesi gerekiyor ve bulut kullanımı uygunsa.
- ❌ **Kullanma:** Derleme dışarı çıkamıyorsa veya ücretsiz gerçek telefonu kesin kabul ediyorsan.
