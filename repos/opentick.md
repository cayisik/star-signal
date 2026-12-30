# opentick — Grafik ve sanal işlem terminali

**Repo:** https://github.com/RitOnchain/opentick · **Dil:** HTML · **Lisans:** MIT

## Ne işe yarar?
OpenTick, fiyat grafiği okuma ve sanal alım-satım pratiği için hazırlanmış küçük bir terminaldir. Mum grafikler, sekiz gösterge, çizim araçları, fiyat alarmı, geçmişi yeniden oynatma ve 100 bin dolarlık sanal hesap sunar. Tarayıcı demosu Binance'ten BTC, ETH, SOL ve XRP verisi alır. Yerel sürüm ise varsayılan olarak yapay fiyat üretir.

## Kullanım alanları
- Emir türlerini gerçek para olmadan öğrenmek.
- Geçmiş mumları tek tek oynatıp karar pratiği yapmak.
- Zarar durdur ve kâr al emirlerini denemek.
- Kendi veri sağlayıcını eklemek için örnek kod incelemek.
- Rattle diliyle yazılmış bir sunucuyu araştırmak.

## Avantajlar
- **Hesapsız demo:** API anahtarı veya kurulum gerekmiyor.
- **Veri kaynağı görünür:** rozet gerçek Binance, yapay veri ve yerel sunucuyu ayırıyor.
- **Küçük:** arayüz yaklaşık 130 KB, dört piyasa için bellek yaklaşık 8 MB bildiriliyor.
- **Yerelde güvenli varsayılan:** doğrudan çalıştırınca yalnız kendi bilgisayarına açılıyor.
- **MIT lisanslı.**

## Dezavantajlar
- **Gerçek emir göndermez;** yalnız dört kripto çifti var.
- **Yerelde canlı veri hazır değil:** Binance için ayrı bağdaştırıcı yazman gerekiyor.
- **Derlemesi çok ağır:** Rattle hazırlığı 4-6 saat ve 32 GB RAM istiyor, yalnız x86-64 Linux'ta çalışıyor.
- **Para hesabında açık hata:** büyük fiyat-miktar çarpımları sessizce kesilebiliyor ([#26](https://github.com/RitOnchain/opentick/issues/26)); teminat denetimi de bazı emirlerde eksik (#25).
- **Docker dikkat istiyor:** varsayılan olarak ağa açılıyor, erişim anahtarı istemiyor ve root çalışıyor ([#24](https://github.com/RitOnchain/opentick/issues/24)).
- **Hız iddiası bağımsız değil:** Rust'tan 10 kat hızlı ölçümü tek yazarın makinesinden.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.814** · Fork: **243** · Açık issue/PR: **8** · Son commit: [2026-12-20](https://github.com/RitOnchain/opentick/commit/5ca2a77fc4cc3e97cfd19509753653a6c237b265) · Son sürüm: yok · Son push: 2026-12-20 · Arşiv: hayır · [GitHub](https://github.com/RitOnchain/opentick)
- Değerlendirme (2026-12-30): **durgun** — 19 Aralık 2026'da açıldı, son değişiklik ertesi gün. Hataları düzelten PR'lar bekliyor. Belgeler ve kayıtlar incelendi, yerel sürüm derlenmedi.

## Best practices
- **Senaryo:** Pratik → **Nasıl kullanılır:** Web demosunu kullan, işlemden önce sağ üstteki veri rozetini kontrol et.
- **Senaryo:** Geri oynatma → **Nasıl kullanılır:** Grafiği geçmişe alırken emirlerin güncel fiyatla sürdüğünü unutma; bunu geri test sayma.
- **Senaryo:** Yerel ağ → **Nasıl kullanılır:** Docker'ı yalnız `127.0.0.1`e yayımla ve `OPENTICK_TOKEN` ver.
- **Senaryo:** Kod çalışması → **Nasıl kullanılır:** Önce PR #27'deki para ve teminat düzeltmelerini incele, uç değer testleri ekle.

## Alternatifler
- **TradingView** — Çok sayıda piyasa ve oturmuş grafik ortamı istiyorsan.
- **Lightweight Charts** — Kendi web sayfana yalnız grafik koyacaksan.
- **Backtrader** — Stratejiyi geçmiş veriyle gerçekten sınayacaksan.

## Karar özeti
- ✅ **Kullan:** Kripto grafiklerini ve emir türlerini ücretsiz, sanal parayla öğrenmek istiyorsan.
- ❌ **Kullanma:** Gerçek işlem, güvenilir geri test veya kolay kurulan yerel canlı veri gerekiyorsa.
