# DroidPod — yedek Android telefonu uzaktan erişilebilen bir MCP sunucusuna dönüştüren uygulama

**Repo:** https://github.com/HyunSeob/droidpod · **Dil:** Java · **Lisans:** MIT

## Ne işe yarar?
DroidPod, uyumlu bir ajanın telefondaki uygulamaları açmasına ve ekranı okumasına olanak verir. Eşleşmiş istemciler bildirimlere yanıt da verebilir.

## Kullanım alanları
- Test cihazında uygulama ekranlarını incelemek.
- Deneme hesabına gelen bildirimleri takip etmek.
- Mobil tarayıcıdaki bir akışı kullanıcıya devretmek.

## Avantajlar
- Root veya sürekli bağlı bir bilgisayar gerekmez.
- Tailnet Only erişimi özel ağda tutar.
- Pause yeniden başlatma sonrasında da geçerlidir.

## Dezavantajlar
- Android 9 veya üzeri ve Tailscale hesabı gerekir.
- Yönetilen tarayıcı Android 10 veya üzerini gerektirir.
- Eşleşmiş istemciler açık web oturumları dahil geniş erişim alır.
- Uygulama koruması tarayıcı içindeki siteleri ayırt edemez.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.086** · Fork: **162** · Açık issue/PR: **12** · Son commit: [2026-12-28](https://github.com/HyunSeob/droidpod/commit/d4113bc6443f7b68408a6ba77d387060a8c2a4f7) · Son sürüm: [v1.2.0](https://github.com/HyunSeob/droidpod/releases/tag/v1.2.0) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/HyunSeob/droidpod)
- Değerlendirme (2026-12-28): aktif. Güncellemeden önce eski salt okunur istemcileri de gözden geçirin.

## Best practices
- **Senaryo:** Deneme → **Nasıl kullanılır:** Kişisel hesap bulunmayan yedek bir telefon ayırın.
- **Senaryo:** Denetim → **Nasıl kullanılır:** Recent activity bölümünü beklenen test işlemleriyle karşılaştırın.
- **Senaryo:** Test sonu → **Nasıl kullanılır:** Pause ile erişimi durdurun ve kullanılmayan istemcilerin yetkisini kaldırın.

## Alternatifler
- **scrcpy** — telefonu bilgisayardan elle yönetmek için.
- **Appium** — tekrarlanabilir mobil arayüz testleri için.

## Karar özeti
- ✅ **Kullan:** Ayrılmış bir Android test cihazında MCP ile çalışacaksan.
- ❌ **Kullanma:** Salt okunur erişim şartsa veya tek cihazın kişisel telefonunsa.
