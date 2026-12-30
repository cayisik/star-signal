# owlr — kod ajanlarının değişikliklerini proje haritasında gösteren editör eklentisi

**Repo:** https://github.com/JJordan0C/owlr-ai · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
owlr, kodlama ajanının editörde ne yaptığını canlı gösteren bir eklentidir. Claude Code, Codex veya Gemini dosya okuyunca ilgili satır açılır, düzenlemeler ajanın adını taşıyan imleçle oynatılır. Ayrıca projedeki bileşen, sayfa, API yolu ve veritabanı ilişkilerini haritaya çizer. Her istekten sonra mimaride neyin değiştiğini inceleyebilirsin.

## Kullanım alanları
- Ajanın hangi dosyaları okuduğunu izlemek.
- Yeni bir API'nin hangi ekrana bağlandığını görmek.
- Her istekten sonra eklenen tablo ve yolları kontrol etmek.
- Yeni ekip üyesine proje yapısını göstermek.
- Ajan komutlarını görünür terminalde çalıştırmak.

## Avantajlar
- **Canlı ve geriye dönük:** düzenlemeyi izleyebilir, durdurabilir veya sonuca geçebilirsin.
- **Harita yerel:** ilk isteğe bağlı yapay zekâ taramasından sonra farklar bilgisayarda hesaplanıyor.
- **Mimari özeti:** "+1 tablo, +3 yol" gibi değişiklikler dosya farkından daha hızlı anlaşılır.
- **Geniş editör desteği:** VS Code, Cursor, Antigravity ve Open VSX editörleri.
- **MIT lisanslı;** yerel bağlantı HMAC ile doğrulanıyor.

## Dezavantajlar
- **Dikkat dağıtabilir:** otomatik takip çalıştığın dosyanın odağını ajana verebilir.
- **Geri alma haritaya yansımayabilir:** Undo sonrası eski ajan değişikliği görünmeye devam edebiliyor ([#100](https://github.com/JJordan0C/owlr-ai/issues/100)).
- **İlk yapay zekâ taraması token harcar** ve seçilmiş belge ile kod yapısını sağlayıcıya gönderir.
- **Kanca kurar:** ajanın komut akışına eklenen ayarları önce incelemelisin.
- **Hareket azaltma seçeneği henüz yok** (#70); uzun canlı yazım bazı kullanıcıları rahatsız edebilir.
- **Harita davranış testi değildir:** API bağlantısı görünse de istek çalışmıyor olabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.243** · Fork: **54** · Açık issue/PR: **8** · Son commit: [2026-12-29](https://github.com/JJordan0C/owlr-ai/commit/3111d85f70b3a594f171d6db249df2aa4683e04e) · Son sürüm: [v0.1.35](https://github.com/JJordan0C/owlr-ai/releases/tag/v0.1.35) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/JJordan0C/owlr-ai)
- Değerlendirme (2026-12-30): **aktif** — 7 Aralık 2026'da açıldı, sık sürüm çıkarıyor. Belgeler ve açık kayıtlar incelendi, eklenti kurulmadı.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Tek ajan seç, küçük bir projede dene ve `owlr status` ile bağlantıyı kontrol et.
- **Senaryo:** Özel kod → **Nasıl kullanılır:** Yapay zekâ taramasını atla veya Review input ekranındaki içeriği okumadan gönderme.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Mimaride değişen kutudan dosya farkına in, sonra ilgili testi çalıştır.
- **Senaryo:** Geri alma → **Nasıl kullanılır:** Undo sonrası projeyi yeniden tara ve haritayı `git diff` ile karşılaştır.

## Alternatifler
- **atlas** — Claude Code değişikliklerini ayrı bir etkileşimli sayfada görmek istiyorsan.
- **GitLens** — Satır sahibi ve commit geçmişi daha önemliyse.
- **VS Code Git görünümü** — Yalnız son farkı okumak yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Ajanın kodu nasıl okuduğunu ve mimariyi nasıl değiştirdiğini editörde izlemek istiyorsan.
- ❌ **Kullanma:** Ajan kancası kuramıyorsan, dikkat dağıtmayan bir editör istiyorsan veya yalnız test sonucuna bakacaksan.
