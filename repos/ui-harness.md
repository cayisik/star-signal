# ui-harness — Chrome ve yerel Mac uygulamalarını MCP üzerinden yöneten araç

**Repo:** https://github.com/browser-use/ui-harness · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
ui-harness, ajanın Mac uygulamalarını ve açık Chrome oturumunu kullanmasını sağlayan MCP sunucusudur. Erişilebilirlik bilgisi ve ekran görüntüsüyle düğmeleri bulur. browser-harness'in Go ile yeniden yazılmış devamıdır; Claude Code, Codex ve Cursor gibi araçlara bağlanır.

## Kullanım alanları
- Chrome'daki test formunu doldurmak.
- Web sayfasından Notes'a veri taşımak.
- Kendi Mac uygulamanı kullanıcı gibi denemek.
- Sosyal medya yazısını taslak bırakmak.

## Avantajlar
- **Tarayıcı ve masaüstü birlikte:** iki ayrı araca geçmeden iş sürdürülebiliyor.
- **Giriş yaptığın Chrome'u kullanır:** oturumu yeniden kurman gerekmez.
- **Gerçek klavye girişi:** kısayollar ve güvenli alanlarda da çalışması hedeflenmiş.
- **Açık MCP aracı:** tek ajana bağlı değil ve MIT lisanslı.

## Dezavantajlar
- **Yetkisi çok geniş:** ajan açık hesaplarına, Apple Passwords penceresine ve geçiş anahtarı onayına ulaşabilir.
- **Fareni hareket ettirir:** ajan tıklayınca gerçek imleç de sıçrıyor ([#12](https://github.com/browser-use/ui-harness/issues/12)).
- **Yalnız Mac'te masaüstü desteği var;** yardımcı uygulamayı ayrıca derlemelisin.
- **Tarayıcıda uzaktan hata ayıklama açılır:** iş bitince bağlantı iznini kapat.
- **Sürüm bilgisi yanıltabilir:** `go install` sonrası `--version` yalnız `dev` gösterebiliyor (#20).

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **124** · Fork: **6** · Açık issue/PR: **5** · Son commit: [2026-12-16](https://github.com/browser-use/ui-harness/commit/fcb0b1820c876b264834bea36d5fb8b81c240ece) · Son sürüm: [v0.1.1](https://github.com/browser-use/ui-harness/releases/tag/v0.1.1) (2026-12-16) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/browser-use/ui-harness)
- Değerlendirme (2026-12-30): **durgun** — v0.1.1 yayımlanmış, son değişiklik 16 Aralık 2026'da. Belgeler ve kayıtlar incelendi, ajan Mac'e bağlanmadı.

## Best practices
- **Senaryo:** Güvenli deneme → **Nasıl kullanılır:** Ayrı macOS kullanıcısı ve kişisel hesap bulunmayan Chrome profili aç.
- **Senaryo:** Form testi → **Nasıl kullanılır:** Ajanı gönder düğmesinden önce durdur, bütün alanları kendin oku.
- **Senaryo:** Aynı Mac'te çalışma → **Nasıl kullanılır:** Fare düzeltmesi gelene kadar ajan çalışırken bilgisayarı kullanma.

## Alternatifler
- **Playwright** — Yalnız web sayfasında tekrarlanan ve denetlenebilir test gerekiyorsa.
- **cua** — Ajanı kendi Mac'inden ayrı bir ortamda çalıştırmak istiyorsan.
- **Apple Shortcuts** — Adımları değişmeyen küçük Mac işleri yapacaksan.

## Karar özeti
- ✅ **Kullan:** Ayrı bir Mac hesabında Chrome ve yerel uygulamalar arasında geçen işi izleyerek deneyeceksen.
- ❌ **Kullanma:** Ajanın kişisel hesaplara veya parola penceresine yaklaşmasını kabul etmiyorsan.
