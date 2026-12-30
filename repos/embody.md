# embody — Ajanlara bulutta gerçek telefon ve test makinesi sağlayan TestMu araçları

**Repo:** https://github.com/LambdaTest/embody · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Embody, yapay zekâ ajanına bulutta kiralık telefon, bilgisayar veya Chrome verir. Ajan ekranı görür, dokunur, yazı yazar ve uygulama kurar; iş bitince cihaz temizlenir. Depo MCP bağlantısını, becerileri ve SDK'yı içerir. Asıl cihaz hizmeti TestMu AI bulutundadır.

## Kullanım alanları
- Mobil uygulamayı gerçek telefonda denemek.
- Web sitesini bulut Chrome'da kontrol etmek.
- iOS Simulator ile iPhone farkını görmek.
- GitHub işini ayrı makinede çalıştırmak.

## Avantajlar
- **Geniş cihaz seçimi:** iPhone, Android, macOS, Linux ve Chrome aynı serviste.
- **Birçok ajana bağlanır:** Claude Code, Codex, Cursor, VS Code ve Gemini CLI için ayar var.
- **İzlenebilir:** canlı ekran, cihaz günlüğü ve video kaydı hata bulmayı kolaylaştırıyor.
- **Hesapsız başlangıç:** izin verince 60 dakika ve 100 kredilik deneme açılabiliyor.

## Dezavantajlar
- **Ücretsiz telefon değişiyor:** README gerçek telefon sayarken açık [PR #54](https://github.com/LambdaTest/embody/pull/54) ücretsiz planda bunların kalmadığını söylüyor; güncel listeyi `lease_get` ile kontrol et.
- **Uygulaman buluta gider:** gizli derleme, hesap ve test verisi dış hizmette işlenir.
- **Canlı görüntü açılmayabilir:** bazı ağlarda WebRTC bağlantısı takılıyor ([#42](https://github.com/LambdaTest/embody/issues/42)).
- **Kredi ortaktır:** Chrome ve cihaz aynı bakiyeyi kullanır, bitince çalışan iş durabilir.
- **Kayıt silinebilir:** kiralama kapanınca makine temizlendiği için dosyaları önceden indir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **133** · Fork: **6** · Açık issue/PR: **7** · Son commit: [2026-12-30](https://github.com/LambdaTest/embody/commit/65aef0954b63f1ace0547203ecf220c109aab163) · Son sürüm: [cli-v0.1.6](https://github.com/LambdaTest/embody/releases/tag/cli-v0.1.6) (2026-12-23) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/LambdaTest/embody)
- Değerlendirme (2026-12-30): **etkin** — cli-v0.1.6 yayımlanmış, son değişiklik 30 Aralık 2026'da. Belgeler ve kayıtlar incelendi, cihaz kiralanmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** `lease_get` ile hakkını öğren, ücretsiz Android emülatörde tek ekran görüntüsü al.
- **Senaryo:** Gerçek telefon → **Nasıl kullanılır:** Önce emülatörde hatayı bul, yalnız donanım farkı için telefon kirala.
- **Senaryo:** İş sonu → **Nasıl kullanılır:** Günlük ve kaydı indir, ardından `lease_release` çağrıldığını kontrol et.

## Alternatifler
- **Maestro** — Kendi telefonun veya emülatöründe yazılı mobil testler istiyorsan.
- **Appium** — Kendi cihaz havuzunla geniş otomasyon kuracaksan.
- **BrowserStack** — Ajan odaklı olmayan, yaygın bir bulut cihaz hizmeti arıyorsan.

## Karar özeti
- ✅ **Kullan:** Ajanın elinde bulunmayan cihazlarda uygulama denemesi gerekiyor ve bulut kullanımı uygunsa.
- ❌ **Kullanma:** Derleme dışarı çıkamıyorsa veya ücretsiz gerçek telefonu kesin kabul ediyorsan.
