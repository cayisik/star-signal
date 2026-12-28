# owlr — kod ajanlarının değişikliklerini proje haritasında gösteren editör eklentisi

**Repo:** https://github.com/JJordan0C/owlr-ai · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
owlr, Claude Code, Codex ve Gemini’nin okuduğu satırları editörde açar. Her istemden sonra proje haritasında hangi bileşenlerin ve bağlantıların değiştiğini gösterir.

## Kullanım alanları
- Bir arayüz çağrısını HTTP rotasına kadar izlemek.
- Ajanın düzenlemelerini ekipçe izlemek.
- Bir istemin etkilediği tabloları incelemek.

## Avantajlar
- İmleç üzerinde ajanın adı görünür.
- Oynatmayı duraklatabilir veya sonuca atlayabilirsiniz.
- Normal taramalar ve yapısal farklar yerelde hesaplanır.

## Dezavantajlar
- Ajanların olay kancalarını yapılandırmak gerekir.
- Otomatik takip çalıştığınız dosyadan odağı alabilir.
- İsteğe bağlı yapay zekâ taraması sağlayıcıya belge parçaları ve kod yapısı gönderir.
- Yapısal fark, çağrının çalışırken başarılı olduğunu göstermez.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.249** · Fork: **54** · Açık issue/PR: **11** · Son commit: [2026-12-28](https://github.com/JJordan0C/owlr-ai/commit/19db3319d7017390dcb3f02fb950561e2dbc51ee) · Son sürüm: [v0.1.34](https://github.com/JJordan0C/owlr-ai/releases/tag/v0.1.34) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/JJordan0C/owlr-ai)
- Değerlendirme (2026-12-28): aktif, 0.1 serisinde. Ajan güncellemelerinden sonra olay akışını doğrulayın.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Tek bir ajan seçip küçük bir dosya değişikliğini takip edin.
- **Senaryo:** API değişikliği → **Nasıl kullanılır:** Haritadaki istemci bağlantısını kontrol edip ilgili entegrasyon testini çalıştırın.
- **Senaryo:** Özel depo → **Nasıl kullanılır:** Sağlayıcıya gönderilebilecek içeriği inceleyene kadar yerel taramada kalın.

## Alternatifler
- **GitLens** — commit geçmişi ve satır sahipliği için.
- **VS Code Git** — yalnızca dosya farklarını incelemek için.

## Karar özeti
- ✅ **Kullan:** Ajanın okuduğu kodu ve yaptığı yapısal değişiklikleri birlikte görmek istiyorsan.
- ❌ **Kullanma:** Editöre eklenti veya ajana olay kancası kuramıyorsan.
