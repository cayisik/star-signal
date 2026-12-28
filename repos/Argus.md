# Argus — Rust ve GPUI Kit ile yazılmış, hızlı ve Windows 10/11'e özel modern bir Görev Yöneticisi ve sistem izleme uygulaması

**Repo:** https://github.com/Ray-lea/Argus · **Dil:** Rust · **Lisans:** AGPL-3.0

## Ne işe yarar?
Argus, yerleşik Windows Görev Yöneticisi'ne alternatif; süreçleri, performansı, geçmişi, ağ bağlantılarını, hizmetleri ve başlangıç öğelerini tek pencerede gösteren Rust tabanlı bir Windows uygulamasıdır. Kendi ölçümlerine göre sayfa geçişi ve sıralama yerleşik Görev Yöneticisi'nden belirgin hızlıdır ve 30 günlük kaynak geçmişi tutar. İsteğe bağlı olarak Görev Yöneticisi'ni devralabilir (Ctrl+Shift+Esc), masaüstü/görev çubuğu/tepsi izleyicileri sunabilir ve kapalı varsayılan MCP üzerinden yerel yapay zekâ istemcilerine salt okunur sorgu açabilir.

## Kullanım alanları
- Kasan, donan, yavaşlayan programı bulup süreç ağacını tek seferde kapatmak; öncelik ve verimlilik modunu her açılışta uygulayan kurallar tanımlamak
- "Dün 15:05'te bilgisayar neden yavaşladı?" sorusunu geçmiş sayfasından geçmiş saatin en yoğun süreçleriyle cevaplamak (varsayılan 30 gün saklama)
- Sürükle-bırak ile hangi sürecin dosyayı/kaydı kilitlediğini bulmak; port/8080 gibi bir portu dinleyen ya da bağlanan süreci bulup bağlantıyı koparmak
- CPU çekirdek başına frekans/sıcaklık/güç, GPU, bellek, SMART disk sağlığı ve ağ hızını tek performans sayfasında izlemek
- Hizmetleri ve başlangıç öğelerini (sistem dışı planlı görevler dahil) etkinleştirip devre dışı bırakmak veya silmek
- Yeni görev çalıştırmak (beş kimlik seçeneğiyle), Explorer'ı yeniden başlatmak, bellek dökümü almak

## Avantajlar
- Hız iddiası ölçümlü: proje dokümanında boşta soğuk açılış 739 ms'ye karşı yerleşik yöneticide 2.970 ms; sıralama/satır seçimi meşgul bilgisayarda bile 100 ms altında (kendi ölçümü, dokümanda koşullar açık)
- Eksik parçaları tek uygulamada toplar: dosya kilidi, bağlantı/port sahibi, olası kaynak sızıntısı işaretleri, 30 günlük geçmiş — bunlar için ayrı araçlara gerek kalmaz
- Gizlilik: kullanım telemetrisi ve otomatik çökme raporu yok; ayar/geçmiş/günlük yerelde tutulur, ayrıcalıklı hizmet ve çekirdek sensör isteğe bağlı açılır
- Yerelleştirme ve görünüm özenli: 14 dil (Türkçe dahil), Mica malzemesi, sistem teması/vurgu rengini takip, kurulu ve taşınabilir sürüm seçenekleri, uygulama içi güncelleme kanalları
- Dokümantasyon güçlü: bilinen sorunlar, uyumluluk sınırı ve ölçüm koşulları açıkça yazılmış; çok yeni olmasına rağmen sürüm hızı yüksek

## Dezavantajlar
- Yalnızca Windows: Windows 10 22H2 (19045) ve üzeri / Windows 11, x64 ve ARM64, DirectX 11 gerekir; macOS/Linux alternatifi yok
- Çok genç ve 1.0 öncesi: 12 Ekim 2026'da açılmış, hâlâ v0.9.x; iki ayda ~33 bin yıldız viral büyüme, olgunluk kanıtı sayılmamalı; 202 açık issue + 29 açık PR var
- Lisans kısıtı: AGPL-3.0 (or-later) kopyala-yay tarzı lisans; kodu değiştirip dağıtmak/ağa açmak isteyenler için MIT/Apache projelerinden daha kısıtlayıcı
- Ayrıcalık ve sürücü yüzeyi: Görev Yöneticisi devralma, yönetici kopyası ve CPU sıcaklığı için Program Files altına ayrıcalıklı hizmet/ikili ve PawnIO çekirdek sürücüsü kurulur; sensör kapsama donanım/firmware'e bağlı, üretici depolama sürücülü disklerde sıcaklık/SMART sağlığı gösterilmez
- Yanlış güvenlik uyarıları: Görev Yöneticisi devralma IFEO `Debugger` değeri yazdığı için Kaspersky/Malwarebytes gibi antivirüsler bunu tekrar tekrar bildirebilir (resmi bilinen sorun)
- Kendi ölçümüne dayalı hız üstünlüğü: bağımsız doğrulama web aramasında bulunamadı; dosya kilidi taraması korumalı süreçlerde/süre aşımında eksik sonuç verebilir, geçmişte v0.5.0 öncesi kayıtlar okunamıyor

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **33.384** · Fork: **1.101** · Açık issue/PR: **231** (202 issue + 29 PR) · Son commit: **2026-12-22** · Son sürüm: **v0.9.2** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — son commit 22 Aralık 2026, son sürüm v0.9.2 21 Aralık 2026'da çıktı; 33 binden fazla yıldızlı iki aylık proje hızla ilerliyor.

## Best practices
- **Günlük Görev Yöneticisi yerine:** Önce taşınabilir sürümü kurup bir süre Ctrl+Alt+Esc ile kullan; devralmayı (Ctrl+Shift+Esc) ancak sonuçlardan memnunsan aç. Antivirüs uyarısı gelirse Ayarlar → İzinler'den Windows Görev Yöneticisi'ni geri yükle.
- **Yavaşlama teşhisi:** Geçmiş sayfasından zaman aralığı seç, eğrideki saate tıkla; o anın en yoğun süreçlerini gör. Anlık grafik yerine geçmişe bakmak "öğleden sonra neden kastı" sorusunu cevaplar.
- **Kilitli dosya / port çatışması:** Dosya veya klasörü pencereye sürükleyip kilitleyen süreci bul; geliştirmede port için Bağlantılar sayfasında portu ara, sahibi süreci görmeden 8080'i öldürme.
- **Sıcaklık/güç okuması:** CPU sıcaklığı istiyorsan çekirdek sensörünü ayrıca aç (PawnIO sürücüsü) ve donanımının desteklistesinde olduğunu doğrula; okunmazsa önce sürücü/model sınırı var mı diye bak.
- **Yapay zekâ ile sorgu:** MCP erişimini ancak ihtiyacın varsa ve salt okunur kaldığını doğrulayarak aç; varsayılan kapalı gelir, hassas makinelerde kapalı bırakmak en güvenlisi.

## Alternatifler
- **Windows Görev Yöneticisi** — kurulum gerektirmeyen, her bilgisayarda hazır hızlı kontrol yeterliyse ya da kurumsal politikada üçüncü araç yasaksa
- **System Informer (Process Hacker)** — süreç ağacı, handle/module ve gelişmiş süreç detayında uzun süredir olgun, platform bağımsız topluluğu istersen
- **Process Explorer (Sysinternals)** — Microsoft'un resmi, imzalı ve köklü süreç aracı; kurumsal/güvenlik denetiminde ARGUS'un gençliğinden kaçınmak istersen
- **LibreHardwareMonitor / HWiNFO** — asıl ihtiyacın sensör/donanım izleme ise ve süreç yöneticisi gerekmiyorsa
- **Kaynak Monitörü (resmon)** — bağlantı/dosya handle soruları için ek kurulum istemiyorsan

## Karar özeti
- ✅ **Kullan:** Windows kullanıcısısın, yerleşik Görev Yöneticisi'nin 60 saniyelik grafiği ve dosya/port körlüğü canını sıkıyorsa; 30 günlük geçmiş, kilit/port bulma ve hızlı arayüz işini gerçekten kolaylaştıracaksa; taşınabilir sürümü önce denemeye razıysan.
- ❌ **Kullanma:** macOS/Linux'ta çalışması şartsa; 1.0 öncesi, iki aylık projeye kritik iş makinesinde Görev Yöneticisi devralma ve çekirdek sürücüsü emanet etmek istemiyorsan; AGPL kısıtı kodunu gömmene uygunsuzsa veya antivirüsünün IFEO uyarılarıyla uğraşmak istemiyorsan.
