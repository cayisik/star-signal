# Kronos — finansal mum (K-line) verisi için açık kaynak temel model: OHLCV'yi token'a çevirip fiyat patikası üretiyor

**Repo:** https://github.com/shiyu-coder/Kronos · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Kronos, genel amaçlı zaman serisi modellerinden farklı olarak doğrudan finansal mum verisi (OHLCV) üzerine eğitilmiş bir decoder-only temel model ailesi. İki aşamalı çalışıyor: önce bir tokenizer sürekli K-line verisini hiyerarşik ayrık token'lara nicemliyor, sonra otoregresif Transformer bu token'lar üzerinde eğitilip farklı nicel görevler için tek model olarak kullanılıyor. Ağırlıklar Hugging Face'te açık; 4.1M'den 102.3M parametreye kadar üç model var, 499M'lik "large" sürümü paylaşılmamış. AAAI 2026'da kabul edilmiş.

## Kullanım alanları
- Fiyat/hacim patikası tahmini: `KronosPredictor` ile birkaç satırda OHLCV serisinden ileriye dönük mum üretmek.
- Kendi verinle fine-tune: `finetune/` ve `finetune_csv/` betikleriyle modeli kendi enstrümanına uyarlamak.
- Backtest iskeleti: fine-tune sonrası top-K stratejisi ile getiri eğrisi üretmek (README'de örnek betik var).
- Sinyal/özellik üretimi: tahmin edilen patikayı başka bir stratejinin girdisi olarak kullanmak.
- Araştırma ve reprodüksiyon: tokenizer + otoregresif model mimarisini incelemek, kendi finansal temel modelini kurmak.
- WebUI ile hızlı görsel deneme (BTC/USDT demosu ve yerel webui klasörü).

## Avantajlar
- **Kategori açıcı:** K-line verisi için eğitilmiş ilk açık temel modellerden biri; 45+ borsa verisiyle pretrain iddiası.
- **Ağırlıklar açık ve küçük:** 4.1M / 24.7M / 102.3M parametre — tek GPU'da, hatta CPU'da denenecek kadar hafif. Hugging Face'ten doğrudan yükleniyor.
- **Uçtan uca kullanım:** tokenizer, model, predictor, fine-tune betikleri ve backtest örneği aynı repoda; "kütüphane değil çalışan boru hattı".
- **Akademik doğrulama:** AAAI 2026 kabulü ve arXiv:2508.02739 makalesi; mimari ve eğitim detayları belgeli.
- **MIT lisans:** ticari kullanıma ve değiştirmeye açık.
- **Canlı demo ve WebUI:** sonucu kod yazmadan görme imkânı.
- Topluluk ilgisi çok yüksek: 45.5K yıldız, 7.5K fork — hata ve deneyim paylaşımı bol.

## Dezavantajlar
- **Repo 6+ aydır durgun:** son commit **13 Nisan 2026**; o günden beri push yok, hiç release yok. Buna karşılık **295 açık issue** birikmiş durumda ve bakıcı yanıtı görünmüyor.
- **Topluluk sonuçları parlak değil:** en çok tartışılan issue'da (#299, 27 yorum) bir kullanıcı bir aylık test sonrası "bu algoritma tahmin için değil, geçmişe bakmak için; tahmin için yazı turadan kötü" diyor. Aynı başlıkta paylaşılan fine-tune backtest grafiğinde 2025'in ikinci yarısından itibaren performansın hızla düştüğü görülüyor.
- **Ciddi bir metodolojik itiraz açık (#422):** günlük barlarda tahminlerin girdi penceresinin ortalamasına geri çekildiği, bilinen yukarı driftli bir rastgele yürüyüşte modelin 20 bar sonrası için ortalama **-10,4%** öngördüğü (teorik beklenti +2,1%) raporlanıyor. Raporda normalizasyon istatistiklerinin gelecekten bilgi sızdırdığı şüphesi (#84/#227/#228/#307 zinciri) dile getiriliyor. Bu, modelin "yön" çıktısına güvenmeden önce okunması gereken bir iddia.
- **En güçlü model kapalı:** 499.2M'lik Kronos-large açık değil; erişim talepleri (#416, #426) yanıtsız. Karşılaştırmalar çoğunlukla base ile yapılıyor.
- **Üretim hataları birikmiş:** `predict()` döngüde 20–40 çağrıdan sonra takılıyor (#403), `huggingface_hub < 2.0` ile model eğitim modunda kalıp dropout açık çalışıyor (#415), `decode_s2` rotary pozisyonları sıfıra çöküyor (#423).
- **Bağımlılık ve ortam kırılganlığı:** Python 3.10+, torch, HF hub; sürüm çakışmalarına duyarlı. Windows'ta bilinen sorunlar var.
- **Backtest ≠ canlı:** README'nin kendi notu bile top-K stratejisinin basit bir başlangıç olduğunu, işlem maliyeti/slippage/piyasa etkisinin modellenmediğini söylüyor.
- **Finansal tavsiye değil:** model olasılık dağılımı üretir, garanti değil; tek başına al/sat sinyali olarak kullanılmamalı.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **48.428** · Fork: **8.021** · Açık issue/PR: **302** · Son push: 2026-04-13 · Son sürüm: yok
- Son commit: **13 Nisan 2026** (`67b630e`) · Yıldız: **45.522** · Fork: 7.515 · Açık issue: **295** · Son sürüm: **yok**
- Oluşturulma: 1 Temmuz 2025 · 92 dosya, ~16 MB (ağırlığı `figures`) · AAAI 2026 kabulü (10 Kasım 2025)
- Değerlendirme: **durgun** — kod ve ağırlıklar açık ama 6 aydır güncelleme yok, 295 issue yanıtsız

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** `requirements.txt` ile kur, önce `examples/prediction_example.py` çalıştır, sonra WebUI'da kendi BTC/ETH verinle bir tahmin üret. `lookback` değerini 512'nin altında tut.
- **Senaryo:** Modeli kendi enstrümanına uyarlamak → **Nasıl kullanılır:** `finetune_csv/` yolunu kullan (daha az kod), eğitim/validasyon/test bölmesini **kronolojik** yap ve normalizasyon istatistiklerini yalnızca geçmiş pencereden hesapla — #422'deki sızıntı şüphesini kendi verinde test et.
- **Senaryo:** "Gerçekten edge var mı?" → **Nasıl kullanılır:** Modeli driftli rastgele yürüyüş ve karıştırılmış (shuffle) fiyat serisi üzerinde çalıştır. Tahmin hâlâ "trend" üretiyorsa çıktı bilgi değil, normalleştirme artefaktı olabilir.
- **Senaryo:** Backtest → **Nasıl kullanılır:** README'nin top-K örneğini başlangıç kabul et; komisyon, slippage ve pozisyon limiti ekle, farklı rejimlerde (2024 / 2025-1.yarı / 2025-2.yarı) ayrı ayrı ölç — topluluk raporu performansın rejime göre çöktüğünü gösteriyor.
- **Senaryo:** Üretim kararı → **Nasıl kullanılır:** Çıktıyı tek başına sinyal yapma; başka bir özellik/sinyal katmanının girdisi olarak kullan ve pozisyon boyutunu bağımsız risk kurallarıyla sınırla.

## Alternatifler
- **Microsoft Qlib** — LLM/temel model değil, olgun nicel araştırma ve backtest altyapısı; "model değil sistem" arıyorsan.
- **TimesFM / Chronos (Google, Amazon)** — genel amaçlı zaman serisi temel modelleri; finansal K-line'a özel değil ama daha çok doğrulanmış ve bakımlı.
- **PatchTST / iTransformer / TFT** — klasik derin öğrenme tabanlı tahmin modelleri; daha küçük ve yorumlanabilir, pretrain avantajı yok.
- **TradingAgents / Vibe-Trading** — tahmin modeli değil, LLM ajanlarıyla araştırma/backtest platformu; modelin yerine karar sürecini kurmak istiyorsan.
- **freqtrade / backtrader** — sinyal değil yürütme ve backtest altyapısı; kendi sinyalini getirmek istiyorsan.
- **FinGPT / FinBERT** — metin (haber, duygu) tarafı; fiyat patikası değil NLP sinyali arıyorsan.

## Karar özeti
- ✅ **Kullan:** Finansal K-line temel modeli araştırmak, tokenizer + otoregresif mimariyi öğrenmek, kendi verinle fine-tune denemek veya küçük bir modelle (24.7M) hızlı prototip kurmak istiyorsan; çıktıyı doğrulama ve backtest disipliniyle kullanacaksan.
- ❌ **Kullanma:** Hazır al/sat sinyali, garantili tahmin veya üretimde para yönetimi bekliyorsan; aktif bakım/güncelleme ve issue desteği arıyorsan; #422'deki normalizasyon/mean-reversion iddiasını kendi verinde test etmeye niyetin yoksa.
