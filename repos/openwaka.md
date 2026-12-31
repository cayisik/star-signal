# openwaka — Ekip sohbetlerinden ortak dosya ve uygulamalarla çalışan yapay zekâ asistanı

**Repo:** https://github.com/setall-ai/setall · **Dil:** TypeScript · **Lisans:** OpenWaka License (tek ekip için ücretsiz; çok ekipli barındırma ticari lisans ister)

## Ne işe yarar?
OpenWaka, ekibin ortak kullanabileceği yapay zekâ çalışanıdır. Slack, Teams, WhatsApp, Telegram, iMessage veya web sohbetinden iş alır; bağlı uygulama ve belgelerle rapor, destek yanıtı veya görev planı hazırlar. Özel sohbetler ayrı kalır, Slack'teki ortak konuşmaya ekip arkadaşları devam edebilir. Dış mesaj, ödeme ve kalıcı silme varsayılan olarak onay ister.

Ekip bir kez belge ve uygulama bağlar, sonra farklı kişiler aynı asistandan yararlanır. Özel yazışma başkasına kendiliğinden görünmez. Slack'teki açık başlıkta ise başka kişi bir önceki işin üzerine soru sorabilir. Riskli eylemi onaylama hakkı isteği açan kişide kalır; bütün kanal üyelerine dağılmaz.

Üretim için proje Vercel üzerinde kurulur. Docker kolay deneme sağlar, fakat belgede kalıcı üretim seçeneği olarak sunulmaz. WhatsApp kullanırken Meta'nın ülke kuralları da ayrıca kontrol edilmeli; Türkiye listede olsa bile şirketin kullandığı sözleşme ve yerel hukuk kendiliğinden çözülmüş sayılmaz.

## Kullanım alanları
- Haftalık gelir ve reklam raporu hazırlatmak.
- Destek yanıtını sipariş ve iade kuralıyla karşılaştırmak.
- Onaylanmış teklifi görev listesine dönüştürmek.
- Ekip belgelerini sohbetten sorgulamak.
- Takımın kararlarını belgeden bulup kaynak bağlantısıyla sunmak.
- Yeni müşteri yazışmasını mevcut sipariş kaydıyla karşılaştırmak.
- Her pazartesi harcama raporunun yayın öncesi taslağını hazırlamak.

## Avantajlar
- **Ekip bilgisi tek yerde:** bağlantı ve beceriler bir kez kuruluyor.
- **Onay düzeni belirgin:** dış etkili işler istek sahibine soruluyor.
- **Geniş bağlantı:** 1.700'den fazla uygulama ve MCP sunucusu bildiriliyor.
- **Kaynak incelenebilir;** tek ekip için lisans ücreti yok.
- **Onay görünümü kanala uyuyor:** web'de düğme, Slack'te blok, WhatsApp'ta numaralı yanıt kullanılıyor; aynı güvenlik kararı her sohbet aracında kayboluyor değil.
- **İşin durumu geri bildiriliyor:** mesaj akarken web canlı yazıyor, diğer kanallarda bitince gönderiyor. Kullanıcı hangi sohbetin daha geç yanıt verdiğini ayırt edebiliyor.
- **Üyelik eşleşmesi anlatılmış:** Slack doğrulanmış e-postayla, WhatsApp ise tek kullanımlık bağlantıyla kişiyi eşleyebiliyor.
- **Kaynak kopyalanıp değiştirilebiliyor:** kendi ekip konsolunu Vercel'de kurarken onay ve beceri bölümünü kodda inceleyebilirsin.

## Dezavantajlar
- **Üretimde Vercel gerekir:** Docker yalnız deneme ve değerlendirme için öneriliyor.
- **Ek hizmet maliyeti var:** Vercel, depolama, model ve bağlı uygulamalar ayrıca ücretlenebilir.
- **Lisans sınırlı:** Waka markasını koruman gerekir; birden çok ekip barındırmak ticari izin ister.
- **Tam izleme hassas veri taşıyabilir:** seçili hizmetleri günlükten çıkarma özelliği henüz açık istek ([#705](https://github.com/setall-ai/setall/issues/705)).
- **Çok fazla yetki toplanır:** yanlış Slack üyeliği veya geniş bağlantı izni ekip verisini açabilir.
- **Slack üyesi olmak iş sahibi olmak değildir:** ayrılan çalışan veya dış danışmanın hâlâ hangi kanala erişebildiğini düzenli kontrol etmelisin.
- **Çok uygulamalı bağlantı tek arıza yaratabilir:** CRM, belge ve reklam anahtarlarından biri bozulunca haftalık rapor yarım tamamlanmış görünebilir.
- **Lisans yalnız kaynak görünümüyle anlaşılamaz:** markayı kaldırmak veya birkaç müşteri ekibini tek kurulumda çalıştırmak ayrı izin ister.
- **Dış mesajlar kural dışı kalabilir:** onay varsayılan olsa da eklenen araç, yeni entegrasyon veya yanlış eşleşme kendi kontrolünü getirmeyebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **310** · Fork: **39** · Açık issue/PR: **30** · Son commit: [2026-12-30](https://github.com/setall-ai/setall/commit/33528451c65ceeac2ec4683f2fee5ab2af262d13) · Son sürüm: [v2026.12.30-41](https://github.com/setall-ai/setall/releases/tag/v2026.12.30-41) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/setall-ai/setall)
- Değerlendirme (2026-12-30): **çok aktif** — 14 Aralık 2026'da açıldı, repo `openwaka/openwaka` adresinden `setall-ai/setall`e taşındı. Belgeler ve kayıtlar incelendi, sistem kurulmadı.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** İki test üyesiyle özel sohbet, ortak kanal ve ayrılan üyenin erişimini ayrı dene.
- **Senaryo:** Destek → **Nasıl kullanılır:** Yalnız okuma izniyle başla, yanıtı taslak yap ve göndermeyi insana bırak.
- **Senaryo:** Finans → **Nasıl kullanılır:** Tam günlük kaydını kapalı tut, rapor toplamını muhasebe kaynağıyla karşılaştır.
- **Senaryo:** Kurulum pilotu → **Nasıl kullanılır:** İki kişi, bir ortak kanal ve boş test hesabı kullan. Bir üye ayrılınca belge, eski cevap ve gönderme düğmesine erişimin kesildiğini gör.
- **Senaryo:** Onay testi → **Nasıl kullanılır:** Dış mesaj, küçük ödeme ve silme için ayrı üç istek ver. Yanıtın doğru kişiye geldiğini ve başka üyenin onaylayamadığını kontrol et.
- **Senaryo:** Rapor doğruluğu → **Nasıl kullanılır:** Pazartesi toplamını gerçek satış ve reklam tablosuyla karşılaştır. Eksik günü "yaklaşık" yazmak yerine raporu durdur ve sebebini belirt.
- **Senaryo:** WhatsApp yayını → **Nasıl kullanılır:** Meta koşullarını ve kendi müşteri bilgilendirmeni avukatla kontrol et. Bölge kısıtını kapatarak sorunu çözülmüş sayma.
- **Senaryo:** Günlük politikası → **Nasıl kullanılır:** Müşteri sohbetini ve finans kaydını tam izleme dışında tut. #705 çözülmeden seçici günlük bekliyorsan veri kapsamını açılıştan önce daralt.
- **Senaryo:** Bağlantı yönetimi → **Nasıl kullanılır:** Her uygulama anahtarına ayrı sahip ve bitiş tarihi ekle. Yeni bağlantı üretimde ilk kez değil, okunur test kanalında çalışsın.

## Alternatifler

- **[qm](https://star-signal.winternai.workers.dev/repos/qm/)** — Y Combinator'ın Slack ve web üzerinden ekipça çalışan çok kişilikli (multiplayer) ajan altyapısı.
- **[SoduWork](https://star-signal.winternai.workers.dev/repos/SoduWork/)** — Ekip taleplerini farklı kodlama ajanlarına dağıtmak ve her işi bağımsız incelemeden sonra insan onayına göndermek için ortak bir çalışma alanı sağlar.

## Karar özeti
- ✅ **Kullan:** Tek ekip için ortak belgelerle çalışan yardımcı istiyor ve Vercel tabanlı üretimi kabul ediyorsan.
- ❌ **Kullanma:** Yalnız kendi sunucunda çalışacaksan, çok müşterili hizmet satacaksan veya sıkı veri kaydı sınırın varsa.
