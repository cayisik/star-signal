# alma — herdr'da koşan kod ajanlarını sohbet gibi gösteren ve kendisi de çok sağlayıcılı ajan olan masaüstü + telefon istemcisi (harness — ajan iskeleti)

**Repo:** https://github.com/yetone/alma · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
Alma, herdr (ajanların pane'lerde koştuğu çalışma zamanı) üzerinde çalışan Claude Code, Codex ve pi gibi kod ajanlarını temiz bir sohbet arayüzüyle gösteren, kimin size ihtiyacı olduğunu öne çıkaran masaüstü (macOS/Windows/Linux) ve telefon (iPhone/Android) istemcisidir. Ayrıca kendi başına tam bir ajan iskeletidir (harness): OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter ve uyumlu her API ile, beceriler (skills), MCP, yerleşik tarayıcı ve yerel bellekle çalışır. Sohbetler kendi makinenizdeki veritabanında durur, anahtarlarınız doğrudan sağlayıcılara gider; telefonla eşleşme uçtan uca şifreli relay (aktarıcı) ya da aynı Wi-Fi üzerinden olur.

## Kullanım alanları
- herdr ajanlarını tek listeden izleme: Claude Code, Codex, pi (ve omp/Antigravity/OpenCode/Grok Build) oturumları katlanmış adımlar ve biçimli kodla sohbet olarak; "sana ihtiyacı var / çalışıyor / bitti" gruplamasıyla
- Telefondan cevaplama: bir ajan soru sorunca push bildirim gelir; masadan ya da iPhone/Android'den cevap yazma, çoktan seçmeli soruyu düğmeyle yanıtlama, komutu onaylama
- Uzak ekran: telefon eşleştirmesiyle bilgisayar ekranını görme ve sürme (Remote Screen — uzaktan ekran)
- Alma'nın kendi ajanı: herdr olmasa da çok sağlayıcılı sohbet, konu ortasında model değiştirme, web arama/getirme, dosya-kabuk araçları, alt ajanlar ve artefakt (belge/grafik) üretimi
- Okunur bellek: sohbetler arası hatırlanan şeyler listede görünür, düzenlenir ya da unutulur; düz metin yerine düzenlenebilir bellek
- Bot odaları: "@name" ile başlayan mesaj yalnızca o botu uyandırır; yavaş botun cevabı da kesilmez (son commit'in konusu)

## Avantajlar
- İki ürün tek uygulama: hem herdr için en iyi GUI istemci iddiası hem de bağımsız, çok sağlayıcılı tam ajan; herdr olmadan da kendi anahtarlarınızla çalışır
- Platform genişliği: masaüstünde macOS, Windows, Linux; telefonda iPhone/iPad (TestFlight) ve Android APK — hepsi ücretsiz ve MIT lisanslı
- Yerel öncelikli gizlilik: konuşmalar makinede, anahtarlar doğrudan sağlayıcıda; telefon bağlantısı relay üzerinden uçtan uca şifreli, aynı Wi-Fi'de doğrudan da bağlanır
- Ajan yönetimi odağı: kimin sizden onay beklediği en üstte, çalışmayanlar sessiz, bitince bildirim; çoklu cevap bekleyen oturumları terminalde ararken kaybolmazsınız
- Düzenlenebilir bellek ve araçlar: beceriler, MCP sunucuları, sürülebilir yerleşik tarayıcı ve Chromium uzantısı ile kendi oturumlu sekmelerinizde çalışma
- Hızlı olgunlaşma: 3 günde 68 katkıcı ve 6.688 yıldız; Electron yan süreci (`alma-server`) Go'ya taşınırken eski Node sunucusu çocuk süreç olarak koşmaya devam ediyor, kesinti yok

## Dezavantajlar
- Çok yeni ve patlamalı: 24 Aralık 2026'da açıldı; 505 açık issue ve 1.046 fork, üç günlük bir repo için destek yükünün büyüklüğünü gösteriyor
- GitHub sürümü (release) yok: `releases/latest` 404 dönüyor, dağıtım alma.now üzerinden; sürümleyen, imza ve güncelleme zinciri repoda görünür değil
- Karmaşık mimari: Go masaüstü + parçalı taşınan Go sunucusu + çocuk Node `alma-server` + vendored/patched Mygo — aynı anda üç sunucu teknolojisi, bakım ve hata ayıklama maliyeti yüksek
- Olgunlaşmamış mobil taraf: iPhone yalnızca TestFlight beta, Android APK; her iki telefon uygulaması da masaüstü bilgisayara eşlemeye bağımlı, bağımsız çalışmıyor
- Bot yönlendirme hataları sürüyor: son commit "@name" odada yanlış botu uyandırma ve yavaş bota müdahale sorununu düzeltiyor (#701) — çok botlu kullanım hâlâ cilâ aşamasında
- Bağımlılık riski: herdr ve model sağlayıcı API'leri değişirse istemci sessizce bozulabilir; kendi anahtarınız yoksa aracın kendisi ücretsiz olsa da model ücreti size kalır

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **6688** · Fork: **1046** · Açık issue: **505** · Son commit: [2026-12-27](https://github.com/yetone/alma/commit/266a82bdf62baf668e0863abf44f1f04ee1030ef) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/yetone/alma)
- Değerlendirme (2026-12-27): **aktif ama çok genç** — 3 günde 68 katkıcı ve 6.688 yıldızla sıra dışı tempo; ama GitHub sürümü yok ve 505 açık issue olgunluğun gerisinde.

## Best practices
- **Senaryo:** Birkaç kod ajanını aynı anda çalıştırma → **Nasıl kullanılır:** Ajanları herdr pane'lerinde başlatın, Alma'da "Needs input" grubunu üstte tutun; soru düğme olarak gelirse açıklamayı okuyup tek tıkla onaylayın, terminale ancak gerekince atlayın
- **Senaryo:** Telefonda onay kuyruğunu ergitme → **Nasıl kullanılır:** Bilgisayarı Alma ile eşleyin (relay şifreli); push gelince telefondan cevaplayın, uzun işlerde Remote Screen ile ekranı sürün — aynı Wi-Fi'deyseniz relay'e hiç çıkmadan doğrudan bağlanın
- **Senaryo:** Bot odasında doğru botu uyandırma → **Nasıl kullanılır:** Mesajı "@name ..." diye başlatın; son düzeltmeyle yalnızca adlandırılan bot uyanır, yavaş bot cevabını bitirir, "Stop" yine anında durdurur
- **Senaryo:** Kendi anahtarlarıyla bağımsız kullanım → **Nasıl kullanılır:** herdr'suz düz sohbet için sağlayıcınızı seçip anahtarı girin, konu ortasında model değiştirin; belleği ilk hafta aktif gözden geçirin (düzenlenebilir/unutulabilir liste)
- **Senaryo:** Kaynaktan derleme → **Nasıl kullanılır:** Go + Node 22 + pnpm 10 gerekir; `pnpm install`, `pnpm build:server`, sonra `desktop-native` içinde `go run .` — sunucu 23001+ portundan çocuk süreç olarak kalkar

## Alternatifler
- **herdr'ün kendi terminali** — pane'leri ham terminalde görmek yeterliyse; sohbet, gruplama ve telefon cevaplama yok
- **Happy / benzer telefon istemcileri** — yalnızca telefondan ajan cevaplama istiyorsan; çok sağlayıcılı kendi ajanı, bellek ve Remote Screen yok
- **Open WebUI / LibreChat gibi genel sohbet arayüzleri** — herdr entegrasyonu gerekmiyorsa; pane'leri sohbete çevirmez, "kim bekliyor" sıralaması yapmaz
- **T3 Code** — ajanları tek panelden izlemek yeterliyse; Alma'nın bot odaları, telefon eşlemesi ve düzenlenebilir belleği yok

## Karar özeti
- ✅ **Kullan:** herdr'da birden çok Claude Code/Codex/pi ajanını aynı anda çalıştırıyor, kimin onayınızı beklediğini tepeden görmek ve telefondan cevaplamak istiyorsan; ayrıca kendi anahtarlarınla çok sağlayıcılı, belleği düzenlenebilir bir ajanın olsun istiyorsan.
- ❌ **Kullanma:** Üç günlük, sürümsüz ve 505 açık issue'lu bir repo'yu kritik akışına sokacaksan; iPhone'da TestFlight dışı kalıcı kurulum şartsa; ya da herdr'suz, kendi ajanına hiç ihtiyaç duymuyorsan (o zaman düz terminal yeter).
