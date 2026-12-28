# VoxAuth — Giriş ve işlem isteklerini eşleştirilmiş cihazda onaylama aracı

**Repo:** https://github.com/Falknat/VoxAuth · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
VoxAuth sitenizden gelen işlem ayrıntılarını telefonda veya masaüstünde gösterir. Kullanıcı isteği kabul eder ya da reddeder. Uygulama yanıtı cihaz anahtarıyla imzalar.

## Kullanım alanları
- Yeni bir tarayıcıdan girişi onaylatmak.
- Ödeme tutarını kullanıcıya tekrar göstermek.
- Hesap ayarlarında önemli bir değişikliği doğrulatmak.

## Avantajlar
- QR koduyla birden fazla proje eşleştirilebilir.
- Her proje yanıt öncesi biyometrik doğrulama isteyebilir.
- Basit modda sitenizdeki tek uç nokta ayrı VoxAuth sunucusu ihtiyacını kaldırır.

## Dezavantajlar
- Basit modda kayıtların saklanması size aittir.
- Cihaz kaybı için bağımsız bir kurtarma süreci planlamanız gerekir.
- Ayrıntılı API referansı Rusça.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **344** · Fork: **8** · Açık issue/PR: **0** · Son commit: [2026-12-17](https://github.com/Falknat/VoxAuth/commit/f33a7fee3a3bede3ce05a864877b6eecaeec5716) · Son sürüm: [v0.1](https://github.com/Falknat/VoxAuth/releases/tag/v0.1) (2026-12-11) · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/Falknat/VoxAuth)
- Değerlendirme (2026-12-28): İlk sürüm v0.1 aşamasında. Açık kayıt bulunmaması güvenlik denetimi anlamına gelmez.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Yerleşik test projesinde hem kabul hem ret yanıtını deneyin.
- **Senaryo:** Ödeme → **Nasıl kullanılır:** Onay ekranında tutar, para birimi ve alıcıyı birlikte gösterin.

## Alternatifler
- **WebAuthn** — tarayıcı üzerinden geçiş anahtarıyla oturum açmak için.
- **TOTP** — çevrimdışı tek kullanımlık kod üretmek için.

## Karar özeti
- ✅ **Kullan:** İşlem ayrıntılarını ikinci cihazda gösteren bir pilot hazırlıyorsan.
- ❌ **Kullanma:** Yalnızca standart tarayıcı desteğiyle çalışan bir giriş yöntemi arıyorsan.
