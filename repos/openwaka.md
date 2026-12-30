# openwaka — Ekip sohbetlerinden ortak dosya ve uygulamalarla çalışan yapay zekâ asistanı

**Repo:** https://github.com/setall-ai/setall · **Dil:** TypeScript · **Lisans:** OpenWaka License (tek ekip için ücretsiz; çok ekipli barındırma ticari lisans ister)

## Ne işe yarar?
OpenWaka, ekibin ortak kullanabileceği yapay zekâ çalışanıdır. Slack, Teams, WhatsApp, Telegram, iMessage veya web sohbetinden iş alır; bağlı uygulama ve belgelerle rapor, destek yanıtı veya görev planı hazırlar. Özel sohbetler ayrı kalır, Slack'teki ortak konuşmaya ekip arkadaşları devam edebilir. Dış mesaj, ödeme ve kalıcı silme varsayılan olarak onay ister.

## Kullanım alanları
- Haftalık gelir ve reklam raporu hazırlatmak.
- Destek yanıtını sipariş ve iade kuralıyla karşılaştırmak.
- Onaylanmış teklifi görev listesine dönüştürmek.
- Ekip belgelerini sohbetten sorgulamak.

## Avantajlar
- **Ekip bilgisi tek yerde:** bağlantı ve beceriler bir kez kuruluyor.
- **Onay düzeni belirgin:** dış etkili işler istek sahibine soruluyor.
- **Geniş bağlantı:** 1.700'den fazla uygulama ve MCP sunucusu bildiriliyor.
- **Kaynak incelenebilir;** tek ekip için lisans ücreti yok.

## Dezavantajlar
- **Üretimde Vercel gerekir:** Docker yalnız deneme ve değerlendirme için öneriliyor.
- **Ek hizmet maliyeti var:** Vercel, depolama, model ve bağlı uygulamalar ayrıca ücretlenebilir.
- **Lisans sınırlı:** Waka markasını koruman gerekir; birden çok ekip barındırmak ticari izin ister.
- **Tam izleme hassas veri taşıyabilir:** seçili hizmetleri günlükten çıkarma özelliği henüz açık istek ([#705](https://github.com/setall-ai/setall/issues/705)).
- **Çok fazla yetki toplanır:** yanlış Slack üyeliği veya geniş bağlantı izni ekip verisini açabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **310** · Fork: **39** · Açık issue/PR: **30** · Son commit: [2026-12-30](https://github.com/setall-ai/setall/commit/33528451c65ceeac2ec4683f2fee5ab2af262d13) · Son sürüm: [v2026.12.30-41](https://github.com/setall-ai/setall/releases/tag/v2026.12.30-41) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/setall-ai/setall)
- Değerlendirme (2026-12-30): **çok aktif** — 14 Aralık 2026'da açıldı, repo `openwaka/openwaka` adresinden `setall-ai/setall`e taşındı. Belgeler ve kayıtlar incelendi, sistem kurulmadı.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** İki test üyesiyle özel sohbet, ortak kanal ve ayrılan üyenin erişimini ayrı dene.
- **Senaryo:** Destek → **Nasıl kullanılır:** Yalnız okuma izniyle başla, yanıtı taslak yap ve göndermeyi insana bırak.
- **Senaryo:** Finans → **Nasıl kullanılır:** Tam günlük kaydını kapalı tut, rapor toplamını muhasebe kaynağıyla karşılaştır.

## Alternatifler
- **n8n** — Adımları belli, daha kolay denetlenen otomasyon istiyorsan.
- **Slack Workflow Builder** — Slack içinde basit form ve hatırlatma yetiyorsa.
- **omega** — Kendi ajan ekibini TypeScript ile geliştireceksen.

## Karar özeti
- ✅ **Kullan:** Tek ekip için ortak belgelerle çalışan yardımcı istiyor ve Vercel tabanlı üretimi kabul ediyorsan.
- ❌ **Kullanma:** Yalnız kendi sunucunda çalışacaksan, çok müşterili hizmet satacaksan veya sıkı veri kaydı sınırın varsa.
