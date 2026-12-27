# Notype — Mac’te konuşmayı düzenleyip etkin metin alanına yazan dikte uygulaması

**Repo:** https://github.com/nishant-Tiwari24/notype · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Mac’te Fn tuşunu basılı tutup konuşun. Notype kaydı seçtiğiniz sağlayıcıya iletir, dolgu sözcüklerini temizleyip noktalama ekler ve tuşu bıraktığınızda metni uygulamaya aktarır.

## Kullanım alanları
- Editörden ayrılmadan kod inceleme yorumu yazmak.
- Toplantı sonrasında akılda kalanları not etmek.
- Uzun bir e-posta yanıtını taslak olarak hazırlamak.

## Avantajlar
- Kendi API anahtarınızı kullanır ve Mac’te Anahtar Zinciri’nde saklar.
- Groq dışında OpenAI uyumlu sunucuları da seçebilirsiniz.
- İsteğe bağlı ayar, metni dikteye başladığınız alana geri gönderir.

## Dezavantajlar
- Varsayılan Groq yapılandırmasında ses cihazdan çıkar.
- Sağlayıcı ücretleri ve kotaları geçerli olabilir.
- Wayland’da bazı alanlara elle yapıştırmanız gerekir.
- Otomatik düzeltme özel adları ve kod terimlerini değiştirebilir.

## Repo sağlığı
- Son commit: [2026-12-24](https://github.com/nishant-Tiwari24/notype/commit/5ac90ef458c105434fc095495639dadf677d42d1) · Yıldız: **393** · Fork: 45 · Açık issue/PR: 3 · Son sürüm: [windows-preview-2026-12-22](https://github.com/nishant-Tiwari24/notype/releases/tag/windows-preview-2026-12-22) (2026-12-22, ön sürüm)
- Değerlendirme (2026-12-27): aktif. Windows paketi ön sürüm aşamasında.

## Best practices
- **Senaryo:** Alan değiştirme → **Nasıl kullanılır:** Insert into the original field ayarını açıp iki boş taslakla deneyin.
- **Senaryo:** Gizli notlar → **Nasıl kullanılır:** Ses tanıma ve metin düzenleme için yerel hizmetleri doğrulayıp ağ kapalıyken örnek deneyin.
- **Senaryo:** Teknik yorum → **Nasıl kullanılır:** Göndermeden önce değişken adlarını kaynak kodla karşılaştırın.

## Alternatifler
- **macOS Dikte** — ayrı bir sağlayıcı ayarlamak istemiyorsanız.
- **MacWhisper** — kayıtlı ses dosyalarını çözmek için.

## Karar özeti
- ✅ **Kullan:** Mac’te farklı uygulamalara dikte etmek ve sağlayıcıyı seçmek istiyorsan.
- ❌ **Kullanma:** Kurulumdan itibaren çevrimdışı çalışma veya kelimesi kelimesine kayıt gerekiyorsa.
