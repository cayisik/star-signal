# openreply — Instagram yorumlarından anahtar kelimeyle DM gönderen, kendi sunucunda çalışan ManyChat alternatifi

**Repo:** https://github.com/diwennee/openreply · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
OpenReply, Instagram gönderi ve reel yorumlarında belirlediğin anahtar kelimeyi yakalayınca yorumcuya Meta'nın resmi API'siyle özel mesaj gönderen, kendi sunucunda barındırdığın açık kaynak bir ManyChat alternatifi. Tarayıcı otomasyonu, kazıma (scraping) veya Instagram şifresi kullanmıyor; Instagram Business/Creator hesabını kendi Meta uygulaman ya da Zernio üzerinden bağlayıp kampanya kuruyorsun, kuyruğa düşen işi ayrı worker süreci işleyip DM'yi (istenirse herkese açık yorum yanıtını) yolluyor. Takip kapısı, tıklama takipli linkler, iki buton, çoklu hesap/çalışma alanı, gelen kutusu ve salt okunur API/MCP de barındırıyor.

## Kullanım alanları
- Reel/gönderi yorumuna "LINK" yazan kişiye otomatik DM ile bağlantı göndermek; ManyChat aboneliğinden kaçmak
- Story yanıtları ve gelen DM'leri de aynı anahtar kelime kurallarıyla tetiklemek
- Takip kapısı (follow gate) açıp takip etmeyen yorumcuya bağlantıyı hemen vermemek
- Birden fazla Instagram hesabını ajans/ekip çalışma alanı ve rollerle yönetmek
- Kampanya linklerinde tıklama ve CTR ölçmek; gelen kutusundan Meta'nın 24 saatlik DM penceresinde yanıtlamak
- Salt okunur API/MCP üzerinden ajanlara kampanya, link ve toplu istatistik sorgulatmak

## Avantajlar
- MIT lisanslı ve self-hosted: koltuk/kişi başı plan sınırı yok; yazılım ücretsiz, maliyet yalnızca hosting ve opsiyonel sağlayıcı
- Resmi Meta API: kazıma, tarayıcı otomasyonu ve Instagram şifresi yok; 750 özel yanıt/saat sınırına uyan kuyruk ve hesap başına hız sınırlama var
- Geniş özellik seti: çoklu/parçalı anahtar kelime, herkese açık yanıt, DM ve story tetikleyicileri, takip kapısı, `{username}` kişiselleştirme, iki buton, tıklama takibi, gelen kutusu, loglar, 6 arayüz dili
- Modern yığın ve dökümantasyon: Next.js 16/React 19, Prisma 7 + PostgreSQL, BullMQ/Redis, Auth.js, Zod, Vitest; `docs/setup.md` ve AI asistanı için hazır kurulum istemi; Vercel + Neon + Redis Cloud + Oracle Always Free + Resend ile ücretsiz referans kurulum
- Yüksek topluluk ilgisi: 5 ayda 3.881 yıldız ve 2.112 fork; ana geliştirici 123 commit atmış, topluluk PR'ları ve Discord desteği var

## Dezavantajlar
- Ciddi kurulum ve işletme yükü: PostgreSQL, Redis (TCP), her zaman açık worker, HTTPS'li web uygulaması, Resend ve Meta uygulaması/webhook (App Review dahil) ya da ücretli Zernio gerekir; demo sitesi hizmet değil, kendi kopyanı deploy etmelisin
- Meta tarafı kırılgan: Unified login uygulamalarında postback/DM webhook'ları ulaşmıyor (#141, #138), takip kapısı buton tıklaması sonrası DM sessizce düşebiliyor (#152), sihirli link e-posta tarayıcıları token'ı tüketebiliyor (#99); düzeltme PR'ları var ama henüz birleşmemiş
- Bakım ve sürüm riski: 17 Temmuz 2026'da açılmış genç bir proje, sürüm etiketi yok, son commit 26 Kasım 2026, 16 açık issue + 23 açık PR birikmiş; ana geliştirici tek kişi, güncelleme ve geri alma (rollback) senin sorumluluğunda
- Instagram'ın yayınlanmayan hız sınırları: 750 DM/saat belgelenmiş olsa da `docs/setup.md` ~134/saat ve 12 saatte 960 DM sonrası ~85/saat civarında hesap bloklanabildiğini yazıyor; muhafazakâr hız ayarı şart
- Kapsam Instagram'la sınırlı: Facebook, LinkedIn veya başka kanal yok (#40); arayüzde Türkçe yok (İngilizce, Geleneksel Çince, Portekizce, Rusça, İspanyolca; Almanca PR aşamasında)
- Zernio hızlı yolu ücretli sponsor servis; bazı özellik kısıtları var. ManyChat'ten geçerken eski aracı kapatmazsan "thread owner" hatası alırsın

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **3881** · Fork: **2112** · Açık issue/PR: **39** (16 issue + 23 PR) · Son commit: **2026-11-26** · Son sürüm: **yok** · Son push: 2026-11-26 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — 17 Temmuz 2026'da açılan repo 5 ayda 3,9K yıldız topladı; son commit 2026-11-26 ve Aralık'ta topluluk PR'ları gelmeye devam ediyor, ancak sürüm etiketi yok ve PR kuyruğu birikmiş durumda.

## Best practices
- **Kurulumdan önce sağlayıcı seç:** Kendi Meta uygulamanı kurmak istemiyorsan ücretli Zernio bağlantısını, Meta app istemiyorsan AI asistanına `docs/setup.md` içindeki kurulum istemini klonun içinde çalıştır; iki yolun ayarlarını karıştırma.
- **Worker ve ortam paylaşımı:** `npm start` (web) ile `npm run worker` aynı `DATABASE_URL`, `REDIS_URL` ve `ENCRYPTION_KEY` değerleriyle çalışmalı; worker'ı Vercel'e değil always-on bir VM/Railway servisine koy, Resend alan adını doğrula ve dağıtımda `prisma migrate deploy` çalıştır.
- **ManyChat göçü:** Meta Business Suite'te Conversation routing yetkisini OpenReply'a ver ve eski aracı disconnect et; ikinci bir hesapla yorum → DM → buton tıklaması akışını uçtan uca test et.
- **Hız sınırı ve log takibi:** `COMMENT_DM_MAX_PER_HOUR=90` ile başla; DM Logs'ta art arda 100/2534001 reddi görürsen değeri düşür ve toplu lansmanlarda worker'ı izle.
- **Sürüm ve yedek disiplini:** Release olmadığı için dağıttığın commit SHA'sını pinle; #146 (sihirli link tarayıcıları), #153 ve #154 (DM/webhook kayıtları) gibi PR'ları takip et veya kendi fork'unda test et; PostgreSQL yedeği ve worker yeniden başlatma politikası kur.
- **Takip kapısını ayrı test et:** `requireFollow` açacaksan takip eden ve etmeyen hesaplarla buton tıklama senaryolarını dene; #152 gibi sessiz düşüşleri loglardan kontrol et.

## Alternatifler
- **ManyChat** — sıfır altyapı ve destek istiyorsan; ücretsiz 25 kişi, $17–$199/ay planlar (yıllıkta ~$14–$139)
- **Zernio** — kendi Meta uygulamasını kurmak istemiyor ama OpenReply'ı kendi sunucunda çalıştırmaya devam etmek istiyorsan (ücretli bağlantı sağlayıcı)
- **n8n / Make + Meta webhook** — yalnızca tek bir yorum→DM akışı yeterliyse; yönetim paneli, kuyruk ve takip kapısı senin işin olur
- **instagram-comment-to-dm (orijinal fork)** — daha sade, tek özellikli bir başlangıç yeterliyse ve OpenReply'ın ek yüzeyini istemiyorsan
- **Chatfuel / SendPulse** — çok kanallı hosted bot ve şablon istiyorsan; açık kaynak değil ve abonelik gerekir

## Karar özeti
- ✅ **Kullan:** PostgreSQL/Redis/worker işletmeyi biliyorsan, ManyChat'in kişi başı aboneliğinden kaçmak istiyorsan ve resmi Meta API ile yorum→DM, takip kapısı, tıklama takibi ve gelen kutusu arıyorsan; MIT lisanslı, kendi sunucunda çalışan bir çözüm yeterliyse.
- ❌ **Kullanma:** Sıfır bakım, hazır hosted hizmet ve destek şart ise; Meta uygulaması/App Review veya ücretli Zernio istemiyorsan; sürümlü, stabil ve düzenli bakımı garantili bir ürün bekliyorsan; birkaç küçük kampanya için altyapı kurmak fazla geliyorsa.
