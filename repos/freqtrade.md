# freqtrade — kripto borsalarında backtest, optimizasyon ve canlı işlem yapan olgun açık kaynak bot

**Repo:** https://github.com/freqtrade/freqtrade · **Dil:** Python · **Lisans:** GPL-3.0

## Ne işe yarar?
2017'den beri geliştirilen, Python ile yazılmış bir kripto işlem botu. Strateji sınıfı yazıp geçmiş veriyle backtest edebiliyor, hiperparametre optimizasyonu (hyperopt) ve FreqAI ile makine öğrenmesi tabanlı adaptif strateji kurabiliyor, dry-run modunda para riske atmadan çalıştırılabiliyor ve canlıda Telegram veya FreqUI web arayüzünden yönetilebiliyor. ccxt üzerinden 13 spot ve 7 vadeli borsayı destekliyor; durum SQLite'ta tutuluyor.

## Kullanım alanları
- Kripto stratejisi geliştirme: sinyal mantığını `IStrategy` sınıfında yazmak, backtest ile ölçmek.
- Parametre optimizasyonu: hyperopt ile giriş/çıkış eşiklerini, stop-loss ve ROI tablolarını aramak.
- Makine öğrenmesi: FreqAI ile modelin piyasaya adapte olduğu özellik tabanlı stratejiler kurmak.
- Dry-run ile canlı veri üzerinde risksiz prova; gerçek borsa akışını ve gecikmeleri görmek.
- Portföy otomasyonu: whitelist/blacklist, dinamik çift listeleri, pozisyon boyutlandırma.
- Uzaktan izleme: Telegram komutları ve FreqUI ile kâr/zarar, açık işlemler ve performans raporu.
- Eğitim ve araştırma: işlem altyapısını (emir yaşam döngüsü, fee, slippage) gerçekçi biçimde incelemek.

## Avantajlar
- **Olgunluk:** 9 yıllık geçmiş, öngörülebilir **aylık sürüm** (2026.7 → 2026.10), JOSS makalesi ve akademik atıf altyapısı.
- **Dokümantasyon sınıf atlıyor:** freqtrade.io üzerinde kurulum, borsa notları, leverage, FreqAI ve strateji rehberleri ayrı ayrı bakımlı.
- **Güçlü test kültürü:** 205 test dosyası, CI ve codecov rozeti; 487 Python dosyası içinde regresyon koruması ciddi.
- **Dry-run ve backtest birinci sınıf:** gerçek para kullanmadan uçtan uca prova; backtest sonuçlarını FreqUI'da görsel inceleme.
- **Zengin araç seti:** backtest, hyperopt, FreqAI (adaptive ML), plotting, edge/performance raporları, Telegram + WebUI.
- **Geniş borsa desteği:** Binance, Bybit, OKX, Kraken, Gate, Bitget, HTX, Hyperliquid (DEX) ve ccxt ile uzayan liste; spot + vadeli.
- **Dağıtım kolaylığı:** resmî Docker imajları (armv7/Raspberry dahil), çoklu platform.
- **Aktif topluluk:** 100+ katkıcı, Discord, hızlı issue yanıtı; açık issue'ların çoğu hata değil özellik talebi.

## Dezavantajlar
- **Sadece kripto:** hisse, forex, emtia, opsiyon yok. Çok varlıklı portföy yönetimi için uygun değil.
- **GPL-3.0:** ticari ve kapalı kaynak bir ürüne gömmek istiyorsan copyleft yükümlülüğü var; kurumsal hukuk onayı gerekebilir.
- **Kâr garantisi yok — ve bot altyapıdır:** getiriyi strateji belirler. Backtest'te iyi görünen stratejiler canlıda çoğunlukla bozulur; README'nin kendi uyarısı da bu yönde.
- **Öğrenme eğrisi:** `config.json`, strateji sınıfı, whitelist, stoploss/ROI, leverage ayarları — yeni başlayan için kalabalık.
- **FreqAI overfitting riski taşır:** ML ile optimize edilen model geçmişe mükemmel uyar, gelecekte çökebilir; walk-forward doğrulama şart.
- **Sürümler kırıcı olabilir:** 2026.10'da Python 3.11 desteği düşürüldü ve strateji parametrelerine erişim `self.<param>.value` biçimine değişti. Eski stratejiler güncelleme ister.
- **Borsa ve API riskleri:** rate limit, IP ban, anahtar sızması, borsa kuralı değişikliği (Bybit EU / Gate EU ayrımları gibi). Anahtarların yalnızca işlem izniyle ve çekim kapalı olması gerekir.
- **Backtest varsayımları yanıltıcı olabilir:** fee, slippage, likidite ve kısmi dolum modelleri gerçeğe yaklaşır ama eşit değildir; orderbook websocket desteği yeni.
- **Kaldıraç ve vadeli işlem riski:** yanlış yapılandırmada tasfiye; risk yönetimi tamamen kullanıcıda.
- Mevzuat/vergi: kripto bot kullanımı ve kazanç beyanı ülkeye göre değişir.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **57.513** · Fork: **11.853** · Açık issue/PR: **28** · Son push: 2026-12-03 · Son sürüm: **2026.11** (2026-11-30)
- Son commit: **1 Kasım 2026** (`fc2fd6c`) · Yıldız: **56.295** · Fork: 11.643 · Açık issue: **30** (çoğu özellik talebi) · Son sürüm: **2026.10 (30 Ekim 2026)**
- Oluşturulma: 17 Mayıs 2017 · 487 `.py`, 205 test dosyası · Varsayılan dal: `develop`
- Değerlendirme: **aktif ve olgun** — aylık sürüm disiplini, güçlü test/CI, bakımlı dokümantasyon

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Docker imajıyla başla, `freqtrade trade --dry-run` ile günlerce çalıştır; canlıya geçmeden önce dry-run davranışını ve logları oku.
- **Senaryo:** Strateji doğrulama → **Nasıl kullanılır:** `backtesting` + `--timerange` ve `--fee` gerçekçi verilere göre çalıştır; sonucu walk-forward ve out-of-sample dönemle test et, tek dönemlik iyi sonuca güvenme.
- **Senaryo:** Hyperopt → **Nasıl kullanılır:** Optimizasyonu eğitim döneminde yap, ayrı bir test döneminde doğrula; aşırı parametre sayısından kaçın, `--min-trades` ile anlamsız sonuçları ele.
- **Senaryo:** FreqAI → **Nasıl kullanılır:** Modeli ayrı bir deney olarak ele al; özellik sızıntısını (look-ahead) kontrol et, canlı performansı dry-run ile izle, otomatik yeniden eğitimin maliyetini hesapla.
- **Senaryo:** Canlıya geçiş → **Nasıl kullanılır:** Borsa API anahtarını yalnızca trade izniyle oluştur (withdraw kapalı), IP whitelist ekle, sermayenin küçük bir kısmıyla başla; Telegram bot token'ını ve web UI'ı erişim kontrolüyle koru.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Sürüm notlarını oku (parametre erişimi ve Python sürümü değişti); önce testnet/dry-run'da çalıştır, `user_data` yedeği al.

## Alternatifler
- **NautilusTrader** — yüksek performanslı, olay tabanlı, çok varlıklı execution; kripto dışına çıkmak istiyorsan.
- **Hummingbot** — market making ve likidite madenciliği odaklı; freqtrade'in tersine emir defteri stratejileri.
- **Jesse** — daha temiz API'li, kripto odaklı backtest ve canlı işlem çerçevesi.
- **OctoBot** — görsel arayüz sevenler için daha düşük kod yükü.
- **backtrader / vectorbt** — bot değil kütüphane; kendi altyapını kurmak istiyorsan.
- **Vibe-Trading / TradingAgents** — LLM ajanlarıyla araştırma ve karar katmanı; yürütmeyi freqtrade'e bırakıp üstüne sinyal eklemek mantıklı.
- **Superalgos** — görsel strateji tasarımı; kod yazmadan denemek isteyenler için.

## Karar özeti
- ✅ **Kullan:** Kripto stratejisi geliştirip backtest/dry-run ile ölçmek, sonra küçük sermayeyle canlıya geçmek istiyorsan; Python biliyorsan ve GPL-3.0 senin için sorun değilse.
- ❌ **Kullanma:** Kripto dışı varlık, kapalı kaynak ticari ürün, "kur ve kazan" beklentisi veya sıfır kod ile bot isteyen biriysen; backtest'i canlı performans garantisi sanıyorsan.
