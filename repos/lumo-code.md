# lumo-code — Terminalde veri maskeleme ve değişiklik inceleme sunan kod ajanı

**Repo:** https://github.com/ProtonLumo/lumo-code · **Dil:** Rust · **Lisans:** GPL-3.0

## Ne işe yarar?
Lumo Code, Proton'un gizlilik odaklı terminal kodlama ajanıdır. Dosyaları okur, düzenler ve komut çalıştırır; riskli işlemden önce sorar. Lumo ile isteği çıkarım sunucusuna kadar şifrelediğini ve sunucuda günlük tutmadığını bildiriyor. Kişisel bilgileri maskeleme, değişiklikleri satır satır inceleme ve imzalı oturum kaydı özellikleri var.

## Kullanım alanları
- Kod değişikliğini terminalde inceleyerek yaptırmak.
- E-posta ve anahtarları istekten önce maskelemek.
- Oturum kaydının değişmediğini kontrol etmek.
- OpenAI uyumlu veya yerel modelle çalışmak.

## Avantajlar
- **Gizlilik düşünülmüş:** Lumo yolu şifreli, maskeleme ayrıca açılabiliyor.
- **Net değişiklik görünümü:** Ctrl+R bütün oturum farkını gösterir.
- **Dizin sınırı:** ajan başlatıldığı proje içinde çalışmak üzere sınırlandırılıyor.
- **Üç işletim sistemi** için paket ve GPL-3.0 kaynak bulunuyor.

## Dezavantajlar
- **Henüz kaynaktan derlenemiyor:** Proton'un kapalı iç paketleri gerektiğinden kod bütünüyle bağımsız doğrulanamıyor.
- **Dağıtım imzası sorunu bildirilmiş:** bazı sürümlerde imzalı liste bulunmayınca kurulum yalnız sağlama toplamına düşüyor ([#16](https://github.com/ProtonLumo/lumo-code/issues/16)).
- **Kurulum hatası kaydı açık:** Windows'ta 404 bildirildi ([#20](https://github.com/ProtonLumo/lumo-code/issues/20)); bugün yalnız kurulum betiğinin adresi yanıt verdi, paket indirilmedi.
- **Claude anahtarı sorunlu olabilir:** API hatası için açık kayıt var (#21).
- **Maskeleme her sırrı yakalamaz;** başka model seçince Proton'un sunucu koşulları geçmez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **309** · Fork: **23** · Açık issue/PR: **13** · Son commit: [2026-12-15](https://github.com/ProtonLumo/lumo-code/commit/ad85b8c867f985b957845558e43a86e49087967b) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/ProtonLumo/lumo-code)
- Değerlendirme (2026-12-30): **ana dal durgun** — 10 Aralık 2026'da açıldı, son değişiklik 15 Aralık. GitHub sürümü yok, paketler Proton'dan geliyor. Belgeler ve kayıtlar incelendi, ajan kurulmadı.

## Best practices
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** `/privacy on` ile sahte kişisel veri içeren deneme yap; maskelenmeyen özel terimleri ekle.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Paket ve sürüm bilgisini Proton'un güvenlik sayfasıyla karşılaştır, imza eksikse önemli sistemde bekle.
- **Senaryo:** Kod inceleme → **Nasıl kullanılır:** Ctrl+R farkını okuyup testi çalıştır; imzalı günlüğün yalnız kaydı doğruladığını unutma.

## Alternatifler
- **fcode** — Kaynağı derlenebilir yerel model aracı istiyorsan.
- **Aider** — Git odaklı ve daha yerleşik ajan arıyorsan.
- **Continue** — Yardımı kod düzenleyicinin içinde kullanacaksan.

## Karar özeti
- ✅ **Kullan:** Proton hesabınla çalışıyor, maskeleme ve ayrıntılı değişiklik incelemesini önemsiyorsan.
- ❌ **Kullanma:** Tam çevrimdışı kullanım, kaynaktan doğrulama veya sorunsuz Claude API desteği gerekiyorsa.
