# Ui_Nexus_Agent — Aynı Windows bilgisayarındaki yapay zekâ sohbetlerini başlıklarıyla birbirine bağlayan MCP aracı

**Repo:** https://github.com/khangvicky/Ui_Nexus_Agent · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Ui_Nexus_Agent, örneğin Claude Code’dan belirli bir Codex sohbetine mesaj iletir. Hedef uygulamanın durumuna göre mesaj çalışan göreve eklenir veya sıraya alınır.

## Kullanım alanları
- Kod incelemesi isteyen bir sohbeti bulmak.
- Test sonucunu başka bir ajana aktarmak.
- Sürüm notları sohbetine değişiklik özeti göndermek.
- Önceki yazışmaları kontrol etmek.

## Avantajlar
- Başlıkla arama için nexus_find kullanılabilir.
- nexus_reply ile gelen mesaja yanıt verilebilir.
- Kurulum aracı değiştirdiği yapılandırmaları yedekler.
- Node.js dışında ek paket gerektirmez.

## Dezavantajlar
- Windows ve Node.js 24 veya üzeri gerekir.
- Kurulum birden fazla uygulamanın ayarını değiştirebilir.
- Klonlanan dizinin taşınması betik yollarını bozar.
- Codex kancaları etkin değilse meşgul sohbete teslim tur sonunu bekler.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **121** · Fork: **17** · Açık issue/PR: **0** · Son commit: [2026-12-26](https://github.com/khangvicky/Ui_Nexus_Agent/commit/5bb6d748763677866007637b0eacc197c7ba30e6) · Son sürüm: [v2.2.1](https://github.com/khangvicky/Ui_Nexus_Agent/releases/tag/v2.2.1) (2026-12-26) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/khangvicky/Ui_Nexus_Agent)
- Değerlendirme (2026-12-27): aktif. Uygulama güncellemelerinden sonra teslimatı yeniden sınayın.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Uygulamaları yeniden başlatıp node scripts/install.mjs --check çalıştırın.
- **Senaryo:** Hedef seçimi → **Nasıl kullanılır:** Sohbetlere benzersiz başlıklar verin ve nexus_find ile alıcıyı doğrulayın.
- **Senaryo:** Teslim testi → **Nasıl kullanılır:** Boşta ve çalışan sohbetlere ayrı deneme mesajları gönderip nexus_inbox ile kontrol edin.

## Alternatifler
- **GitHub Issues** — ekipçe izlenen kalıcı görevler için.
- **Slack** — farklı cihazlardaki ekip üyeleri arasında mesajlaşmak için.

## Karar özeti
- ✅ **Kullan:** Aynı Windows makinesinde farklı ajan uygulamaları arasında görev bilgisi aktarıyorsan.
- ❌ **Kullanma:** Makineler arası iletişim gerekiyorsa veya uygulama ayarlarını değiştiremiyorsan.
