# ui-harness — Chrome ve yerel Mac uygulamalarını MCP üzerinden yöneten araç

**Repo:** https://github.com/browser-use/ui-harness · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
ui-harness, ajanın Mac uygulamalarını ve açık Chrome oturumunu kullanmasını sağlayan MCP sunucusudur. Erişilebilirlik bilgisi ve ekran görüntüsüyle düğmeleri bulur. browser-harness'in Go ile yeniden yazılmış devamıdır; Claude Code, Codex ve Cursor gibi araçlara bağlanır.

Chrome tarafında araç, tarayıcının hata ayıklama bağlantısını kullanır; sekmeyi, sayfa yazısını ve ekranı okuyabilir. Mac uygulamalarında ise ayrı derlenen "UI Harness Mac Tools" programı devreye girer. Bu programa Erişilebilirlik ve Ekran Kaydı izni verilir. Bu iki izin, ajanın yalnız seçtiğin pencereyi değil, ekranda bulunan başka bilgileri de görebilmesi anlamına gelebilir.

Bir işte ikisini birleştirebilirsin. Örneğin ajan Chrome'da taslak açar, Mac'in emoji penceresinden seçim yapar ve yazıyı göndermeden bırakır. Gücü buradan gelir. Riski de buradadır: yanlış pencereye geçen klavye girişi gerçek bir uygulamada işlem yapabilir.

browser-harness yalnız tarayıcıyı kapsıyordu; bu sürüm masaüstünü de ekliyor. Belgedeki örneklerden biri X taslağını tuş tuş yazdırıyor, emoji penceresini açtırıyor ve özellikle paylaşmamasını istiyor. İyi bir istem de böyle hem yapılacak hem yapılmayacak işi söyler. "Taslağı hazırla" cümlesi, ajanın nerede durması gerektiğini tek başına yeterince anlatmayabilir.

## Kullanım alanları
- Chrome'daki test formunu doldurmak.
- Web sayfasından Notes'a veri taşımak.
- Kendi Mac uygulamanı kullanıcı gibi denemek.
- Sosyal medya yazısını taslak bırakmak.
- Yayın öncesi panelde video düğmelerini ve konsol hatasını denemek.
- Yazıyı tuş tuş girerek editörün davranışını sınamak.
- Uzaktaki Mac Mini'de arayüz isteyen işi yürütmek.

## Avantajlar
- **Tarayıcı ve masaüstü birlikte:** iki ayrı araca geçmeden iş sürdürülebiliyor.
- **Giriş yaptığın Chrome'u kullanır:** oturumu yeniden kurman gerekmez.
- **Gerçek klavye girişi:** kısayollar ve güvenli alanlarda da çalışması hedeflenmiş.
- **Açık MCP aracı:** tek ajana bağlı değil ve MIT lisanslı.
- **Arka sekme okunabiliyor:** belgeye göre başka sekmeyi öne getirmeden sayfa bilgisi veya ekran görüntüsü alınabiliyor.
- **Parola modele verilmek zorunda değil:** yerel küçük istemci parolayı gizli yapıştırma olarak sağlayabiliyor. Yine de giriş yapılan ekran ajanın erişiminde kalıyor.
- **Site notları hazır:** depoda belirli sitelere ait gezinme dosyaları bulunuyor; ajan her düğmeyi baştan aramak zorunda kalmayabiliyor.
- **Eksik izinler ayrıca sorgulanıyor:** `computer_permissions` ile Mac tarafının hazır olup olmadığı işe başlamadan görülebiliyor.

## Dezavantajlar
- **Yetkisi çok geniş:** ajan açık hesaplarına, Apple Passwords penceresine ve geçiş anahtarı onayına ulaşabilir.
- **Fareni hareket ettirir:** ajan tıklayınca gerçek imleç de sıçrıyor ([#12](https://github.com/browser-use/ui-harness/issues/12)).
- **Yalnız Mac'te masaüstü desteği var;** yardımcı uygulamayı ayrıca derlemelisin.
- **Tarayıcıda uzaktan hata ayıklama açılır:** iş bitince bağlantı iznini kapat.
- **Sürüm bilgisi yanıltabilir:** `go install` sonrası `--version` yalnız `dev` gösterebiliyor (#20).
- **Site notu eskiyebilir:** hazır gezinme dosyası bugünkü ödeme veya giriş ekranıyla uyuşmayabilir; ajanın eski düğmeye benzeyen yere basması mümkün.
- **Kurulum çok parçalı:** Go programı, MCP ayarı, beceri dosyası, Mac yardımcısı ve Chrome izni ayrı ayrı hazır olmalı.
- **Sayfadaki yazı ajanı yönlendirebilir:** kötü niyetli bir site, kullanıcı isteği gibi görünen komut koyarsa açık hesaplar tehlikeye girebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **124** · Fork: **6** · Açık issue/PR: **5** · Son commit: [2026-12-16](https://github.com/browser-use/ui-harness/commit/fcb0b1820c876b264834bea36d5fb8b81c240ece) · Son sürüm: [v0.1.1](https://github.com/browser-use/ui-harness/releases/tag/v0.1.1) (2026-12-16) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/browser-use/ui-harness)
- Değerlendirme (2026-12-30): **durgun** — v0.1.1 yayımlanmış, son değişiklik 16 Aralık 2026'da. Belgeler ve kayıtlar incelendi, ajan Mac'e bağlanmadı.

## Best practices
- **Senaryo:** Güvenli deneme → **Nasıl kullanılır:** Ayrı macOS kullanıcısı ve kişisel hesap bulunmayan Chrome profili aç.
- **Senaryo:** Form testi → **Nasıl kullanılır:** Ajanı gönder düğmesinden önce durdur, bütün alanları kendin oku.
- **Senaryo:** Aynı Mac'te çalışma → **Nasıl kullanılır:** Fare düzeltmesi gelene kadar ajan çalışırken bilgisayarı kullanma.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Önce yalnız Chrome bağlantısını kur ve `browser_page_info` ile dene. Masaüstü gerekmiyorsa Mac yardımcı programına izin verme.
- **Senaryo:** İzin denetimi → **Nasıl kullanılır:** `computer_permissions` sonucunu oku, sonra boş TextEdit belgesinde tek sözcük yazdır. Parola uygulamasını ilk deneme yapma.
- **Senaryo:** Açık talimat → **Nasıl kullanılır:** Ajana hangi site ve uygulamada kalacağını, neyi göndermeyeceğini ve ne zaman duracağını yaz.
- **Senaryo:** Hesap ayırma → **Nasıl kullanılır:** Banka, posta ve yönetici oturumlarını ayrı profilde kapalı tut. Açık bir sekme ajanın görev dışı kaynağı olabilir.
- **Senaryo:** Tekrarlanan iş → **Nasıl kullanılır:** Başarılı akışı Playwright testine çevir. Her gün aynı işi ekrana baktırarak yapmak daha pahalı ve değişken olabilir.
- **Senaryo:** Kapatma → **Nasıl kullanılır:** İş sonunda Chrome uzaktan hata ayıklama iznini kaldır, yardımcı programı kapat ve Mac izinlerini gözden geçir.
- **Senaryo:** Sekme düzeni → **Nasıl kullanılır:** Göreve `task` gibi ad verilen ayrı sekme açtır. Ajanın o sekmede kalmasını iste; senin okuduğun veya form doldurduğun sayfayı kullanmasın.
- **Senaryo:** Sürüm notu → **Nasıl kullanılır:** `--version` yalnız `dev` gösteriyorsa kurduğun tarihi ve depo sürümünü ayrıca yaz. Yeni hata çıktığında eski çalışan kurulumu bulman kolaylaşır.
- **Senaryo:** Yardımcı program → **Nasıl kullanılır:** `desktop/macos/build.sh` içeriğini oku, sonra derle. İzin listesinde görünen adın gerçekten kendi derlediğin uygulama olduğunu kontrol et.

## Alternatifler

- **[DeskDive](https://star-signal.winternai.workers.dev/repos/DeskDive/)** — Yapay zekâ ajanlarına ekran, fare ve klavye erişimi sağlayan Rust aracı.
- **[playwright-cli](https://star-signal.winternai.workers.dev/repos/playwright-cli/)** — kodlama ajanları için Playwright tarayıcı kontrol CLI’si.
- **[playwright-mcp](https://star-signal.winternai.workers.dev/repos/playwright-mcp/)** — MCP üzerinden Playwright tarayıcı otomasyonu.

## Karar özeti
- ✅ **Kullan:** Ayrı bir Mac hesabında Chrome ve yerel uygulamalar arasında geçen işi izleyerek deneyeceksen.
- ❌ **Kullanma:** Ajanın kişisel hesaplara veya parola penceresine yaklaşmasını kabul etmiyorsan.
