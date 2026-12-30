# VoxAuth — Giriş ve işlem isteklerini eşleştirilmiş cihazda onaylama aracı

**Repo:** https://github.com/Falknat/VoxAuth · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
VoxAuth, sitendeki önemli işlemi kullanıcının telefonunda veya bilgisayarında onaylatır. Kod yazdırmak yerine başlık, IP, ülke veya ödeme tutarını gösterir; kullanıcı izin verir ya da reddeder. Yanıt cihazın anahtarıyla imzalanır. Giriş, ödeme, ayar değişikliği, SSH ve proxy erişimi için kullanılabilir. Sunucuyu kendin çalıştırırsın.

## Kullanım alanları
- Yeni cihazdan girişte ikinci onay istemek.
- Ödeme alıcısını ve tutarını yeniden göstermek.
- Yönetici ayarını telefondan doğrulatmak.
- SSH girişini kullanıcı onayına bağlamak.

## Avantajlar
- **Ne onaylandığı görünür:** kullanıcı yalnız altı haneli kod görmez.
- **İmzalı yanıt:** hangi eşleşmiş cihazın karar verdiği sonradan kontrol edilebilir.
- **Çok platform:** Android, iOS, Windows, macOS ve Linux uygulaması var.
- **Dış SMS hizmeti yok;** kendi sunucun kullanılıyor, lisans MIT.

## Dezavantajlar
- **Çok yeni güvenlik yazılımı:** 0.1 sürümünde; README'de bağımsız güvenlik denetimi görülmedi.
- **Standart geçiş anahtarı değildir:** tarayıcının site adresini doğrulayan WebAuthn korumasını kendiliğinden vermez.
- **Yanlış onay hâlâ mümkün:** kullanıcı gelen isteği okumadan kabul edebilir; tekrarlanan istekleri sınırlamalısın.
- **Kurtarma planı sende:** telefon kaybı, yedek ve yönetici erişimi önceden çözülmeli.
- **Ayrıntılı API belgesi Rusça;** örnek komuttaki sertifika denetimini kapatan `-k` seçeneğini üretimde kullanma.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **343** · Fork: **8** · Açık issue/PR: **0** · Son commit: [2026-12-17](https://github.com/Falknat/VoxAuth/commit/f33a7fee3a3bede3ce05a864877b6eecaeec5716) · Son sürüm: [v0.1](https://github.com/Falknat/VoxAuth/releases/tag/v0.1) (2026-12-11) · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/Falknat/VoxAuth)
- Değerlendirme (2026-12-30): **erken aşama** — 11 Aralık 2026'da açıldı, son değişiklik 17 Aralık. Belgeler incelendi, güvenlik testi yapılmadı.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Düşük riskli bir işlemde kabul, ret, zaman aşımı ve kayıp cihaz yollarını dene.
- **Senaryo:** Ödeme → **Nasıl kullanılır:** Tutar, para birimi, alıcı ve benzersiz işlem numarasını imzalanan isteğe bağla.
- **Senaryo:** Giriş → **Nasıl kullanılır:** Hesap başına istek sınırı koy, yedek kod ver ve kullanıcıya beklenmeyen isteği bildir.

## Alternatifler
- **WebAuthn / passkey** — Web girişinde oltalamaya dirençli standart çözüm istiyorsan.
- **TOTP** — Çevrimdışı ve yaygın ikinci adım yetiyorsa.
- **Duo** — Kurumsal destek, yönetim ve denetim gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** İşlem ayrıntısını ikinci cihazda gösteren bir pilotu güvenlik ekibinle değerlendirebiliyorsan.
- ❌ **Kullanma:** Bugün banka düzeyinde koruma, standart uyumluluk veya hazır kurtarma ve destek süreci gerekiyorsa.
