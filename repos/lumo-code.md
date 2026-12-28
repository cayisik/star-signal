# lumo-code — Terminalde veri maskeleme ve değişiklik inceleme sunan kod ajanı

**Repo:** https://github.com/ProtonLumo/lumo-code · **Dil:** Rust · **Lisans:** GPL-3.0

## Ne işe yarar?
Lumo Code dosyaları okur, düzenler ve komut çalıştırır. Riskli işlemler için onay ister ve oturumdaki değişiklikleri tek görünümde toplar.

## Kullanım alanları
- Hata inceleme
- Kod düzenleme
- Satır bazında geri bildirim
- Oturum kaydını doğrulama

## Avantajlar
- Özel terimleri maskeleyebilir.
- Ctrl+R ile farkları gösterir.
- İmzalı işlem kaydı tutar.
- Ollama gibi alternatif sağlayıcıları destekler.

## Dezavantajlar
- Lumo kullanımında istekler uzak sunucuda işlenir.
- Maskeleme her sırrı tanımayabilir.
- Diğer sağlayıcıların veri koşulları farklıdır.
- MCP bağlantıları ek erişim yetkileri gerektirebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **305** · Fork: **23** · Açık issue/PR: **13** · Son commit: [2026-12-15](https://github.com/ProtonLumo/lumo-code/commit/ad85b8c867f985b957845558e43a86e49087967b) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/ProtonLumo/lumo-code)
- Değerlendirme (2026-12-28): Yakın tarihli commit var, GitHub sürümü yayımlanmamış.

## Best practices
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Örnek verilerle `/privacy on` ayarını sınayın.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Ctrl+R ile beklenmeyen dosyaları kontrol edin.
- **Senaryo:** Denetim → **Nasıl kullanılır:** `lumo verify` ile kaydı doğrulayın, kod için ayrıca test çalıştırın.

## Alternatifler
- Aider — Git odaklı düzenleme için
- Continue — IDE içinde yardım için

## Karar özeti
- ✅ **Kullan:** Terminalde ajan değişikliklerini satır satır incelemek istiyorsanız.
- ❌ **Kullanma:** Lumo bulutunu kullanırken tüm işlemlerin çevrimdışı kalmasını bekliyorsanız.
