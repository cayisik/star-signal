# Vibe-Trading — doğal dille araştırma, backtest ve (istersen) broker'a bağlı otonom işlem yapan açık kaynak trading çalışma alanı

**Repo:** https://github.com/HKUDS/Vibe-Trading · **Dil:** Python (+ React) · **Lisans:** MIT

## Ne işe yarar?
HKU Data Intelligence Lab'ın (HKUDS) geliştirdiği, finans sorularını çalıştırılabilir analize çeviren bir araştırma platformu. Doğal dil promptunu piyasa verisi yükleyicilerine, strateji üretimine, backtest motorlarına, raporlara ve kalıcı araştırma hafızasına bağlar; FastAPI backend + React 19 arayüzü, CLI, REST API ve MCP sunucusu olarak çalışır. İstersen 18 broker konnektörü üzerinden (varsayılan paper) otonom işlem de yapabilir — ama fon tutmaz ve senin belirlediğin limitlerin dışına çıkmaz.

## Kullanım alanları
- Çok pazarlı araştırma: A/HK/US/Kanada/UK/Hindistan/Kore/Arjantin/Brezilya hisseleri, kripto, vadeli ve forex tek arayüzde.
- Strateji fikrini kodla, backtest et, metrik + benchmark + run card ile raporla.
- **Kendi işlem geçmişini analiz etmek:** broker günlüğünü ayrıştırıp davranış teşhisi çıkarmak (Shadow Account) ve kural ihlallerini görmek.
- 478 alfalık hazır kütüphanede tek satırla IC taraması (Qlib 158 + Kakushadze 101 + GTJA 191 + akademik).
- Kurumsal dosya okuma: SEC 13F çeyrek karşılaştırmaları, ETF bileşenleri, olay sözleşmelerinin ima ettiği olasılık, arXiv/OpenAlex faktör çıkarımı.
- Araştırmayı IM kanallarına taşımak: Telegram, Slack, Discord, WhatsApp, Signal, WeChat, Feishu, Teams, e-posta ve daha fazlası.
- Çıktıyı kullanılabilir artefakta çevirmek: rapor, TradingView Pine Script, TDX, MetaTrader 5, MCP tool'u.

## Avantajlar
- **Kapsam gerçekten geniş:** 9 hisse pazarı + kripto + vadeli + forex; 18 broker konnektörü; 11 arayüz dili.
- **Grounding gate ciddi bir tasarım:** her sayı "gözlenen / türetilen / önerilen / alıntılanan / sayım" olarak beyan edilmeli ve araç kanıtına karşı doğrulanıyor; tutmayan rakam cevaptan çıkarılıyor. LLM trading araçlarında nadir bir disiplin.
- **Shadow Account farklılaştırıcı:** kendi broker günlüğünü okuyup davranışsal hatalarını (erken çıkış, stop taşıma, aşırı işlem) ölçen başka açık kaynak araç yok.
- **Paper-first ve onay kapıları:** paper hesaplar varsayılan, broker yazma işlemleri açık onay ve limit kontrolünden geçiyor; acil durdurma/flatten var.
- **Çok arayüzlü:** CLI, REST, MCP, Web UI, 14 IM kanalı — kendi ajanına trading tool'u olarak vermek kolay.
- **Akademik + topluluk dengesi:** HKUDS altyapısı, 100 katkıcı, günlük commit, Windows CI, 8 dilde README ve docs sitesi.
- MIT lisans, PyPI paketi (`vibe-trading-ai`), Docker ve devcontainer.

## Dezavantajlar
- **Kod tabanı çok büyük:** ~2.288 Python dosyası, ~20 MB Python. "Vibe" adı hafiflik çağrıştırıyor ama öğrenme ve hata ayıklama eğrisi dik.
- **Sürüm hâlâ 0.1.x:** API ve kurulum hareketli; sürüm notları "unreleased" düzeltmelerle dolu, geriye dönük uyumluluk garantisi yok.
- **LLM maliyeti:** her araştırma çok sayıda model çağrısı yapıyor (0.1.18'in başlıca iyileştirmesi "12 yerine 7 çağrı" olması bunu doğruluyor). Uzun koşular pahalı.
- **Sessiz metrik hataları hâlâ çıkıyor:** açık issue'lar arasında formüldeki "÷ 1亿" büyüklük ekinin yutulması ve benchmark getirisinin yanlış seriye göre notlanması gibi, sonucu fark ettirmeden bozabilecek hatalar var. Sayılara tek başına güvenilmemeli.
- **Broker yüzeyi risk demek:** 18 konnektör ve otonom trading opsiyonu, yanlış yapılandırmada gerçek para kaybı kapısı. Paper'da kalma disiplini şart.
- **Kurulum ağır:** FastAPI + React + Node build; Docker en pratik yol, ama tam stack çalıştırmak kaynak istiyor.
- **Veri bağımlılıkları:** AKShare/Eastmoney/Stooq/Yahoo gibi üçüncü taraf kaynaklar; Çin kaynaklarında coğrafi/ağ kısıtları ve zaman zaman kırılmalar.
- **Sahte kanal riski:** repoda açık uyarı var — aynı adı kullanan sahte X hesabı, token ve memecoin resmî değil. Resmî olmayan davet/bağlantı gelirse itibar etme.
- Backtest ≠ canlı performans; araç yatırım tavsiyesi vermiyor, karar sende.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **39.548** · Fork: **6.430** · Açık issue/PR: **72** · Son push: 2026-12-03 · Son sürüm: **v0.1.20** (2026-12-02)
- Son commit: **1 Kasım 2026** (`61d20c9`) · Yıldız: **37.397** · Fork: 6.048 · Açık issue: **22** · Katkıcı: **100** (üst sınır)
- Son sürüm: **v0.1.18 (21 Ekim 2026)** · Oluşturulma: 1 Nisan 2026 · ~2.288 Python dosyası, ~20 MB
- Değerlendirme: **çok aktif** — günlük commit, haftalık sürüm, ciddi CI; olgunluk ise erken (0.1.x)

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Docker Compose ile ayağa kaldır, `pip install vibe-trading-ai` yolunu sonraya bırak; önce Web UI'da tek hisse için araştırma + backtest çalıştır, broker konnektörü **hiç** bağlama.
- **Senaryo:** Strateji güvenilirliğini ölçmek → **Nasıl kullanılır:** Backtest'i walk-forward ve PIT veriyle çalıştır, run card'daki model provenance ve veri kaynağı notlarını oku; metrikleri kendi CSV'nle karşılaştır.
- **Senaryo:** Kendi işlem hatalarını bulmak → **Nasıl kullanılır:** Shadow Account'a broker günlüğünü ver, çıkan davranış teşhisini kural setine çevir; sonucu bir sonraki paper döneminde test et.
- **Senaryo:** Maliyeti kontrol etmek → **Nasıl kullanılır:** Araştırma ve özet için küçük/ucuz model, karmaşık planlama için büyük model tanımla; tekrar eden araştırmalarda kayıtlı artefakt ve hafızayı kullan, sıfırdan koşma.
- **Senaryo:** Ajanına trading tool'u vermek → **Nasıl kullanılır:** MCP sunucusunu read-only araçlarla aç; `paper_trade_step` ile başla, emir yazan tool'ları ancak limitler ve onay akışı oturduktan sonra aç.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Broker anahtarlarını ortam değişkeni/secret store'da tut, SECURITY.md'deki resmî kanal listesine bak, sahte token/davetleri yok say.

## Alternatifler
- **TradingAgents (TauricResearch)** — daha dar kapsamlı, çok ajanlı analiz ve tartışma odaklı; hafif ve okunabilir bir referans arıyorsan.
- **Microsoft Qlib** — LLM'siz, olgun nicel araştırma ve backtest altyapısı; ciddi alfa araştırması yapacaksan.
- **FinRobot (AI4Finance)** — kurumsal finansal analiz raporu ve ajan akışları istiyorsan.
- **OpenBB** — veri ve araştırma platformu; ajan katmanı olmadan veri toplamak için.
- **NautilusTrader** — yüksek performanslı, olay tabanlı execution ve backtest; LLM katmanı istemiyorsan.
- **freqtrade / backtrader** — kripto veya basit strateji backtest'i için daha küçük ve öğrenilebilir.
- **day-trader-skill** — Claude içinde hafif, kurulumsuz gün içi işlem checklist'i; platform kurmak istemiyorsan.

## Karar özeti
- ✅ **Kullan:** Çok pazarlı araştırma + backtest + paper trading'i tek platformda istiyorsan; kendi işlem davranışını ölçmek istiyorsan; ajanına MCP üzerinden trading araçları vermek istiyorsan; LLM maliyetini ve karmaşıklığını göze alabiliyorsan.
- ❌ **Kullanma:** Hafif, tek dosyalık bir çözüm arıyorsan; 0.1.x hareketliliğini ve 20 MB'lık kod tabanını bakım yükü olarak görüyorsan; canlı otonom işlem için hazır olduğunu düşünmüyorsan; çıktıdaki sayıları doğrulamadan karar vereceksen.
