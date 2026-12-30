# opentick — Grafik ve sanal işlem terminali

**Repo:** https://github.com/RitOnchain/opentick · **Dil:** HTML · **Lisans:** MIT

## Ne işe yarar?
OpenTick, fiyat grafiği okuma ve sanal alım-satım pratiği için hazırlanmış küçük bir terminaldir. Mum grafikler, sekiz gösterge, çizim araçları, fiyat alarmı, geçmişi yeniden oynatma ve 100 bin dolarlık sanal hesap sunar. Tarayıcı demosu Binance'ten BTC, ETH, SOL ve XRP verisi alır. Yerel sürüm ise varsayılan olarak yapay fiyat üretir.

Tarayıcı demosu ile yerel program aynı şey değildir. Demo, Binance'in herkese açık fiyatlarını doğrudan bilgisayarına getirir ve motorun JavaScript sürümünü çalıştırır. Yerel ikili dosya ise internet olmadan yapay piyasa üretir. Bu ayrımı veri rozeti gösterir; rozet okunmadan alınan sonuç gerçek piyasa denemesi sanılabilir.

Sanal hesapta 100 bin dolar, 10 kat teminat ve alış-satışta yüzde 0,04 ücret bulunur. Sermaye çok düşerse zarar eden pozisyonlar büyükten başlayarak kapatılır.

## Kullanım alanları
- Emir türlerini gerçek para olmadan öğrenmek.
- Geçmiş mumları tek tek oynatıp karar pratiği yapmak.
- Zarar durdur ve kâr al emirlerini denemek.
- Kendi veri sağlayıcını eklemek için örnek kod incelemek.
- Rattle diliyle yazılmış bir sunucuyu araştırmak.
- Çizgi, Fibonacci ve risk-ödül araçlarını grafikte öğrenmek.
- Fiyat uyarısının her dokunuşta yeniden çalışmasını sınamak.
- Derste emir defterindeki alış ve satış miktarını göstermek.
- İki farklı gösterge ayarını aynı geçmiş mum aralığında karşılaştırmak.

## Avantajlar
- **Hesapsız demo:** API anahtarı veya kurulum gerekmiyor.
- **Veri kaynağı görünür:** rozet gerçek Binance, yapay veri ve yerel sunucuyu ayırıyor.
- **Küçük:** arayüz yaklaşık 130 KB, dört piyasa için bellek yaklaşık 8 MB bildiriliyor.
- **Yerelde güvenli varsayılan:** doğrudan çalıştırınca yalnız kendi bilgisayarına açılıyor.
- **MIT lisanslı.**
- **Çizim yeri kaybolmuyor:** araçlar fiyat ve zamana bağlandığı için dakika grafiğinden günlük grafiğe geçince çizgi aynı seviyede kalıyor.
- **Emir ayrıntıları yeterince gerçekçi:** piyasa, limit, stop ve stop-limit emirleriyle kısmi kapatmayı deneyebiliyorsun.
- **Alarm sunucuda izleniyor:** her yeni fiyat denetleniyor ve aynı uyarı 30 saniye beklemeden sürekli yağdırılmıyor.
- **Telefonda okunabilir:** küçük ekranda paneller alt alta geçiyor, grafik dokunarak kaydırılıp yaklaştırılabiliyor.
- **Kaynak küçük kalmış:** yaklaşık 3.600 satırlık Rattle kodunun dokuz parçaya ayrılması, bir borsa uygulamasının tümünü okumadan veri, emir ve grafik yollarını ayırmayı kolaylaştırıyor.

## Dezavantajlar
- **Gerçek emir göndermez;** yalnız dört kripto çifti var.
- **Yerelde canlı veri hazır değil:** Binance için ayrı bağdaştırıcı yazman gerekiyor.
- **Derlemesi çok ağır:** Rattle hazırlığı 4-6 saat ve 32 GB RAM istiyor, yalnız x86-64 Linux'ta çalışıyor.
- **Para hesabında açık hata:** büyük fiyat-miktar çarpımları sessizce kesilebiliyor ([#26](https://github.com/RitOnchain/opentick/issues/26)); teminat denetimi de bazı emirlerde eksik (#25).
- **Docker dikkat istiyor:** varsayılan olarak ağa açılıyor, erişim anahtarı istemiyor ve root çalışıyor ([#24](https://github.com/RitOnchain/opentick/issues/24)).
- **Hız iddiası bağımsız değil:** Rust'tan 10 kat hızlı ölçümü tek yazarın makinesinden.
- **Oynatma işlemlerin geçmişini değiştirmiyor:** grafik eski güne giderken sanal emir ve alarm güncel fiyatta çalışıyor. Bu yüzden eğitim alanını strateji testiyle karıştırmak kolay.
- **Teminat ve ücret basitleştirilmiş:** spread, düşük likidite, borsa kesintisi ve gerçek emir gecikmesi tam olarak yaşanmaz.
- **Güvenlik iddiası sınırlı okunmalı:** dilin bellek denetimi, para hesabındaki yanlış kuralı veya ağa açık sunucuyu otomatik olarak doğru yapmaz.
- **Yazılım yığını alışılmadık:** Rattle bilen kişi ve hazır paket bulmak, Rust veya TypeScript'e göre daha zor olabilir. Küçük bir düzeltme bile derleme ortamını kurmayı gerektirir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.814** · Fork: **243** · Açık issue/PR: **8** · Son commit: [2026-12-20](https://github.com/RitOnchain/opentick/commit/5ca2a77fc4cc3e97cfd19509753653a6c237b265) · Son sürüm: yok · Son push: 2026-12-20 · Arşiv: hayır · [GitHub](https://github.com/RitOnchain/opentick)
- Değerlendirme (2026-12-30): **durgun** — 19 Aralık 2026'da açıldı, son değişiklik ertesi gün. Hataları düzelten PR'lar bekliyor. Belgeler ve kayıtlar incelendi, yerel sürüm derlenmedi.

## Best practices
- **Senaryo:** Pratik → **Nasıl kullanılır:** Web demosunu kullan, işlemden önce sağ üstteki veri rozetini kontrol et.
- **Senaryo:** Geri oynatma → **Nasıl kullanılır:** Grafiği geçmişe alırken emirlerin güncel fiyatla sürdüğünü unutma; bunu geri test sayma.
- **Senaryo:** Yerel ağ → **Nasıl kullanılır:** Docker'ı yalnız `127.0.0.1`e yayımla ve `OPENTICK_TOKEN` ver.
- **Senaryo:** Kod çalışması → **Nasıl kullanılır:** Önce PR #27'deki para ve teminat düzeltmelerini incele, uç değer testleri ekle.
- **Senaryo:** Emir çalışması → **Nasıl kullanılır:** Alış, satış, stop ve kısmi kapatma için dört küçük senaryo yaz. Beklenen bakiyeyi elle hesaplayıp uygulama sonucuyla karşılaştır.
- **Senaryo:** Risk eğitimi → **Nasıl kullanılır:** 10 kat teminat açıkken yalnız küçük fiyat değişiminin sermayeyi nasıl etkilediğini göster. Kazanç oranını gerçek yatırım başarısı gibi sunma.
- **Senaryo:** Kaynak eklemek → **Nasıl kullanılır:** Yeni borsa sağlayıcısında zaman dilimi, eksik mum ve bağlantı kesilmesini ayrı test et. Yalnız son fiyatın görünmesi yeterli değil.
- **Senaryo:** Demo günlüğü → **Nasıl kullanılır:** Hangi fiyat kaynağı, saat dilimi ve piyasanın kullanıldığını not et. Ertesi gün aynı kararın farklı veriyle neden değiştiğini inceleyebilirsin.
- **Senaryo:** Yedekleme → **Nasıl kullanılır:** Çizim ve ayarların yalnız tarayıcıda kaldığını hesaba kat. Tarayıcı verisini temizlemeden önce önemli görünümün ekran görüntüsünü ve kullandığın değerleri ayrıca yaz.

## Alternatifler
- **TradingView** — Çok sayıda piyasa ve oturmuş grafik ortamı istiyorsan.
- **Lightweight Charts** — Kendi web sayfana yalnız grafik koyacaksan.
- **Backtrader** — Stratejiyi geçmiş veriyle gerçekten sınayacaksan.
- **Hyperliquid Testnet** — Gerçek borsaya benzeyen sanal emir altyapısını denemek istiyorsan.
- **QuantConnect** — Geçmiş veride komisyon ve kayma içeren kodlu strateji testi arıyorsan.

## Karar özeti
- ✅ **Kullan:** Kripto grafiklerini ve emir türlerini ücretsiz, sanal parayla öğrenmek istiyorsan.
- ❌ **Kullanma:** Gerçek işlem, güvenilir geri test veya kolay kurulan yerel canlı veri gerekiyorsa.
